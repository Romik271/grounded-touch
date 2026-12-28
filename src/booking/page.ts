// Server-only helper for the server-rendered homepages (/ and /de/).
import type { AstroGlobal } from 'astro';
import { isAdmin } from './auth';
import { MODE_LABELS, berlinDate, isDateString, type Lang } from './config';
import { getPublicConfig } from './storage';
import { buildView, type BookingView } from './view';

export async function homepageBooking(
  Astro: AstroGlobal,
  lang: Lang,
): Promise<{ view: BookingView; preview: { date: string; mode: string } | null }> {
  // Admin-only preview of a chosen date: /?gt_preview=YYYY-MM-DD (ignored
  // without a valid admin session).
  const requested = Astro.url.searchParams.get('gt_preview');
  const previewDate = requested && isDateString(requested) && isAdmin(Astro.cookies) ? requested : null;

  const { config } = await getPublicConfig();
  const view = buildView(config, lang, previewDate ?? berlinDate());

  // Public responses are cached briefly at Vercel's CDN, so saved changes and
  // date transitions appear within about a minute without a redeploy.
  Astro.response.headers.set(
    'Cache-Control',
    previewDate ? 'private, no-store' : 'public, max-age=0, s-maxage=60, stale-while-revalidate=60',
  );
  if (previewDate) Astro.response.headers.set('X-Robots-Tag', 'noindex, nofollow');

  return { view, preview: previewDate ? { date: previewDate, mode: MODE_LABELS[view.mode] } : null };
}
