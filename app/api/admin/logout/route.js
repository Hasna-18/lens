import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { destroyAdminSession } from '../../../../lib/betterAuth.js';

export const dynamic = 'force-dynamic';

function isHttpsRequest(request) {
  const forwardedProto = request.headers.get('x-forwarded-proto');
  if (forwardedProto) {
    return forwardedProto.split(',')[0].trim().toLowerCase() === 'https';
  }
  return request.nextUrl?.protocol === 'https:';
}

export async function POST(request) {
  try {
    const cookieStore = cookies();
    const sessionCookie = cookieStore.get('admin_session');

    if (sessionCookie?.value) {
      try {
        await destroyAdminSession(sessionCookie.value);
      } catch (err) {
        console.error('Logout session cleanup warning:', err);
      }
    }

    const response = NextResponse.json(
      {
        success: true,
        message: 'Logged out successfully'
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );

    response.cookies.set('admin_session', '', {
      httpOnly: true,
      secure: isHttpsRequest(request),
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
      expires: new Date(0)
    });

    return response;
  } catch (error) {
    console.error('Logout error:', error);
    const response = NextResponse.json(
      { success: true, message: 'Logged out' },
      { headers: { 'Cache-Control': 'no-store' } }
    );
    response.cookies.set('admin_session', '', {
      httpOnly: true,
      path: '/',
      maxAge: 0,
      expires: new Date(0)
    });
    return response;
  }
}
