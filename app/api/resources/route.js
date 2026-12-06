import { NextResponse } from 'next/server';
import { getResources, addResource, updateResource, deleteResource, DEFAULT_RESOURCES } from '../../../lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0'
};

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const fresh = searchParams.get('fresh') === '1';
    const data = await getResources();
    return NextResponse.json(data, {
      headers: fresh
        ? NO_STORE_HEADERS
        : {
            'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400',
          },
    });
  } catch (error) {
    console.warn('DB error in /api/resources, returning defaults:', error?.message);
    return NextResponse.json(DEFAULT_RESOURCES, {
      status: 200,
      headers: NO_STORE_HEADERS
    });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body?.title || !String(body.title).trim()) {
      return NextResponse.json({ error: 'Resource title is required' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    const data = await addResource(body);
    return NextResponse.json(data, { status: 201, headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Failed to create resource' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const targetId = body?.id || body?.slug;
    if (!targetId) {
      return NextResponse.json({ error: 'Resource ID or slug is required' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    const data = await updateResource(targetId, body);
    return NextResponse.json(data, { headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Failed to update resource' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    let targetId = searchParams.get('id') || searchParams.get('slug');
    if (!targetId) {
      try {
        const body = await request.json();
        targetId = body?.id || body?.slug;
      } catch (_) {}
    }
    if (!targetId) {
      return NextResponse.json({ error: 'Resource ID or slug is required' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    const data = await deleteResource(targetId);
    return NextResponse.json(data, { headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Failed to delete resource' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
