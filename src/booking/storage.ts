// Server-only persistent storage for the booking configuration: Upstash Redis
// over its REST API (plain fetch, no SDK). Works with the Vercel Marketplace
// Upstash integration (KV_REST_API_URL / KV_REST_API_TOKEN) or a direct Upstash
// database (UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN).
//
// Public pages call getPublicConfig(): cached in memory for 30 s, 1.5 s timeout,
// and on any storage error they fall back to FALLBACK_CONFIG (mobile request
// only) so the website keeps working.
import { type BookingConfig, FALLBACK_CONFIG, SEED_CONFIG, validateConfig } from './config';

const KEY = 'gt:booking:config';
const PREV_KEY = 'gt:booking:config:previous';

export function env(name: string): string {
  const fromProcess = typeof process !== 'undefined' ? process.env?.[name] : undefined;
  return fromProcess || ((import.meta as any).env?.[name] as string | undefined) || '';
}

function credentials(): { url: string; token: string } | null {
  const url = env('KV_REST_API_URL') || env('UPSTASH_REDIS_REST_URL');
  const token = env('KV_REST_API_TOKEN') || env('UPSTASH_REDIS_REST_TOKEN');
  return url && token ? { url: url.replace(/\/+$/, ''), token } : null;
}

export function storageConfigured(): boolean {
  return credentials() !== null;
}

/** Runs one Redis command (or a pipeline) via the Upstash REST API. */
async function redis(command: (string | number)[] | (string | number)[][], timeoutMs = 1500): Promise<any> {
  const c = credentials();
  if (!c) throw new Error('storage not configured');
  const pipeline = Array.isArray(command[0]);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(pipeline ? `${c.url}/pipeline` : c.url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${c.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(command),
      signal: ctrl.signal,
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`storage HTTP ${res.status}`);
    const body = await res.json();
    if (pipeline) {
      return (body as any[]).map((r) => {
        if (r?.error) throw new Error(`storage error: ${r.error}`);
        return r?.result;
      });
    }
    if (body?.error) throw new Error(`storage error: ${body.error}`);
    return body?.result;
  } finally {
    clearTimeout(timer);
  }
}

export type ConfigSource = 'storage' | 'seed' | 'unconfigured' | 'fallback';

/** Reads the stored configuration (no cache). Throws on storage errors. */
export async function readConfig(): Promise<{ config: BookingConfig; source: ConfigSource }> {
  if (!storageConfigured()) return { config: SEED_CONFIG, source: 'unconfigured' };
  const raw = await redis(['GET', KEY]);
  if (raw === null || raw === undefined) return { config: SEED_CONFIG, source: 'seed' };
  const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
  const { config } = validateConfig(parsed);
  config.updatedAt = typeof parsed?.updatedAt === 'string' ? parsed.updatedAt : null;
  return { config, source: 'storage' };
}

let cache: { value: { config: BookingConfig; source: ConfigSource }; until: number } | null = null;

/** For the public homepages: cached, never throws. */
export async function getPublicConfig(): Promise<{ config: BookingConfig; source: ConfigSource }> {
  const now = Date.now();
  if (cache && cache.until > now) return cache.value;
  try {
    const value = await readConfig();
    cache = { value, until: now + 30_000 };
    return value;
  } catch (err) {
    console.error('[booking] storage unavailable, using safe fallback:', (err as Error).message);
    const value = { config: FALLBACK_CONFIG, source: 'fallback' as const };
    cache = { value, until: now + 10_000 };
    return value;
  }
}

export async function saveConfig(config: BookingConfig): Promise<BookingConfig> {
  const toStore: BookingConfig = { ...config, updatedAt: new Date().toISOString() };
  const previous = await redis(['GET', KEY], 3000);
  const commands: (string | number)[][] = [];
  if (previous) commands.push(['SET', PREV_KEY, typeof previous === 'string' ? previous : JSON.stringify(previous)]);
  commands.push(['SET', KEY, JSON.stringify(toStore)]);
  await redis(commands, 3000);
  cache = null;
  return toStore;
}

// ---------------------------------------------------------------------------
// Fixed-window rate limiting (login attempts). Uses Redis when available so
// limits hold across serverless instances; falls back to per-instance memory.
// ---------------------------------------------------------------------------
const memoryHits = new Map<string, { count: number; until: number }>();

export async function hit(key: string, windowSec: number): Promise<number> {
  const k = `gt:rl:${key}`;
  try {
    if (storageConfigured()) {
      const [count] = await redis([
        ['INCR', k],
        ['EXPIRE', k, windowSec, 'NX'],
      ]);
      return Number(count) || 0;
    }
  } catch {
    /* fall through to memory */
  }
  const now = Date.now();
  const entry = memoryHits.get(k);
  if (!entry || entry.until < now) {
    memoryHits.set(k, { count: 1, until: now + windowSec * 1000 });
    return 1;
  }
  entry.count += 1;
  return entry.count;
}

export async function count(key: string): Promise<number> {
  const k = `gt:rl:${key}`;
  try {
    if (storageConfigured()) return Number(await redis(['GET', k])) || 0;
  } catch {
    /* fall through */
  }
  const entry = memoryHits.get(k);
  return entry && entry.until > Date.now() ? entry.count : 0;
}

export async function reset(key: string): Promise<void> {
  const k = `gt:rl:${key}`;
  memoryHits.delete(k);
  try {
    if (storageConfigured()) await redis(['DEL', k]);
  } catch {
    /* ignore */
  }
}
