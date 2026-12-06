import { NextResponse } from 'next/server';
import { getNews, addNews, updateNews, deleteNews, DEFAULT_NEWS } from '../../../lib/db';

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
    const data = await getNews();
    return NextResponse.json(data, {
      headers: fresh
        ? NO_STORE_HEADERS
        : {
            'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400',
          },
    });
  } catch (error) {
    console.warn('DB error in /api/news, returning default news:', error?.message);
    return NextResponse.json(DEFAULT_NEWS, {
      status: 200,
      headers: NO_STORE_HEADERS
    });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body?.title || !String(body.title).trim()) {
      return NextResponse.json({ error: 'News title is required' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    const data = await addNews(body);
    return NextResponse.json(data, { status: 201, headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Failed to create news' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const targetId = body?.id || body?.slug;
    if (!targetId) {
      return NextResponse.json({ error: 'ID or slug is required' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    const data = await updateNews(targetId, body);
    return NextResponse.json(data, { headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Failed to update news' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    let id = searchParams.get('id') || searchParams.get('slug');
    if (!id) {
      try {
        const body = await request.json();
        id = body?.id || body?.slug;
      } catch (_) {}
    }
    if (!id) {
      return NextResponse.json({ error: 'ID or slug is required' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    const data = await deleteNews(id);
    return NextResponse.json(data, { headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Failed to delete news' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
