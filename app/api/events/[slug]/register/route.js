import { NextResponse } from 'next/server';
import { registerForEvent, getEventRegistrations } from '@/lib/db';

export async function POST(req, { params }) {
  try {
    const { slug } = params;
    const body = await req.json();
    
    if (!body.name || !body.phone || !body.dob) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await registerForEvent(slug, body);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Registration Error:', err);
    return NextResponse.json({ error: 'Failed to register' }, { status: 500 });
  }
}

export async function GET(req, { params }) {
  try {
    const { slug } = params;
    const registrations = await getEventRegistrations(slug);
    return NextResponse.json(registrations);
  } catch (err) {
    console.warn('Registration Fetch Error, returning empty list:', err?.message || err);
    return NextResponse.json([], { status: 200 });
  }
}
