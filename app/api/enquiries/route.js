import { NextResponse } from 'next/server';
import {
  addEnquiry,
  getEnquiries,
  deleteEnquiry,
  markEnquiryAsRead,
  markAllEnquiriesAsRead
} from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0'
};

export async function GET() {
  try {
    const enquiries = await getEnquiries();
    return NextResponse.json(enquiries, { headers: NO_STORE_HEADERS });
  } catch (error) {
    console.warn('DB offline or unreachable, returning empty enquiries:', error?.message);
    return NextResponse.json([], { status: 200, headers: NO_STORE_HEADERS });
  }
}

export async function POST(request) {
  try {
    const data = await request.json();

    if (!data?.name?.trim() || !data?.email?.trim() || !data?.message?.trim()) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const newEnquiry = await addEnquiry({
      name: data.name,
      email: data.email,
      organization: data.organization,
      subject: data.subject,
      message: data.message
    });

    return NextResponse.json(newEnquiry, { status: 201, headers: NO_STORE_HEADERS });
  } catch (error) {
    console.error('Error submitting enquiry:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to submit enquiry' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PUT(request) {
  try {
    const data = await request.json();
    if (data?.action === 'mark_all_read') {
      const result = await markAllEnquiriesAsRead();
      return NextResponse.json(result, { headers: NO_STORE_HEADERS });
    }
    if ((data?.action === 'mark_read' || data?.action === 'mark_unread') && data?.id) {
      const updated = await markEnquiryAsRead(data.id, data.action === 'mark_unread' ? 'unread' : 'read');
      return NextResponse.json(updated, { headers: NO_STORE_HEADERS });
    }
    return NextResponse.json({ error: 'Invalid action or missing ID' }, { status: 400, headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to update enquiry' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    let id = searchParams.get('id');
    if (!id) {
      try {
        const body = await request.json();
        id = body?.id;
      } catch (_) {}
    }
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    await deleteEnquiry(id);
    return NextResponse.json({ success: true, id }, { headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to delete enquiry' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
