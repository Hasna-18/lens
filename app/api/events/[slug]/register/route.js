import { NextResponse } from 'next/server';
import { registerForEvent, getEventRegistrations } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0'
};

export async function POST(req, { params }) {
  try {
    const { slug } = params;
    const body = await req.json();

    if (!body?.name?.trim() || !body?.phone?.trim() || !body?.dob?.trim()) {
      return NextResponse.json(
        { error: 'Full name, phone number, and date of birth are required' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const result = await registerForEvent(slug, body);
    return NextResponse.json(result, { status: 201, headers: NO_STORE_HEADERS });
  } catch (err) {
    console.error('Registration Error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to register' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function GET(req, { params }) {
  try {
    const { slug } = params;
    const registrations = await getEventRegistrations(slug);
    return NextResponse.json(registrations, { headers: NO_STORE_HEADERS });
  } catch (err) {
    console.warn('Registration Fetch Error, returning empty list:', err?.message || err);
    return NextResponse.json([], { status: 200, headers: NO_STORE_HEADERS });
  }
}
