import { NextResponse } from 'next/server';
import { getNewsById, updateNews, deleteNews } from '../../../../lib/db';
import { getInitialNewsBySlug } from '../../../../lib/defaultData';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0'
};

export async function GET(request, { params }) {
  const resolvedParams = await Promise.resolve(params);
  const idOrSlug = resolvedParams?.slug || resolvedParams?.id;
  if (!idOrSlug) {
    return NextResponse.json({ error: 'Missing news ID or slug' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  try {
    const newsItem = await getNewsById(idOrSlug);
    if (newsItem) {
      return NextResponse.json(newsItem, { headers: NO_STORE_HEADERS });
    }
    const fallback = getInitialNewsBySlug(idOrSlug);
    if (fallback) {
      return NextResponse.json(fallback, { headers: NO_STORE_HEADERS });
    }
    return NextResponse.json({ error: 'News article not found' }, { status: 404, headers: NO_STORE_HEADERS });
  } catch (error) {
    console.warn('DB notice for news fetch:', error?.message || error);
    const fallback = getInitialNewsBySlug(idOrSlug);
    if (fallback) {
      return NextResponse.json(fallback, { headers: NO_STORE_HEADERS });
    }
    return NextResponse.json({ error: error.message || 'Failed to fetch news article' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function PUT(request, { params }) {
  const resolvedParams = await Promise.resolve(params);
  const idOrSlug = resolvedParams?.slug || resolvedParams?.id;
  if (!idOrSlug) {
    return NextResponse.json({ error: 'Missing news ID or slug' }, { status: 400, headers: NO_STORE_HEADERS });
  }
  try {
    const body = await request.json();
    const updated = await updateNews(idOrSlug, body);
    return NextResponse.json(updated, { headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Failed to update news article' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function DELETE(request, { params }) {
  const resolvedParams = await Promise.resolve(params);
  const idOrSlug = resolvedParams?.slug || resolvedParams?.id;
  if (!idOrSlug) {
    return NextResponse.json({ error: 'Missing news ID or slug' }, { status: 400, headers: NO_STORE_HEADERS });
  }
  try {
    const result = await deleteNews(idOrSlug);
    return NextResponse.json(result, { headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Failed to delete news article' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
