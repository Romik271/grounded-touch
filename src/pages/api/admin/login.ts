import type { APIRoute } from 'astro';
import { adminConfigured, checkPassword, clientIp, json, sameOrigin, setSessionCookie } from '../../../booking/auth';
import { count, hit, reset } from '../../../booking/storage';

export const prerender = false;

const MAX_FAILURES = 5; // per IP per window
const WINDOW_SEC = 15 * 60;

export const POST: APIRoute = async (ctx) => {
  const { request, cookies, url } = ctx;
  if (!sameOrigin(request, url)) return json({ error: 'Forbidden.' }, 403);
  if (!adminConfigured()) return json({ error: 'Admin login is not configured (ADMIN_PASSWORD missing).' }, 503);

  let fallbackIp: string | undefined;
  try {
    fallbackIp = ctx.clientAddress;
  } catch {
    /* not provided by this runtime */
  }
  const ip = clientIp(request, fallbackIp);
  const key = `login:${ip}`;
  if ((await count(key)) >= MAX_FAILURES) {
    return json({ error: 'Too many attempts. Please wait 15 minutes and try again.' }, 429, { 'Retry-After': String(WINDOW_SEC) });
  }

  let body: any = null;
  try {
    body = await request.json();
  } catch {
    /* invalid body */
  }
  if (!checkPassword(body?.password)) {
    const failures = await hit(key, WINDOW_SEC);
    // Small constant delay to slow down guessing.
    await new Promise((r) => setTimeout(r, 400));
    const left = Math.max(0, MAX_FAILURES - failures);
    return json({ error: left ? `Wrong password. ${left} attempt${left === 1 ? '' : 's'} left.` : 'Too many attempts. Please wait 15 minutes and try again.' }, 401);
  }
  await reset(key);
  setSessionCookie(cookies, url);
  return json({ ok: true });
};

export const ALL: APIRoute = () => json({ error: 'Method not allowed.' }, 405);
