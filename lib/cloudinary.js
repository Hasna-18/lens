import crypto from 'crypto';

/**
 * Cloudinary Upload Helper using native Node.js fetch and crypto
 * Supports images and raw documents (PDF, DOCX, ZIP, etc.)
 */

function getCloudinaryCredentials() {
  const url = (process.env.CLOUDINARY_URL || '').trim();
  if (!url || url === 'CLOUDINARY_URL' || !url.startsWith('cloudinary://')) {
    throw new Error('CLOUDINARY_URL environment variable is not configured.');
  }

  try {
    const parsed = new URL(url);
    const cloudName = parsed.hostname;
    const apiKey = decodeURIComponent(parsed.username);
    const apiSecret = decodeURIComponent(parsed.password);

    if (!cloudName || !apiKey || !apiSecret) {
      throw new Error('Invalid CLOUDINARY_URL format. Expected cloudinary://<api_key>:<api_secret>@<cloud_name>');
    }

    return { cloudName, apiKey, apiSecret };
  } catch (err) {
    throw new Error(`Failed to parse CLOUDINARY_URL: ${err.message}`);
  }
}

const ensuredFolders = new Set();

/**
 * Ensures a folder exists in Cloudinary Media Library (creates it if missing).
 */
export async function ensureCloudinaryFolder(folderPath, creds) {
  const cleanFolder = String(folderPath || '').replace(/^\/+|\/+$/g, '');
  if (!cleanFolder) return;
  const cacheKey = `${creds.cloudName}:${cleanFolder}`;
  if (ensuredFolders.has(cacheKey)) return;

  try {
    const auth = Buffer.from(`${creds.apiKey}:${creds.apiSecret}`).toString('base64');
    const segments = cleanFolder.split('/').filter(Boolean);
    let prefix = '';
    for (const seg of segments) {
      prefix = prefix ? `${prefix}/${seg}` : seg;
      const prefixKey = `${creds.cloudName}:${prefix}`;
      if (ensuredFolders.has(prefixKey)) continue;
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${creds.cloudName}/folders/${prefix.split('/').map(encodeURIComponent).join('/')}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${auth}`,
            'Content-Type': 'application/json'
          }
        }
      );
      if (res.ok || res.status === 409) {
        ensuredFolders.add(prefixKey);
      }
    }
  } catch (err) {
    // Upload with `folder` parameter also auto-creates folders in Cloudinary
    console.warn('Cloudinary folder ensure notice:', err?.message || err);
  }
}

export function resolveCloudinaryFolder(category = 'general') {
  const cleanCategory = String(category || 'general')
    .toLowerCase()
    .split('/')
    .map((seg) => seg.replace(/[^a-z0-9_-]/g, ''))
    .filter(Boolean)
    .join('/') || 'general';

  if (cleanCategory === 'resources' || cleanCategory === 'resource') return 'resources';
  if (cleanCategory === 'initiative' || cleanCategory === 'initiatives') return 'initiative';
  if (cleanCategory === 'news') return 'news';
  if (cleanCategory === 'event' || cleanCategory === 'events') return 'event';
  if (
    cleanCategory === 'event/users' ||
    cleanCategory === 'events/users' ||
    cleanCategory === 'event/user' ||
    cleanCategory === 'events/user' ||
    cleanCategory === 'speakers'
  ) {
    return 'event/users';
  }
  return `universe/${cleanCategory}`;
}

/**
 * Uploads a file buffer or base64 string to Cloudinary.
 *
 * @param {Object} options
 * @param {Buffer|Uint8Array|string} options.file - Buffer, Uint8Array, or base64 data string
 * @param {string} options.filename - Original filename
 * @param {string} [options.category='general'] - Target category (`resources`, `initiative`, `news`, `event`, `event/users`, or `universe/<category>`)
 * @param {string} [options.mimeType=''] - File MIME type
 * @returns {Promise<{ success: boolean, url: string, publicId: string, format: string, size: number }>}
 */
export async function uploadToCloudinary({ file, filename = 'upload.jpg', category = 'general', mimeType = '' }) {
  const creds = getCloudinaryCredentials();
  const { cloudName, apiKey, apiSecret } = creds;

  const folder = resolveCloudinaryFolder(category);

  // Create folder (and any parent folder like event -> event/users) in Cloudinary if missing
  await ensureCloudinaryFolder(folder, creds);

  // Sanitize filename & public_id
  const originalExt = filename.includes('.') ? filename.substring(filename.lastIndexOf('.')).toLowerCase() : '';
  const cleanBase = filename.replace(/\.[^/.]+$/, '').toLowerCase().replace(/[^a-z0-9_-]/g, '-').substring(0, 40) || 'file';
  const uniqueId = `${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  // Determine resource type:
  // For raw documents like PDF, preserve extension in public_id
  const isPdfOrDoc =
    mimeType.includes('pdf') ||
    mimeType.includes('document') ||
    mimeType.includes('zip') ||
    originalExt === '.pdf' ||
    originalExt === '.docx' ||
    originalExt === '.doc' ||
    originalExt === '.zip';

  const resourceType = isPdfOrDoc ? 'raw' : 'image';
  const publicId = isPdfOrDoc ? `${cleanBase}_${uniqueId}${originalExt}` : `${cleanBase}_${uniqueId}`;

  const timestamp = Math.round(new Date().getTime() / 1000);

  // Parameters to sign (alphabetically sorted): folder, public_id, timestamp
  const paramsToSign = {
    folder: folder,
    public_id: publicId,
    timestamp: timestamp
  };

  const sortedKeys = Object.keys(paramsToSign).sort();
  const signString = sortedKeys.map(k => `${k}=${paramsToSign[k]}`).join('&') + apiSecret;
  const signature = crypto.createHash('sha1').update(signString).digest('hex');

  // Build FormData
  const formData = new FormData();

  if (typeof file === 'string' && file.startsWith('data:')) {
    formData.append('file', file);
  } else {
    const blob = new Blob([file], { type: mimeType || (isPdfOrDoc ? 'application/pdf' : 'image/jpeg') });
    formData.append('file', blob, filename);
  }

  formData.append('api_key', apiKey);
  formData.append('timestamp', timestamp.toString());
  formData.append('folder', folder);
  formData.append('public_id', publicId);
  formData.append('signature', signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

  const res = await fetch(endpoint, {
    method: 'POST',
    body: formData
  });

  const data = await res.json();

  if (!res.ok || data.error) {
    const errMsg = data.error?.message || `Cloudinary upload failed with HTTP status ${res.status}`;
    console.error('Cloudinary API error:', errMsg);
    throw new Error(errMsg);
  }

  return {
    success: true,
    url: data.secure_url,
    publicId: data.public_id,
    format: data.format || originalExt.replace('.', ''),
    size: data.bytes || (Buffer.isBuffer(file) ? file.length : 0),
    resourceType: data.resource_type
  };
}

/**
 * Extracts { cloudName, resourceType, publicId } from a Cloudinary asset URL.
 * Returns null if the URL is not a Cloudinary delivery URL.
 */
export function parseCloudinaryUrl(assetUrl) {
  if (!assetUrl || typeof assetUrl !== 'string') return null;
  const trimmed = assetUrl.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return null;

  try {
    const parsed = new URL(trimmed);
    if (!parsed.hostname.includes('res.cloudinary.com')) return null;

    const segments = parsed.pathname.split('/').filter(Boolean);
    // Expected: /<cloud_name>/<resource_type>/<delivery_type>/[transformations/][v1234/]<public_id>
    if (segments.length < 4) return null;

    const cloudName = segments[0];
    const resourceType = segments[1]; // 'image' | 'raw' | 'video'
    const deliveryType = segments[2]; // 'upload' | 'authenticated' | 'private'
    if (!['image', 'raw', 'video'].includes(resourceType)) return null;
    if (!['upload', 'authenticated', 'private'].includes(deliveryType)) return null;

    let rest = segments.slice(3);
    const versionIdx = rest.findIndex((seg) => /^v\d+$/.test(seg));
    if (versionIdx !== -1) {
      rest = rest.slice(versionIdx + 1);
    } else {
      // Drop leading transformation segments (contain ',' or look like w_400 / f_auto)
      while (rest.length > 1 && (rest[0].includes(',') || /^[a-z]{1,3}_/.test(rest[0]))) {
        rest = rest.slice(1);
      }
    }

    if (rest.length === 0) return null;

    let rawPublicId = decodeURIComponent(rest.join('/'));
    // For image and video assets, Cloudinary public_id excludes the file extension; raw keeps it.
    if (resourceType !== 'raw') {
      rawPublicId = rawPublicId.replace(/\.[^/.]+$/, '');
    }

    if (!rawPublicId) return null;
    return { cloudName, resourceType, publicId: rawPublicId };
  } catch {
    return null;
  }
}

/**
 * Deletes an asset from Cloudinary using the Destroy API.
 */
export async function deleteFromCloudinary({ url, publicId, resourceType } = {}) {
  const creds = getCloudinaryCredentials();
  const parsed = url ? parseCloudinaryUrl(url) : null;

  const targetPublicId = publicId || parsed?.publicId;
  const targetResourceType = resourceType || parsed?.resourceType || 'image';

  if (!targetPublicId) {
    throw new Error('Could not determine Cloudinary public_id for deletion.');
  }

  const timestamp = Math.round(Date.now() / 1000);
  const paramsToSign = {
    invalidate: 'true',
    public_id: targetPublicId,
    timestamp
  };

  const sortedKeys = Object.keys(paramsToSign).sort();
  const signString = sortedKeys.map((k) => `${k}=${paramsToSign[k]}`).join('&') + creds.apiSecret;
  const signature = crypto.createHash('sha1').update(signString).digest('hex');

  const body = new URLSearchParams({
    public_id: targetPublicId,
    api_key: creds.apiKey,
    timestamp: timestamp.toString(),
    invalidate: 'true',
    signature
  });

  const endpoint = `https://api.cloudinary.com/v1_1/${creds.cloudName}/${targetResourceType}/destroy`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString()
  });

  const data = await res.json();
  if (!res.ok || data.error) {
    const errMsg = data.error?.message || `Cloudinary destroy failed with HTTP status ${res.status}`;
    throw new Error(errMsg);
  }

  return {
    success: data.result === 'ok' || data.result === 'not found',
    result: data.result,
    publicId: targetPublicId,
    resourceType: targetResourceType
  };
}
