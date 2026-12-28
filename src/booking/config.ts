// Booking management — shared, isomorphic module (used by the server-rendered
// homepages, the admin API and the admin UI). No Node-only imports here.
//
// The schedule decides WHICH booking mode the homepages show on a given date.
// Cal.com stays responsible for actual availability, slots, limits and buffers.

export type BookingMode =
  | 'mobile_online'
  | 'mobile_request'
  | 'studio_online'
  | 'studio_request'
  | 'studio_mobile'
  | 'paused';

export type Channel = 'online' | 'request';
export type Lang = 'en' | 'de';

export interface BannerCopy {
  heading: string;
  description: string;
  /** Optional additional line, shown emphasized below the description. */
  extra: string;
}

export interface Period {
  id: string;
  /** Inclusive start date, YYYY-MM-DD (Europe/Berlin). */
  start: string;
  /** Inclusive end date, YYYY-MM-DD, or null for "no end date". */
  end: string | null;
  mode: BookingMode;
  /** Only used by studio_mobile: how each location can be booked. */
  studioChannel: Channel;
  mobileChannel: Channel;
  banner: Record<Lang, BannerCopy>;
  enabled: boolean;
}

export const LINK_KEYS = [
  'studio_aroma_oil_60',
  'studio_aroma_oil_90',
  'studio_aroma_oil_120',
  'studio_thai_60',
  'studio_thai_90',
  'mobile_aroma_oil_90',
  'mobile_aroma_oil_120',
  'mobile_thai_90',
] as const;
export type LinkKey = (typeof LINK_KEYS)[number];

export const LINK_LABELS: Record<LinkKey, string> = {
  studio_aroma_oil_60: 'Studio · Aroma Oil · 60 min',
  studio_aroma_oil_90: 'Studio · Aroma Oil · 90 min',
  studio_aroma_oil_120: 'Studio · Aroma Oil · 120 min',
  studio_thai_60: 'Studio · Traditional Thai · 60 min',
  studio_thai_90: 'Studio · Traditional Thai · 90 min',
  mobile_aroma_oil_90: 'Mobile · Aroma Oil · 90 min',
  mobile_aroma_oil_120: 'Mobile · Aroma Oil · 120 min',
  mobile_thai_90: 'Mobile · Traditional Thai · 90 min',
};

export interface BookingSettings {
  /** Full Cal.com URLs (https://cal.com/…). Empty → WhatsApp request instead. */
  links: Record<LinkKey, string>;
  /** International format, digits only (e.g. 4915233935530). */
  whatsappNumber: string;
  /** Minimum session length offered as a mobile massage. */
  mobileMinMinutes: 60 | 90 | 120;
  /** Shown in the location FAQ for studio modes. */
  studioLocation: Record<Lang, string>;
  /** Shown in the location FAQ for mobile modes. */
  mobileArea: Record<Lang, string>;
}

export interface BookingConfig {
  version: 1;
  periods: Period[];
  settings: BookingSettings;
  updatedAt: string | null;
}

export const MODES: BookingMode[] = [
  'mobile_online',
  'mobile_request',
  'studio_online',
  'studio_request',
  'studio_mobile',
  'paused',
];

export const MODE_LABELS: Record<BookingMode, string> = {
  mobile_online: 'Mobile — Online booking',
  mobile_request: 'Mobile — Request only',
  studio_online: 'Studio — Online booking',
  studio_request: 'Studio — Request only',
  studio_mobile: 'Studio + Mobile',
  paused: 'Booking paused',
};

/** Mode used when no period covers a date, and when the backend is unavailable. */
export const DEFAULT_MODE: BookingMode = 'mobile_request';

