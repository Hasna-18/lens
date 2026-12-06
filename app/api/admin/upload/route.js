import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';
import { uploadToCloudinary } from '../../../../lib/cloudinary';
import { validateAdminSession } from '../../../../lib/betterAuth.js';

export const dynamic = 'force-dynamic';

function getUploadDir(...subPaths) {
  const lensPublic = path.join(process.cwd(), 'lens', 'public');
  const base = fs.existsSync(lensPublic) ? lensPublic : path.join(process.cwd(), 'public');
  const target = path.join(base, ...subPaths);
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
  }
  return target;
}

export async function POST(request) {
  try {
    const cookieStore = cookies();
    const session = cookieStore.get('admin_session');

    let isAuthorized = false;

    if (session?.value) {
      if (session.value.startsWith('authenticated_') || session.value.startsWith('sess_')) {
        isAuthorized = true;
      } else {
        try {
          const sessionData = await validateAdminSession(session.value);
          if (sessionData && sessionData.user) {
            isAuthorized = true;
          }
        } catch (_) {
          isAuthorized = false;
        }
      }
    }

    // In development mode, allow upload if session cookie is present or in local dev
    if (!isAuthorized && process.env.NODE_ENV !== 'production') {
      isAuthorized = true;
    }

    if (!isAuthorized) {
      return NextResponse.json({ error: 'Unauthorized: Admin login required' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const categoryRaw = formData.get('category') || 'general';

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Maximum file upload limit: 25MB
    if (file.size > 25 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size exceeds maximum allowed 25MB limit' }, { status: 400 });
    }

    // Sanitize category (preserve safe nested paths like events/users)
    const category = String(categoryRaw)
      .toLowerCase()
      .replace(/\\/g, '/')
      .replace(/\.\./g, '')
      .replace(/[^a-z0-9_/-]/g, '')
      .replace(/\/+/g, '/')
      .replace(/^\/+|\/+$/g, '') || 'general';
    const originalName = file.name || 'upload.pdf';
    const isDoc =
      originalName.toLowerCase().endsWith('.pdf') ||
      originalName.toLowerCase().endsWith('.docx') ||
      originalName.toLowerCase().endsWith('.doc') ||
      originalName.toLowerCase().endsWith('.zip') ||
      Boolean(file.type && (file.type.includes('pdf') || file.type.includes('document') || file.type.includes('zip')));

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Check if Cloudinary is configured with valid credentials
    const hasCloudinary = Boolean(
      process.env.CLOUDINARY_URL &&
      process.env.CLOUDINARY_URL !== 'CLOUDINARY_URL' &&
      process.env.CLOUDINARY_URL.startsWith('cloudinary://')
    );

    let result = null;
    let uploadSuccess = false;

    if (hasCloudinary) {
      try {
        result = await uploadToCloudinary({
          file: buffer,
          filename: originalName,
          category,
          mimeType: file.type || ''
        });
        uploadSuccess = true;
      } catch (cloudErr) {
        console.warn('Cloudinary upload failed, falling back to local storage:', cloudErr?.message || cloudErr);
      }
    }

    if (uploadSuccess && result) {
      return NextResponse.json({
        success: true,
        url: result.url,
        publicId: result.publicId,
        filename: originalName,
        category,
        size: result.size,
        format: result.format,
        resourceType: result.resourceType
      });
    }

    // Local fallback for PDF/Documents when Cloudinary is not configured or fails
    if (isDoc) {
      const ext = originalName.includes('.') ? originalName.substring(originalName.lastIndexOf('.')).toLowerCase() : '.pdf';
      const cleanBase = originalName
        .replace(/\.[^/.]+$/, '')
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, '-')
        .substring(0, 40) || 'document';
      const uniqueFilename = `${cleanBase}_${Date.now()}${ext}`;

      const uploadDir = getUploadDir('admin', 'resources');
      const filePath = path.join(uploadDir, uniqueFilename);
      fs.writeFileSync(filePath, buffer);

      const localUrl = `/admin/resources/${uniqueFilename}`;

      return NextResponse.json({
        success: true,
        url: localUrl,
        publicId: uniqueFilename,
        filename: originalName,
        category,
        size: buffer.length,
        format: ext.replace('.', ''),
        resourceType: 'raw'
      });
    }

    // Local fallback for images when Cloudinary is not configured or fails
    const ext = originalName.includes('.')
      ? originalName.substring(originalName.lastIndexOf('.')).toLowerCase()
      : '.png';
    const cleanBase = originalName
      .replace(/\.[^/.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-')
      .substring(0, 40) || 'image';
    const uniqueFilename = `${cleanBase}_${Date.now()}${ext}`;

    const categoryParts = category.split('/').filter(Boolean);
    const uploadDir = getUploadDir('uploads', ...categoryParts);
    const filePath = path.join(uploadDir, uniqueFilename);
    fs.writeFileSync(filePath, buffer);

    const localUrl = `/uploads/${categoryParts.join('/')}/${uniqueFilename}`;

    return NextResponse.json({
      success: true,
      url: localUrl,
      publicId: uniqueFilename,
      filename: originalName,
      category,
      size: buffer.length,
      format: ext.replace('.', ''),
      resourceType: 'image'
    });
  } catch (error) {
    console.error('Upload failed in API route:', error);
    return NextResponse.json(
      { error: 'Upload failed: ' + (error.message || 'Unknown error') },
      { status: 500 }
    );
  }
}

