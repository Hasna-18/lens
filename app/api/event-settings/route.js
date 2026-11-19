import { NextResponse } from 'next/server';
import { getEventSettings, updateEventSettings, DEFAULT_EVENT_SETTINGS } from '../../../lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const settings = await getEventSettings();
    return NextResponse.json(settings || DEFAULT_EVENT_SETTINGS, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    });
  } catch (error) {
    console.warn('Error fetching event settings, returning defaults:', error?.message || error);
    return NextResponse.json(DEFAULT_EVENT_SETTINGS, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const updated = await updateEventSettings(body);
    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating event settings:', error);
    return NextResponse.json({ error: error.message || 'Failed to update settings' }, { status: 500 });
  }
}

export async function PUT(request) {
  return POST(request);
}
