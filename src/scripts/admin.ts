// Admin UI for booking management (/admin). Vanilla TS, no framework.
// All authentication and validation is enforced server-side; the checks here
// are only for immediate feedback.
import {
  type BookingConfig,
  type BookingMode,
  type Channel,
  type Lang,
  type LinkKey,
  type Period,
  DEFAULT_BANNERS,
  LINK_KEYS,
  LINK_LABELS,
  MODES,
  MODE_LABELS,
  addDays,
  berlinDate,
  nextChange,
  periodState,
  resolveForDate,
  sortPeriods,
  validateConfig,
} from '../booking/config';

// ---------------------------------------------------------------------------
// Small DOM helper (textContent only — no HTML injection)
// ---------------------------------------------------------------------------
type Child = Node | string | null | undefined | false;
function h(tag: string, attrs: Record<string, any> = {}, ...children: Child[]): HTMLElement {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'value') (el as HTMLInputElement).value = v;
    else if (k === 'checked') (el as HTMLInputElement).checked = !!v;
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of children) if (c !== null && c !== undefined && c !== false) el.append(c);
  return el;
}

const INPUT =
  'mt-1 w-full rounded-[6px] border border-ink/25 bg-ivory px-3 py-2 text-[16px] md:text-[15px] text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink';
const LABEL = 'block text-[13px] text-stone';
const SECTION_TITLE = 'index-label mb-3';
const CARD = 'rounded-[6px] border border-line bg-paper p-4';
const SMALL_BTN = 'btn-outline !px-3.5 !py-1.5 !text-[13px]';

