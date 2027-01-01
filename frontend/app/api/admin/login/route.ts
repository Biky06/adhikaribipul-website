import { NextRequest, NextResponse } from 'next/server';
import { createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/cms/auth';
import { verifyAdminPassword } from '@/lib/cms/adminAuth';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  let password = '';
  try {
    const body = await req.json();
    password = String(body?.password ?? '');
  } catch {
    password = '';
  }

  if (!(await verifyAdminPassword(password))) {
    return NextResponse.json(
      { success: false, error: 'Incorrect password. Please try again.' },
      { status: 401 }
    );
  }

  const token = await createSessionToken('admin');
  const res = NextResponse.json({ success: true, user: 'admin' });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
