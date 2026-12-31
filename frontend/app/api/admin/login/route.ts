import { NextRequest, NextResponse } from 'next/server';
import {
  createSessionToken,
  getAdminPassword,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
} from '@/lib/cms/auth';

export async function POST(req: NextRequest) {
  let password = '';
  try {
    const body = await req.json();
    password = String(body?.password ?? '');
  } catch {
    password = '';
  }

  if (!password || password !== getAdminPassword()) {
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