function fmtDate(d: string | null): string {
  if (!d) return 'No end date';
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${d}T00:00:00Z`),
  );
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v));
}

function newId(): string {
  return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function sameBanner(a: Period['banner'], b: Period['banner']): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

// ---------------------------------------------------------------------------
// Login / logout
// ---------------------------------------------------------------------------
const loginForm = document.getElementById('login') as HTMLFormElement | null;
if (loginForm) {
  const msg = document.getElementById('login-msg')!;
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.classList.add('hidden');
    const password = (document.getElementById('password') as HTMLInputElement).value;
    const button = loginForm.querySelector('button[type="submit"]') as HTMLButtonElement;
    button.disabled = true;
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        location.reload();
        return;
      }
      const body = await res.json().catch(() => ({}));
      msg.textContent = body.error || 'Sign-in failed.';
    } catch {
      msg.textContent = 'Network error. Please try again.';
    }
    msg.classList.remove('hidden');
    button.disabled = false;
  });
}

document.getElementById('logout')?.addEventListener('click', async () => {
  if (app && isDirty() && !confirm('You have unsaved changes. Log out anyway?')) return;
  dirtyGuard = false;
  await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' }).catch(() => {});
  location.href = '/admin';
});

// ---------------------------------------------------------------------------
// App state
// ---------------------------------------------------------------------------
const app = document.getElementById('admin-app');
const initialEl = document.getElementById('admin-initial');
let saved: BookingConfig = initialEl ? JSON.parse(initialEl.textContent || '{}') : ({} as BookingConfig);
let draft: BookingConfig = clone(saved);
let dirtyGuard = true;
const openIds = new Set<string>();
let message: { kind: 'ok' | 'error'; text: string; list?: string[] } | null = null;
let previewDate = berlinDate();

const strip = (c: BookingConfig) => JSON.stringify({ periods: c.periods, settings: c.settings });
function isDirty(): boolean {
  // The initial schedule counts as unsaved until it has been stored once.
  return app?.dataset.source === 'seed' || strip(draft) !== strip(saved);
}

window.addEventListener('beforeunload', (e) => {
  if (dirtyGuard && app && isDirty()) {
    e.preventDefault();
    e.returnValue = '';
  }
});

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
function render(): void {
  if (!app) return;
  draft.periods = sortPeriods(draft.periods);
  const parts = [storageNotice(), statusSection(), scheduleSection(), settingsSection(), saveBar()];
  app.replaceChildren(...parts.filter((x): x is HTMLElement => x instanceof Node));
}

function storageNotice(): Child {
  const storage = app!.dataset.storage === 'yes';
  const source = app!.dataset.source;
  if (!storage) {
    return h(
      'p',
      { class: 'mb-5 rounded-[6px] border border-terra/40 bg-terra/10 p-3 text-[14px]' },
      'Storage is not connected (KV_REST_API_URL / KV_REST_API_TOKEN missing). The website uses the initial schedule shown below; changes cannot be saved until storage is configured.',
    );
  }
  if (source === 'seed') {
    return h(
      'p',
      { class: 'mb-5 rounded-[6px] border border-line bg-paper p-3 text-[14px]' },
      'This is the initial schedule. It is not stored yet — save once to keep it in storage.',
    );
  }
  return null;
}

function statusSection(): HTMLElement {
  const today = berlinDate();
  const r = resolveForDate(saved, today);
  const change = nextChange(saved, today);
  const nextMode = change ? MODE_LABELS[resolveForDate(saved, change).mode] : null;
  const draftAtPreview = resolveForDate(draft, previewDate);

  const row = (label: string, value: Child, extra?: Child) =>
    h('div', { class: 'flex flex-col gap-0.5 border-t border-line py-2.5 first:border-t-0 sm:flex-row sm:justify-between sm:gap-4' },
      h('span', { class: 'text-[13px] text-stone' }, label),
      h('span', { class: 'text-right font-medium sm:max-w-[60%]' }, value, extra || null),
    );

  const dateInput = h('input', {
    type: 'date',
    value: previewDate,
    class: `${INPUT} !mt-0 sm:w-auto`,
    'aria-label': 'Preview date',
    onchange: (e: Event) => {
      previewDate = (e.target as HTMLInputElement).value || today;
      render();
    },
  });
  const previewLink = (lang: Lang) =>
    h('a', {
      class: SMALL_BTN,
      href: `${lang === 'de' ? '/de/' : '/'}?gt_preview=${previewDate}&n=${Math.random().toString(36).slice(2, 8)}`,
      target: '_blank',
      rel: 'noopener',
    }, `Preview ${lang.toUpperCase()}`);

  return h('section', { class: 'mb-8' },
    h('h2', { class: SECTION_TITLE }, 'Current status'),
    h('div', { class: CARD },
      row('Current booking mode', MODE_LABELS[r.mode], r.period ? null : h('span', { class: 'block text-[12px] font-normal text-stone' }, 'Default — no period covers today')),
      row('Active until', r.period ? fmtDate(r.period.end) : '—'),
      row('Next scheduled change', change ? `${fmtDate(change)} → ${nextMode}` : 'None'),
      h('div', { class: 'border-t border-line pt-3 mt-1' },
        h('span', { class: 'text-[13px] text-stone' }, 'Preview website'),
        h('div', { class: 'mt-2 flex flex-wrap items-center gap-2' }, dateInput, previewLink('en'), previewLink('de')),
        h('p', { class: 'mt-2 text-[13px] text-stone' },
          `${fmtDate(previewDate)}: ${MODE_LABELS[draftAtPreview.mode]}${draftAtPreview.period ? '' : ' (default)'} — “${draftAtPreview.banner.en.heading}”`,
          isDirty() ? ' · Previews show the saved configuration; save first to preview your changes.' : '',
        ),
      ),
    ),
  );
}

function statePill(p: Period): HTMLElement {
  const s = periodState(p, berlinDate());
  const styles: Record<string, string> = {
    current: 'bg-ink text-ivory',
    upcoming: 'border border-ink/30 text-ink',
    expired: 'bg-line/60 text-stone',
    disabled: 'border border-dashed border-ink/30 text-stone',
  };
  const labels: Record<string, string> = { current: 'Current', upcoming: 'Upcoming', expired: 'Expired', disabled: 'Disabled' };
  return h('span', { class: `inline-block rounded-full px-2.5 py-0.5 text-[12px] ${styles[s]}` }, labels[s]);
}

/** Offer to end an open-ended period one day before `start`. */
function offerToEndOpenPeriods(changed: Period): void {
  for (const q of draft.periods) {
    if (q.id === changed.id || !q.enabled || !changed.enabled || q.end !== null || q.start >= changed.start) continue;
    const endOn = addDays(changed.start, -1);
    if (confirm(`“${MODE_LABELS[q.mode]}” (from ${fmtDate(q.start)}) has no end date.\n\nEnd it on ${fmtDate(endOn)}, one day before the new period starts?`)) {
      q.end = endOn;
    }
  }
}

function periodCard(p: Period, index: number): HTMLElement {
  const update = (fn: () => void, rerender = true) => {
    fn();
    message = null;
    if (rerender) render();
    else refreshSaveBar();
  };

  const field = (label: string, input: HTMLElement) => h('label', { class: 'block' }, h('span', { class: LABEL }, label), input);
  const text = (lang: Lang, key: 'heading' | 'description' | 'extra', multiline: boolean) => {
    const attrs = {
      class: INPUT,
      value: p.banner[lang][key],
      rows: multiline ? 3 : undefined,
      oninput: (e: Event) => update(() => (p.banner[lang][key] = (e.target as HTMLInputElement).value), false),
    };
    return multiline ? h('textarea', attrs) : h('input', { ...attrs, type: 'text' });
  };

  const modeSelect = h('select', {
    class: INPUT,
    onchange: (e: Event) => {
      const mode = (e.target as HTMLSelectElement).value as BookingMode;
      update(() => {
        const old = p.mode;
        p.mode = mode;
        const isDefault = sameBanner(p.banner, DEFAULT_BANNERS[old]);
        if (isDefault || confirm('Replace this period’s banner texts with the default texts for the new mode?')) {
          p.banner = clone(DEFAULT_BANNERS[mode]);
        }
      });
    },
  }, ...MODES.map((m) => h('option', { value: m, selected: m === p.mode ? true : undefined }, MODE_LABELS[m])));

  const channelSelect = (key: 'studioChannel' | 'mobileChannel') =>
    h('select', {
      class: INPUT,
      onchange: (e: Event) => update(() => (p[key] = (e.target as HTMLSelectElement).value as Channel)),
    },
      h('option', { value: 'online', selected: p[key] === 'online' ? true : undefined }, 'Online booking (Cal.com)'),
      h('option', { value: 'request', selected: p[key] === 'request' ? true : undefined }, 'Request via WhatsApp'),
    );

  const startInput = h('input', {
    type: 'date',
    class: INPUT,
    value: p.start,
    required: true,
    onchange: (e: Event) =>
      update(() => {
        p.start = (e.target as HTMLInputElement).value;
        if (p.start) offerToEndOpenPeriods(p);
      }),
  });
  const endInput = h('input', {
    type: 'date',
    class: INPUT,
    value: p.end ?? '',
    disabled: p.end === null ? true : undefined,
    onchange: (e: Event) => update(() => (p.end = (e.target as HTMLInputElement).value || null)),
  });
  const noEnd = h('input', {
    type: 'checkbox',
    class: 'h-4 w-4 accent-[#1C1611]',
    checked: p.end === null,
    onchange: (e: Event) =>
      update(() => {
        p.end = (e.target as HTMLInputElement).checked ? null : p.start || berlinDate();
      }),
  });
  const enabled = h('input', {
    type: 'checkbox',
    class: 'h-4 w-4 accent-[#1C1611]',
    checked: p.enabled,
    onchange: (e: Event) =>
      update(() => {
        p.enabled = (e.target as HTMLInputElement).checked;
        if (p.enabled) offerToEndOpenPeriods(p);
      }),
  });

  const details = h('details', {
    class: 'group',
    open: openIds.has(p.id) ? true : undefined,
    ontoggle: (e: Event) => ((e.target as HTMLDetailsElement).open ? openIds.add(p.id) : openIds.delete(p.id)),
  },
    h('summary', { class: 'flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 py-1' },
      statePill(p),
      h('span', { class: 'font-medium' }, `${fmtDate(p.start)} – ${p.end ? fmtDate(p.end) : 'no end date'}`),
      h('span', { class: 'w-full text-[14px] text-stone sm:w-auto' }, MODE_LABELS[p.mode]),
      h('span', { class: 'ml-auto text-[13px] text-stone group-open:hidden' }, 'Edit'),
    ),
    h('div', { class: 'mt-3 grid gap-3' },
      h('div', { class: 'grid gap-3 sm:grid-cols-2' },
        field('Start date', startInput),
        h('div', {},
          field('End date (inclusive)', endInput),
          h('label', { class: 'mt-2 flex items-center gap-2 text-[14px]' }, noEnd, 'No end date'),
        ),
      ),
      field('Booking mode', modeSelect),
      p.mode === 'studio_mobile'
        ? h('div', { class: 'grid gap-3 sm:grid-cols-2' }, field('Studio', channelSelect('studioChannel')), field('Mobile', channelSelect('mobileChannel')))
        : null,
      ...(['en', 'de'] as Lang[]).map((lang) =>
        h('fieldset', { class: 'grid gap-2 rounded-[6px] border border-line p-3' },
          h('legend', { class: 'px-1 index-label' }, lang === 'en' ? 'English banner' : 'German banner'),
          field('Heading', text(lang, 'heading', false)),
          field('Description', text(lang, 'description', true)),
          field('Additional information (optional, emphasized)', text(lang, 'extra', true)),
        ),
      ),
      h('div', { class: 'flex flex-wrap items-center gap-2 pt-1' },
        h('label', { class: 'mr-auto flex items-center gap-2 text-[14px]' }, enabled, 'Enabled'),
        h('button', {
          type: 'button',
          class: SMALL_BTN,
          onclick: () => update(() => (p.banner = clone(DEFAULT_BANNERS[p.mode]))),
        }, 'Default texts'),
        h('button', {
          type: 'button',
          class: SMALL_BTN,
          onclick: () =>
            update(() => {
              const copy = clone(p);
              copy.id = newId();
              copy.enabled = false; // avoid an immediate overlap; adjust dates, then enable
              if (p.end) {
                copy.start = addDays(p.end, 1);
                copy.end = null;
              }
              draft.periods.push(copy);
              openIds.add(copy.id);
            }),
        }, 'Duplicate'),
        h('button', {
          type: 'button',
          class: `${SMALL_BTN} !border-terra/50 !text-terra hover:!bg-terra hover:!text-ivory`,
          onclick: () => {
            if (confirm(`Delete the period ${fmtDate(p.start)} – ${p.end ? fmtDate(p.end) : 'no end date'}?`)) {
              update(() => (draft.periods = draft.periods.filter((x) => x.id !== p.id)));
            }
          },
        }, 'Delete'),
      ),
    ),
  );
  return h('article', { class: CARD, 'data-period': String(index) }, details);
}

function scheduleSection(): HTMLElement {
  const v = validateConfig(draft);
  const overlapErrors = v.errors.filter((e) => e.startsWith('Active periods overlap') || e.startsWith('Period'));
  return h('section', { class: 'mb-8' },
    h('h2', { class: SECTION_TITLE }, 'Booking schedule'),
    h('p', { class: 'mb-3 text-[13px] text-stone' },
      'Dates use Europe/Berlin time; end dates are inclusive. If no period covers a date, the website shows “Mobile — Request only”. Cal.com still controls actual availability and time slots.'),
    overlapErrors.length
      ? h('ul', { class: 'mb-3 list-disc rounded-[6px] border border-terra/40 bg-terra/10 py-2 pl-8 pr-3 text-[14px]' }, ...overlapErrors.map((e) => h('li', {}, e)))
      : null,
    h('div', { class: 'grid gap-3' },
      ...(draft.periods.length ? draft.periods.map(periodCard) : [h('p', { class: 'text-[14px] text-stone' }, 'No periods yet.')]),
    ),
    h('button', {
      type: 'button',
      class: 'btn-outline mt-3',
      onclick: () => {
        // Default start: the day after the latest scheduled date (or tomorrow).
        const tomorrow = addDays(berlinDate(), 1);
        const afterLast = draft.periods
          .filter((p) => p.enabled)
          .map((p) => addDays(p.end ?? p.start, 1))
          .sort()
          .pop() ?? tomorrow;
        const p: Period = {
          id: newId(),
          start: afterLast > tomorrow ? afterLast : tomorrow,
          end: null,
          mode: 'mobile_request',
          studioChannel: 'request',
          mobileChannel: 'request',
          banner: clone(DEFAULT_BANNERS.mobile_request),
          enabled: true,
        };
        draft.periods.push(p);
        openIds.add(p.id);
        offerToEndOpenPeriods(p);
        message = null;
        render();
      },
    }, '+ Add period'),
  );
}

function settingsSection(): HTMLElement {
  const s = draft.settings;
  const set = (fn: () => void) => {
    fn();
    message = null;
    refreshSaveBar();
  };
  const textInput = (value: string, onValue: (v: string) => void, attrs: Record<string, any> = {}) =>
    h('input', { type: 'text', class: INPUT, value, oninput: (e: Event) => set(() => onValue((e.target as HTMLInputElement).value)), ...attrs });
  const area = (value: string, onValue: (v: string) => void) =>
    h('textarea', { class: INPUT, rows: 2, value, oninput: (e: Event) => set(() => onValue((e.target as HTMLTextAreaElement).value)) });
  const field = (label: string, input: HTMLElement, hint?: string) =>
    h('label', { class: 'block' }, h('span', { class: LABEL }, label), input, hint ? h('span', { class: 'mt-1 block text-[12px] text-stone' }, hint) : null);

  return h('section', { class: 'mb-8' },
    h('h2', { class: SECTION_TITLE }, 'Booking settings'),
    h('div', { class: `${CARD} grid gap-3` },
      h('h3', { class: 'font-serif text-lg' }, 'Cal.com links'),
      h('p', { class: 'text-[13px] text-stone' }, 'Full URLs such as https://cal.com/grounded-touch/… Leave empty to use a WhatsApp request for that option instead.'),
      ...LINK_KEYS.map((key: LinkKey) =>
        field(LINK_LABELS[key], textInput(s.links[key], (v) => (s.links[key] = v.trim()), { inputmode: 'url', placeholder: 'Empty → WhatsApp request', autocapitalize: 'off', spellcheck: 'false' })),
      ),
    ),
    h('div', { class: `${CARD} mt-3 grid gap-3` },
      h('h3', { class: 'font-serif text-lg' }, 'WhatsApp'),
      field('WhatsApp number', textInput(s.whatsappNumber, (v) => (s.whatsappNumber = v), { inputmode: 'tel' }), 'International format without “+” or spaces, e.g. 4915233935530.'),
    ),
    h('div', { class: `${CARD} mt-3 grid gap-3` },
      h('h3', { class: 'font-serif text-lg' }, 'Location'),
      field('Minimum duration for mobile massages',
        h('select', {
          class: INPUT,
          onchange: (e: Event) => set(() => (s.mobileMinMinutes = Number((e.target as HTMLSelectElement).value) as 60 | 90 | 120)),
        }, ...[60, 90, 120].map((m) => h('option', { value: String(m), selected: s.mobileMinMinutes === m ? true : undefined }, `${m} minutes`))),
      ),
      field('Studio location (English)', area(s.studioLocation.en, (v) => (s.studioLocation.en = v)), 'Used in the “Where does it happen?” FAQ in studio modes.'),
      field('Studio location (German)', area(s.studioLocation.de, (v) => (s.studioLocation.de = v))),
      field('Mobile service area (English)', area(s.mobileArea.en, (v) => (s.mobileArea.en = v)), 'Used in the location FAQ in mobile modes.'),
      field('Mobile service area (German)', area(s.mobileArea.de, (v) => (s.mobileArea.de = v))),
    ),
  );
}

let saveBarEl: HTMLElement | null = null;
function saveBar(): HTMLElement {
  saveBarEl = h('div', { class: 'fixed inset-x-0 bottom-0 z-50 border-t border-line bg-ivory/95 backdrop-blur' });
  refreshSaveBar();
  return saveBarEl;
}

function refreshSaveBar(): void {
  if (!saveBarEl) return;
  const dirty = isDirty();
  const status = message
    ? h('div', { role: 'status', class: `text-[14px] ${message.kind === 'ok' ? 'text-ink' : 'text-terra'}` },
        message.text,
        message.list?.length ? h('ul', { class: 'mt-1 list-disc pl-5 text-[13px]' }, ...message.list.map((e) => h('li', {}, e))) : null,
      )
    : h('div', { class: 'text-[14px] text-stone' }, dirty ? 'Unsaved changes' : 'All changes saved');
  saveBarEl.replaceChildren(
    h('div', { class: 'mx-auto flex max-w-3xl items-center gap-3 px-4 py-3 md:px-6' },
      h('div', { class: 'min-w-0 flex-1 max-h-32 overflow-auto' }, status),
      h('button', { type: 'button', class: 'btn-primary shrink-0', disabled: dirty ? undefined : true, onclick: save }, 'Save changes'),
    ),
  );
}

async function save(): Promise<void> {
  const v = validateConfig(draft);
  if (!v.ok) {
    message = { kind: 'error', text: 'Please fix the following before saving:', list: v.errors };
    refreshSaveBar();
    return;
  }
  message = { kind: 'ok', text: 'Saving…' };
  refreshSaveBar();
  try {
    const res = await fetch('/api/admin/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ config: draft }),
    });
    const body = await res.json().catch(() => ({}));
    if (res.ok && body.config) {
      saved = body.config;
      draft = clone(saved);
      app!.dataset.source = 'storage';
      message = { kind: 'ok', text: 'Saved. The website shows the new settings within about a minute.' };
      render();
      return;
    }
    if (res.status === 401) {
      message = { kind: 'error', text: 'Your session has expired. Open /admin in a new tab, sign in, then save again here.' };
    } else {
      message = { kind: 'error', text: body.error || `Saving failed (HTTP ${res.status}).`, list: body.errors };
    }
  } catch {
    message = { kind: 'error', text: 'Network error — your changes were not saved. Please try again.' };
  }
  refreshSaveBar();
}

if (app) render();
