import { cookies } from 'next/headers';
import crypto from 'crypto';
import { User } from './types';
import { getDb } from './db';

const SECRET_KEY = process.env.DISPUTIQ_AUTH_SECRET || process.env.CLAIMBACK_AUTH_SECRET || 'disputiq-prod-session-key-india-2026-secure-auth';

function base64UrlEncode(str: string): string {
  return Buffer.from(str).toString('base64url');
}

function base64UrlDecode(str: string): string {
  return Buffer.from(str, 'base64url').toString('utf-8');
}

export function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password + SECRET_KEY).digest('hex');
}

export function createSessionToken(userOrId: string | { id: string }): string {
  const userId = typeof userOrId === 'string' ? userOrId : userOrId.id;
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const exp = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60; // 7 days expiration
  const payload = base64UrlEncode(JSON.stringify({ userId, exp }));
  const signature = crypto
    .createHmac('sha256', SECRET_KEY)
    .update(`${header}.${payload}`)
    .digest('base64url');

  return `${header}.${payload}.${signature}`;
}

export const generateSessionToken = createSessionToken;

export function verifySessionToken(token: string): { userId: string } | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const [header, payload, signature] = parts;
    const expectedSig = crypto
      .createHmac('sha256', SECRET_KEY)
      .update(`${header}.${payload}`)
      .digest('base64url');

    if (signature.length !== expectedSig.length) {
      return null;
    }

    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSig))) {
      return null;
    }

    const data = JSON.parse(base64UrlDecode(payload));
    if (data.exp && data.exp < Math.floor(Date.now() / 1000)) {
      return null; // Token has expired
    }

    return { userId: data.userId };
  } catch (e) {
    return null;
  }
}

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token =
    cookieStore.get('cb_session_token')?.value ||
    cookieStore.get('disputiq_session')?.value ||
    cookieStore.get('claimback_session')?.value;

  if (!token) return null;

  const verified = verifySessionToken(token);
  if (!verified) return null;

  try {
    const db = getDb();
    const user = db
      .prepare('SELECT id, email, name, phone, role, is_demo, created_at FROM users WHERE id = ?')
      .get(verified.userId) as User | undefined;
    return user || null;
  } catch (err) {
    return null;
  }
}
