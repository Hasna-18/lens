import { NextResponse } from 'next/server';
import { getEventById } from '../../../../lib/db';
import { getInitialEventBySlug } from '../../../../lib/defaultData';

export async function GET(request, { params }) {
  const idOrSlug = params.slug || params.id;
  if (!idOrSlug) return NextResponse.json({ error: "Missing event slug or ID" }, { status: 400 });

  try {
    const event = await getEventById(idOrSlug);
    if (event) {
      return NextResponse.json(event);
    }
    const fallback = getInitialEventBySlug(idOrSlug);
    if (fallback) {
      return NextResponse.json(fallback);
    }
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  } catch (error) {
    console.warn('DB notice for event fetch:', error?.message || error);
    const fallback = getInitialEventBySlug(idOrSlug);
    if (fallback) {
      return NextResponse.json(fallback);
    }
    return NextResponse.json({ error: 'Failed to fetch event' }, { status: 500 });
  }
}
