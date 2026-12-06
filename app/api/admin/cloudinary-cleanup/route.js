import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { validateAdminSession } from '../../../../lib/betterAuth.js';
import {
  processCloudinaryCleanupQueue,
  getCloudinaryCleanupQueueStatus
} from '../../../../lib/db.js';

export const dynamic = 'force-dynamic';

async function isAuthorizedRequest(request) {
  const authHeader = request.headers.get('authorization') || '';
  const cronSecret = (process.env.CRON_SECRET || process.env.ADMIN_SECRET || '').trim();
  if (cronSecret && authHeader === `Bearer ${cronSecret}`) {
    return true;
  }

  const cookieStore = cookies();
  const sessionCookie = cookieStore.get('admin_session');
  if (!sessionCookie?.value) return false;

  const sessionData = await validateAdminSession(sessionCookie.value);
  return Boolean(sessionData?.user);
}

export async function GET(request) {
  try {
    if (!(await isAuthorizedRequest(request))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const status = await getCloudinaryCleanupQueueStatus();
    return NextResponse.json(status, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to read cleanup queue' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    if (!(await isAuthorizedRequest(request))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const result = await processCloudinaryCleanupQueue();
    return NextResponse.json(
      { success: true, ...result },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to process cleanup queue' },
      { status: 500 }
    );
  }
}
