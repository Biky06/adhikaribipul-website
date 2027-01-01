// HMAC-signed session cookie and password hashing. Web Crypto keeps both usable on
// Edge and Node, and this module stays free of `fs` so middleware can import it.

import type { AdminCredential } from './types';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export const SESSION_COOKIE = 'adk_admin_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function sessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    'adk-cms-development-secret-change-me'
  );
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'admin123';
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(value: string): Uint8Array<ArrayBuffer> {
  const padded = value.length % 4 ? value + '='.repeat(4 - (value.length % 4)) : value;
  const binary = atob(padded.replace(/-/g, '+').replace(/_/g, '/'));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function importKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(sessionSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

async function sign(body: string): Promise<string> {
  const key = await importKey();
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(body));
  return toBase64Url(new Uint8Array(signature));
}

export interface SessionPayload {
  user: string;
  exp: number;
}

export async function createSessionToken(user = 'admin'): Promise<string> {
  const payload: SessionPayload = { user, exp: Date.now() + SESSION_MAX_AGE * 1000 };
  const body = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const signature = await sign(body);
  return `${body}.${signature}`;
}

export async function verifySessionToken(token?: string | null): Promise<boolean> {
  if (!token) return false;
  const [body, signature] = token.split('.');
  if (!body || !signature) return false;

  const expected = await sign(body);
  if (expected.length !== signature.length) return false;
  let mismatch = 0;
  for (let i = 0; i < expected.length; i += 1) {
    mismatch |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  if (mismatch !== 0) return false;

  try {
    const payload = JSON.parse(decoder.decode(fromBase64Url(body))) as SessionPayload;
    return typeof payload.exp === 'number' && payload.exp > Date.now();
  } catch {
    return false;
  }
}

/* -------------------------------- Passwords -------------------------------- */

export const PASSWORD_MIN_LENGTH = 8;
const PBKDF2_ITERATIONS = 120_000;

/** Length-checked, constant-time-ish string comparison. */
function timingSafeStringEquals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return mismatch === 0;
}

async function derivePasswordHash(
  password: string,
  salt: Uint8Array<ArrayBuffer>,
  iterations: number
): Promise<string> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    key,
    256
  );
  return toBase64Url(new Uint8Array(bits));
}

export async function createPasswordHash(password: string): Promise<AdminCredential> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return {
    passwordHash: await derivePasswordHash(password, salt, PBKDF2_ITERATIONS),
    salt: toBase64Url(salt),
    iterations: PBKDF2_ITERATIONS,
    updatedAt: new Date().toISOString(),
  };
}

export async function verifyPasswordAgainstCredential(
  password: string,
  credential: AdminCredential
): Promise<boolean> {
  const candidate = await derivePasswordHash(
    password,
    fromBase64Url(credential.salt),
    credential.iterations || PBKDF2_ITERATIONS
  );
  return timingSafeStringEquals(candidate, credential.passwordHash);
}

/** Compares against the plaintext env/default password used before one was ever set. */
export function verifyBootstrapPassword(password: string): boolean {
  return timingSafeStringEquals(password, getAdminPassword());
}
