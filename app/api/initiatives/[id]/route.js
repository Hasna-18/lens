import { NextResponse } from 'next/server';
import { getInitiativeById, updateInitiative, deleteInitiative } from '@/lib/db';
import { getInitialInitiativeBySlug } from '@/lib/defaultData';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0'
};

export async function GET(req, { params }) {
  const { id } = params;
  try {
    const item = await getInitiativeById(id);
    if (item) {
      return NextResponse.json(item, { headers: NO_STORE_HEADERS });
    }
    const fallback = getInitialInitiativeBySlug(id);
    if (fallback) {
      return NextResponse.json(fallback, { headers: NO_STORE_HEADERS });
    }
    return NextResponse.json({ error: 'Initiative not found' }, { status: 404, headers: NO_STORE_HEADERS });
  } catch (error) {
    console.warn('API notice fetching single initiative:', error?.message || error);
    const fallback = getInitialInitiativeBySlug(id);
    if (fallback) {
      return NextResponse.json(fallback, { headers: NO_STORE_HEADERS });
    }
    return NextResponse.json({ error: error.message || 'Failed to fetch initiative' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function PUT(req, { params }) {
  try {
    const { id } = params;
    const data = await req.json();
    const updated = await updateInitiative(id, data);
    return NextResponse.json(updated, { headers: NO_STORE_HEADERS });
  } catch (error) {
    console.error('API Error updating initiative:', error);
    return NextResponse.json({ error: error.message || 'Failed to update initiative' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = params;
    const result = await deleteInitiative(id);
    return NextResponse.json(result, { headers: NO_STORE_HEADERS });
  } catch (error) {
    console.error('API Error deleting initiative:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete initiative' }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
