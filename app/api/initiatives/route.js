import { NextResponse } from 'next/server';
import { getInitiatives, addInitiative, updateInitiative, deleteInitiative, DEFAULT_INITIATIVES } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0'
};

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const fresh = searchParams.get('fresh') === '1';
    const initiatives = await getInitiatives();
    return NextResponse.json(initiatives, {
      headers: fresh
        ? NO_STORE_HEADERS
        : {
            'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400'
          }
    });
  } catch (error) {
    console.warn('API Error fetching initiatives, returning defaults:', error?.message);
    return NextResponse.json(DEFAULT_INITIATIVES, {
      status: 200,
      headers: NO_STORE_HEADERS
    });
  }
}

export async function POST(req) {
  try {
    const data = await req.json();
    if (!data?.title || !String(data.title).trim()) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    const newInitiative = await addInitiative(data);
    return NextResponse.json(newInitiative, { status: 201, headers: NO_STORE_HEADERS });
  } catch (error) {
    console.error('API Error creating initiative:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create initiative' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PUT(req) {
  try {
    const data = await req.json();
    const targetId = data?.id || data?.slug;
    if (!targetId) {
      return NextResponse.json(
        { error: 'Initiative ID or slug is required' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    const updated = await updateInitiative(targetId, data);
    return NextResponse.json(updated, { headers: NO_STORE_HEADERS });
  } catch (error) {
    console.error('API Error updating initiative:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update initiative' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    let targetId = searchParams.get('id') || searchParams.get('slug');
    if (!targetId) {
      try {
        const body = await req.json();
        targetId = body?.id || body?.slug;
      } catch (_) {}
    }
    if (!targetId) {
      return NextResponse.json(
        { error: 'Initiative ID or slug is required' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    const result = await deleteInitiative(targetId);
    return NextResponse.json(result, { headers: NO_STORE_HEADERS });
  } catch (error) {
    console.error('API Error deleting initiative:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to delete initiative' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