// ---------------------------------------------------------------------------
// Default copy (templates for new periods + fallback banner)
// ---------------------------------------------------------------------------
export const DEFAULT_BANNERS: Record<BookingMode, Record<Lang, BannerCopy>> = {
  mobile_online: {
    en: {
      heading: 'Mobile massages in Munich',
      description:
        'Online booking is currently open for mobile massages this week. For other dates, please contact me via WhatsApp.',
      extra: 'All sessions take place at your home.',
    },
    de: {
      heading: 'Mobile Massagen in München',
      description:
        'Mobile Massagen können diese Woche direkt online gebucht werden. Für andere Termine kontaktiere mich bitte per WhatsApp.',
      extra: 'Alle Massagen finden bei dir zu Hause statt.',
    },
  },
  mobile_request: {
    en: {
      heading: 'Mobile massages in Munich',
      description:
        'I currently offer mobile massages in the comfort of your own home.\n\nPlease contact me via WhatsApp to arrange an appointment.',
      extra: '',
    },
    de: {
      heading: 'Mobile Massagen in München',
      description:
        'Aktuell biete ich mobile Massagen bei dir zu Hause an.\n\nFür eine Terminvereinbarung kontaktiere mich bitte per WhatsApp.',
      extra: '',
    },
  },
  studio_online: {
    en: { heading: 'Sessions in Munich-Schwabing', description: 'Online booking is open for sessions in Munich-Schwabing.', extra: '' },
    de: { heading: 'Massagen in München-Schwabing', description: 'Termine in München-Schwabing kannst du direkt online buchen.', extra: '' },
  },
  studio_request: {
    en: { heading: 'Sessions in Munich-Schwabing', description: 'Please contact me via WhatsApp to arrange an appointment in Munich-Schwabing.', extra: '' },
    de: { heading: 'Massagen in München-Schwabing', description: 'Für einen Termin in München-Schwabing kontaktiere mich bitte per WhatsApp.', extra: '' },
  },
  studio_mobile: {
    en: { heading: 'Studio or home visit', description: 'Choose a session in Munich-Schwabing or a mobile massage at your home.', extra: '' },
    de: { heading: 'Studio oder Hausbesuch', description: 'Wähle eine Massage in München-Schwabing oder eine mobile Massage bei dir zu Hause.', extra: '' },
  },
  paused: {
    en: { heading: 'Bookings are paused', description: 'I’m not taking new appointments at the moment.', extra: '' },
    de: { heading: 'Buchungen pausiert', description: 'Aktuell nehme ich keine neuen Termine an.', extra: '' },
  },
};

export const DEFAULT_SETTINGS: BookingSettings = {
  links: {
    // Existing production event types (previously hard-coded in SessionsShort.astro).
    studio_aroma_oil_60: 'https://cal.com/grounded-touch/aroma-oil-massage-60-min-80',
    studio_aroma_oil_90: 'https://cal.com/grounded-touch/aroma-oil-massage-90-min-110',
    studio_aroma_oil_120: 'https://cal.com/grounded-touch/aroma-oil-massage-120-min-150',
    studio_thai_60: 'https://cal.com/grounded-touch/60-min-thai-massage',
    studio_thai_90: 'https://cal.com/grounded-touch/90-min-thai-massage',
    // New mobile event types.
    mobile_aroma_oil_90: 'https://cal.com/grounded-touch/aroma-oil-massage-90-min-mobile',
    mobile_aroma_oil_120: '',
    mobile_thai_90: 'https://cal.com/grounded-touch/traditional-thai-massage-90-min-mobile',
  },
  whatsappNumber: '4915233935530',
  mobileMinMinutes: 90,
  studioLocation: {
    en: 'A private space in Munich Schwabing, about 8 minutes on foot from U Münchner Freiheit.',
    de: 'Ein privater Raum in München-Schwabing, etwa 8 Gehminuten von der U-Bahn-Station Münchner Freiheit entfernt.',
  },
  mobileArea: {
    en: 'I come to your home anywhere within Munich. Please share your address when booking.',
    de: 'Ich komme innerhalb Münchens zu dir nach Hause. Bitte gib deine Adresse bei der Buchung an.',
  },
};

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v));
}

/**
 * Initial schedule, used only while nothing has been saved in storage yet.
 * Once the admin saves, the stored configuration is the only source of truth.
 */
