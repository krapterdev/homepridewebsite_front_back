import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, getSessionUser } from '@/lib/adminAuth';

export async function GET() {
  const user = await getSessionUser();
  return NextResponse.json({
    authenticated: Boolean(user),
    user: user || null,
  });
}
