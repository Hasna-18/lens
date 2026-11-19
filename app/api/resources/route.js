import { NextResponse } from 'next/server';
import { getResources, addResource, updateResource, deleteResource, DEFAULT_RESOURCES } from '../../../lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const data = await getResources();
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.warn('DB error in /api/resources, returning defaults:', error?.message);
    return NextResponse.json(DEFAULT_RESOURCES, {
      status: 200,
      headers: { 'Cache-Control': 'no-store' }
    });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const data = await addResource(body);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    if (!body.id) throw new Error("ID is required");
    const data = await updateResource(body.id, body);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) throw new Error("ID is required");
    const data = await deleteResource(id);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
