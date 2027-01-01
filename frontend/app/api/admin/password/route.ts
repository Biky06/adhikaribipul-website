import { NextRequest, NextResponse } from 'next/server';
import { changeAdminPassword, usingDefaultPassword } from '@/lib/cms/adminAuth';
import { createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/cms/auth';
import { getAdminCredential } from '@/lib/cms/store';

export const runtime = 'nodejs';

/** Lets the security page show whether a custom password has been set. */
export async function GET() {
  const credential = getAdminCredential();
  return NextResponse.json({
    usingDefault: usingDefaultPassword(),
    updatedAt: credential?.updatedAt ?? null,
  });
}

export async function PUT(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request payload.' }, { status: 400 });
  }

  const result = await changeAdminPassword(
    String(body?.currentPassword ?? ''),
    String(body?.newPassword ?? ''),
    String(body?.confirmPassword ?? '')
  );

  if (!result.ok || !result.credential) {
    return NextResponse.json({ success: false, error: result.error }, { status: 400 });
  }

  // Other browsers keep their old cookie until it expires, so refresh this one.
  const res = NextResponse.json({
    success: true,
    updatedAt: result.credential.updatedAt,
    message: 'Password updated. Use it the next time you sign in.',
  });
  res.cookies.set(SESSION_COOKIE, await createSessionToken('admin'), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
