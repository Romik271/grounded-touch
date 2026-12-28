// Server-only admin authentication.
//   • Password from the ADMIN_PASSWORD environment variable, compared
//     server-side in constant time. Never sent to or checked in the browser.
//   • Session = stateless HMAC-signed token in an HTTP-only, SameSite=Strict
//     cookie (Secure on HTTPS), valid for SESSION_HOURS. Signing key:
//     ADMIN_SESSION_SECRET, or derived from ADMIN_PASSWORD (so changing the
//     password signs everyone out).
//   • Mutating requests must come from the same origin (CSRF protection).
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';
import { env } from './storage';

export const COOKIE = 'gt_admin';
const SESSION_HOURS = 8;

function password(): string {
  return env('ADMIN_PASSWORD');
}

export function adminConfigured(): boolean {
  return password().length > 0;
}

function signingKey(): Buffer {
  const secret = env('ADMIN_SESSION_SECRET');
  return createHash('sha256').update(secret || `gt-admin-session:${password()}`).digest();
}

function sign(payload: string): string {
  return createHmac('sha256', signingKey()).update(payload).digest('base64url');
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function checkPassword(input: unknown): boolean {
  const expected = password();
  if (!expected || typeof input !== 'string') return false;
  return safeEqual(input, expected);
}

export function createSession(): { token: string; maxAge: number } {
  const maxAge = SESSION_HOURS * 3600;
  const exp = Math.floor(Date.now() / 1000) + maxAge;
  const payload = `${exp}.${randomBytes(12).toString('base64url')}`;
  return { token: `${payload}.${sign(payload)}`, maxAge };
}

export function verifySession(token: string | undefined | null): boolean {
  if (!token || !adminConfigured()) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [exp, nonce, sig] = parts;
  if (!/^\d+$/.test(exp) || Number(exp) < Math.floor(Date.now() / 1000)) return false;
  return safeEqual(sig, sign(`${exp}.${nonce}`));
}

export function isAdmin(cookies: AstroCookies): boolean {
  return verifySession(cookies.get(COOKIE)?.value);
}

export function setSessionCookie(cookies: AstroCookies, url: URL): void {
  const { token, maxAge } = createSession();
  cookies.set(COOKIE, token, {
    httpOnly: true,
    secure: url.protocol === 'https:',
    sameSite: 'strict',
    path: '/',
    maxAge,
  });
}

export function clearSessionCookie(cookies: AstroCookies, url: URL): void {
  cookies.set(COOKIE, '', { httpOnly: true, secure: url.protocol === 'https:', sameSite: 'strict', path: '/', maxAge: 0 });
}

/** Same-origin check for state-changing requests. */
export function sameOrigin(request: Request, url: URL): boolean {
  const origin = request.headers.get('origin');
  if (origin) return origin === url.origin;
  const referer = request.headers.get('referer');
  if (referer) {
    try {
      return new URL(referer).origin === url.origin;
    } catch {
      return false;
    }
  }
  return false;
}

export function clientIp(request: Request, fallback?: string): string {
  const fwd = request.headers.get('x-forwarded-for');
  const ip = (fwd ? fwd.split(',')[0] : '') || request.headers.get('x-real-ip') || fallback || 'unknown';
  return ip.trim().slice(0, 64);
}

export const PRIVATE_HEADERS = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'same-origin',
};

export function json(body: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...PRIVATE_HEADERS, ...extra },
  });
}
