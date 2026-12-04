import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { validateAdminSession } from '../../../../lib/betterAuth.js';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0'
};

export async function GET() {
  try {
    const cookieStore = cookies();
    const sessionCookie = cookieStore.get('admin_session');

    if (!sessionCookie || !sessionCookie.value) {
      return NextResponse.json(
        { authenticated: false, error: 'Unauthorized' },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }

    const sessionData = await validateAdminSession(sessionCookie.value);

    if (sessionData && sessionData.user) {
      return NextResponse.json(
        {
          authenticated: true,
          user: sessionData.user
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    const response = NextResponse.json(
      { authenticated: false, error: 'Session expired or invalid' },
      { status: 401, headers: NO_STORE_HEADERS }
    );
    response.cookies.set('admin_session', '', {
      path: '/',
      maxAge: 0,
      expires: new Date(0)
    });
    return response;
  } catch (error) {
    console.error('Session check error:', error);
    return NextResponse.json(
      { authenticated: false, error: 'Failed to verify session' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
