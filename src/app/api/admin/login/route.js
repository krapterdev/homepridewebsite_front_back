import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, authenticateUser, createSessionToken } from '@/lib/adminAuth';

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body?.email || '').trim();
    const password = String(body?.password || '');

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const user = await authenticateUser(email, password);
    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const forwardedProto = request.headers.get('x-forwarded-proto') || '';
    const isHttps =
      forwardedProto.includes('https') || request.url.startsWith('https://');
    const token = createSessionToken(user);
    const response = NextResponse.json({ authenticated: true, user });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Login failed' }, { status: 500 });
  }
}
