import type { APIRoute } from 'astro';
import { clearSessionCookie, json, sameOrigin } from '../../../booking/auth';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, url }) => {
  if (!sameOrigin(request, url)) return json({ error: 'Forbidden.' }, 403);
  clearSessionCookie(cookies, url);
  return json({ ok: true });
};

export const ALL: APIRoute = () => json({ error: 'Method not allowed.' }, 405);
