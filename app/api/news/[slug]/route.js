import { NextResponse } from 'next/server';
import { getNewsById } from '../../../../lib/db';
import { getInitialNewsBySlug } from '../../../../lib/defaultData';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  const idOrSlug = params.slug || params.id;
  if (!idOrSlug) {
    return NextResponse.json({ error: "Missing news ID or slug" }, { status: 400 });
  }

  try {
    const newsItem = await getNewsById(idOrSlug);
    if (newsItem) {
      return NextResponse.json(newsItem);
    }
    const fallback = getInitialNewsBySlug(idOrSlug);
    if (fallback) {
      return NextResponse.json(fallback);
    }
    return NextResponse.json({ error: "News article not found" }, { status: 404 });
  } catch (error) {
    console.warn('DB notice for news fetch:', error?.message || error);
    const fallback = getInitialNewsBySlug(idOrSlug);
    if (fallback) {
      return NextResponse.json(fallback);
    }
    return NextResponse.json({ error: 'Failed to fetch news article' }, { status: 500 });
  }
}