export const SEED_CONFIG: BookingConfig = {
  version: 1,
  periods: [
    {
      id: 'p-mobile-online-2026-12',
      start: '2026-12-28',
      end: '2027-01-02',
      mode: 'mobile_online',
      studioChannel: 'online',
      mobileChannel: 'online',
      banner: clone(DEFAULT_BANNERS.mobile_online),
      enabled: true,
    },
    {
      id: 'p-mobile-request-2027-01',
      start: '2027-01-03',
      end: null,
      mode: 'mobile_request',
      studioChannel: 'request',
      mobileChannel: 'request',
      banner: clone(DEFAULT_BANNERS.mobile_request),
      enabled: true,
    },
  ],
  settings: clone(DEFAULT_SETTINGS),
  updatedAt: null,
};

/** Safe configuration when the backend is unavailable: no periods → mobile request only. */
export const FALLBACK_CONFIG: BookingConfig = {
  version: 1,
  periods: [],
  settings: clone(DEFAULT_SETTINGS),
  updatedAt: null,
};

// ---------------------------------------------------------------------------
// Dates (Europe/Berlin, inclusive end dates)
// ---------------------------------------------------------------------------
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isDateString(v: unknown): v is string {
  if (typeof v !== 'string' || !DATE_RE.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

/** Today's calendar date in Europe/Berlin as YYYY-MM-DD. */
export function berlinDate(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function covers(p: Period, date: string): boolean {
  return p.start <= date && (p.end === null || date <= p.end);
}

export function sortPeriods(periods: Period[]): Period[] {
  return [...periods].sort((a, b) => a.start.localeCompare(b.start) || (a.end ?? '9999').localeCompare(b.end ?? '9999'));
}

export interface Resolved {
  period: Period | null;
  mode: BookingMode;
  studioChannel: Channel;
  mobileChannel: Channel;
  banner: Record<Lang, BannerCopy>;
}

/** Which booking configuration applies on `date` (YYYY-MM-DD, Berlin). */
export function resolveForDate(config: BookingConfig, date: string): Resolved {
  const active = sortPeriods(config.periods.filter((p) => p.enabled && covers(p, date)));
  const period = active.length ? active[active.length - 1] : null;
  if (!period) {
    return {
      period: null,
      mode: DEFAULT_MODE,
      studioChannel: 'request',
      mobileChannel: 'request',
      banner: clone(DEFAULT_BANNERS[DEFAULT_MODE]),
    };
  }
  const channels: Record<BookingMode, [Channel, Channel]> = {
    mobile_online: ['request', 'online'],
    mobile_request: ['request', 'request'],
    studio_online: ['online', 'request'],
    studio_request: ['request', 'request'],
    studio_mobile: [period.studioChannel, period.mobileChannel],
    paused: ['request', 'request'],
  };
  const [studioChannel, mobileChannel] = channels[period.mode];
  return { period, mode: period.mode, studioChannel, mobileChannel, banner: period.banner };
}

export type PeriodState = 'current' | 'upcoming' | 'expired' | 'disabled';

export function periodState(p: Period, today: string): PeriodState {
  if (!p.enabled) return 'disabled';
  if (p.end !== null && p.end < today) return 'expired';
  if (p.start > today) return 'upcoming';
  return 'current';
}

/** First date after `date` on which the resolved configuration changes, or null. */
export function nextChange(config: BookingConfig, date: string): string | null {
  const current = resolveForDate(config, date).period?.id ?? null;
  const candidates = new Set<string>();
  for (const p of config.periods) {
    if (!p.enabled) continue;
    if (p.start > date) candidates.add(p.start);
    if (p.end !== null && p.end >= date) candidates.add(addDays(p.end, 1));
  }
  for (const c of [...candidates].sort()) {
    if ((resolveForDate(config, c).period?.id ?? null) !== current) return c;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Validation / normalization (server is authoritative; UI reuses it for hints)
// ---------------------------------------------------------------------------
const CAL_URL_RE = /^https:\/\/cal\.com\/[A-Za-z0-9._~\-/]+$/;
const MAX_TEXT = 600;

export function calLinkFromUrl(url: string): string {
  return url.replace(/^https:\/\/cal\.com\//, '').replace(/\/+$/, '');
}

function str(v: unknown, max = MAX_TEXT): string {
  return typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim().slice(0, max) : '';
}

export interface ValidationResult {
  ok: boolean;
  errors: string[];
  config: BookingConfig;
}

export function overlapping(periods: Period[]): [Period, Period][] {
  const active = sortPeriods(periods.filter((p) => p.enabled));
  const out: [Period, Period][] = [];
  for (let i = 0; i < active.length; i++) {
    for (let j = i + 1; j < active.length; j++) {
      const a = active[i];
      const b = active[j];
      const aEnd = a.end ?? '9999-12-31';
      const bEnd = b.end ?? '9999-12-31';
      if (a.start <= bEnd && b.start <= aEnd) out.push([a, b]);
    }
  }
  return out;
}

/** Strictly rebuilds a config from untrusted input; unknown fields are dropped. */
export function validateConfig(input: any): ValidationResult {
  const errors: string[] = [];
  const periodsIn: any[] = Array.isArray(input?.periods) ? input.periods.slice(0, 100) : [];
  const ids = new Set<string>();

  const periods: Period[] = periodsIn.map((p, i) => {
    const label = `Period ${i + 1}`;
    let id = str(p?.id, 64).replace(/[^A-Za-z0-9_-]/g, '');
    if (!id || ids.has(id)) id = `p-${i}-${Math.random().toString(36).slice(2, 8)}`;
    ids.add(id);
    const start = isDateString(p?.start) ? p.start : '';
    if (!start) errors.push(`${label}: a valid start date is required.`);
    let end: string | null = null;
    if (p?.end !== null && p?.end !== undefined && p?.end !== '') {
      if (isDateString(p.end)) end = p.end;
      else errors.push(`${label}: the end date is invalid.`);
    }
    if (start && end && end < start) errors.push(`${label}: the end date is before the start date.`);
    const mode: BookingMode = MODES.includes(p?.mode) ? p.mode : DEFAULT_MODE;
    if (!MODES.includes(p?.mode)) errors.push(`${label}: unknown booking mode.`);
    const ch = (v: any): Channel => (v === 'online' ? 'online' : 'request');
    const banner = {} as Record<Lang, BannerCopy>;
    for (const lang of ['en', 'de'] as Lang[]) {
      const b = p?.banner?.[lang] ?? {};
      banner[lang] = { heading: str(b.heading, 120), description: str(b.description), extra: str(b.extra, 300) };
      if (!banner[lang].heading) errors.push(`${label}: the ${lang.toUpperCase()} banner heading is empty.`);
    }
    return {
      id,
      start,
      end,
      mode,
      studioChannel: ch(p?.studioChannel),
      mobileChannel: ch(p?.mobileChannel),
      banner,
      enabled: p?.enabled !== false,
    };
  });

  for (const [a, b] of overlapping(periods.filter((p) => p.start))) {
    errors.push(
      `Active periods overlap: ${a.start} – ${a.end ?? 'no end'} and ${b.start} – ${b.end ?? 'no end'}.`,
    );
  }

  const s = input?.settings ?? {};
  const links = {} as Record<LinkKey, string>;
  for (const key of LINK_KEYS) {
    const v = str(s?.links?.[key], 300);
    if (v && !CAL_URL_RE.test(v)) errors.push(`${LINK_LABELS[key]}: must be empty or start with https://cal.com/`);
    links[key] = v;
  }
  const whatsappNumber = str(s?.whatsappNumber, 20).replace(/[\s+()-]/g, '');
  if (!/^\d{8,15}$/.test(whatsappNumber)) errors.push('WhatsApp number: use international format, digits only (e.g. 4915233935530).');
  const min = Number(s?.mobileMinMinutes);
  const mobileMinMinutes = (min === 60 || min === 90 || min === 120 ? min : 90) as 60 | 90 | 120;
  if (![60, 90, 120].includes(min)) errors.push('Minimum mobile duration must be 60, 90 or 120 minutes.');
  const loc = (v: any) => ({ en: str(v?.en, 300), de: str(v?.de, 300) });

  const config: BookingConfig = {
    version: 1,
    periods: sortPeriods(periods),
    settings: {
      links,
      whatsappNumber,
      mobileMinMinutes,
      studioLocation: loc(s?.studioLocation),
      mobileArea: loc(s?.mobileArea),
    },
    updatedAt: null,
  };
  return { ok: errors.length === 0, errors, config };
}
