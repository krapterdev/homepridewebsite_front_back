import crypto from 'crypto';
import { cookies } from 'next/headers';
import { query, hashPassword } from './db';

export const ADMIN_COOKIE_NAME = 'hp_session_token';

function getSecret() {
  const secret = process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || '';
  if (!secret) {
    throw new Error('ADMIN_SECRET or ADMIN_PASSWORD environment variable is not set.');
  }
  return secret;
}

export function createSessionToken(user) {
  const payloadObj = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    ts: Date.now(),
  };
  const payload = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('hex');
  try {
    if (!crypto.timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'))) {
      return null;
    }
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed?.email || !parsed?.role) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function isAdminAuthenticated() {
  const user = await getSessionUser();
  return user?.role === 'admin';
}

export async function authenticateUser(email, password) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const passHash = hashPassword(String(password || ''));
  const { rows } = await query(
    `SELECT id, email, name, role, password_hash FROM app_users WHERE LOWER(email) = $1 LIMIT 1`,
    [normalizedEmail]
  );
  if (rows.length === 0) return null;
  const user = rows[0];
  if (user.password_hash !== passHash) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
}
