import { NextResponse } from 'next/server';
import { getInitiatives, addInitiative, DEFAULT_INITIATIVES } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const initiatives = await getInitiatives();
    return NextResponse.json(initiatives, {
      headers: {
        'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400'
      }
    });
  } catch (error) {
    console.warn('API Error fetching initiatives, returning defaults:', error?.message);
    return NextResponse.json(DEFAULT_INITIATIVES, {
      status: 200,
      headers: { 'Cache-Control': 'no-store' }
    });
  }
}

export async function POST(req) {
  try {
    const data = await req.json();
    if (!data.title) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      );
    }
    const newInitiative = await addInitiative(data);
    return NextResponse.json(newInitiative, { status: 201 });
  } catch (error) {
    console.error('API Error creating initiative:', error);
    return NextResponse.json(
      { error: 'Failed to create initiative' },
      { status: 500 }
    );
  }
}
