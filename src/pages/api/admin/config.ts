import type { APIRoute } from 'astro';
import { isAdmin, json, sameOrigin } from '../../../booking/auth';
import { validateConfig } from '../../../booking/config';
import { readConfig, saveConfig, storageConfigured } from '../../../booking/storage';

export const prerender = false;

export const GET: APIRoute = async ({ cookies }) => {
  if (!isAdmin(cookies)) return json({ error: 'Not signed in.' }, 401);
  try {
    const { config, source } = await readConfig();
    return json({ config, source });
  } catch (err) {
    return json({ error: 'Storage is unavailable. Please try again shortly.' }, 503);
  }
};

export const PUT: APIRoute = async ({ request, cookies, url }) => {
  if (!isAdmin(cookies)) return json({ error: 'Not signed in.' }, 401);
  if (!sameOrigin(request, url)) return json({ error: 'Forbidden.' }, 403);
  if (!(request.headers.get('content-type') || '').includes('application/json')) return json({ error: 'Expected JSON.' }, 415);
  if (!storageConfigured()) return json({ error: 'Storage is not configured (KV_REST_API_URL / KV_REST_API_TOKEN missing). Changes cannot be saved.' }, 503);

  let body: any;
  try {
    const text = await request.text();
    if (text.length > 200_000) return json({ error: 'Request too large.' }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: 'Invalid JSON.' }, 400);
  }
  const result = validateConfig(body?.config);
  if (!result.ok) return json({ error: 'Please fix the following:', errors: result.errors }, 422);
  try {
    const saved = await saveConfig(result.config);
    return json({ ok: true, config: saved });
  } catch (err) {
    return json({ error: 'Saving failed — storage is unavailable. Your changes were not saved.' }, 503);
  }
};

export const ALL: APIRoute = () => json({ error: 'Method not allowed.' }, 405);
