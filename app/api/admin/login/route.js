import { NextResponse } from 'next/server';
import { loginAdminUser } from '../../../../lib/betterAuth.js';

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
    const body = await request.json();
    const { username, password, rememberMe = true } = body;

    const identifier = username || body.email || body.identifier;
    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, error: 'Please enter both username/email and password.' },
        { status: 400 }
      );
    }

    const userAgent = request.headers.get('user-agent') || '';
    const forwardedFor = request.headers.get('x-forwarded-for') || '';
    const ipAddress = forwardedFor.split(',')[0].trim() || '127.0.0.1';

    const loginResult = await loginAdminUser({
      identifier,
      password,
      userAgent,
      ipAddress,
      rememberMe: Boolean(rememberMe)
    });

    const maxAge = rememberMe ? 60 * 60 * 24 * 30 : 60 * 60 * 24 * 7; // 30 days or 7 days
    const secure = isHttpsRequest(request);

    const response = NextResponse.json(
      {
        success: true,
        message: 'Authentication successful',
        user: loginResult.user
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );

    response.cookies.set('admin_session', loginResult.token, {
      httpOnly: true,
      secure,
      sameSite: 'lax',
      path: '/',
      maxAge,
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Invalid username or password.' },
      { status: 401 }
    );
  }
}
