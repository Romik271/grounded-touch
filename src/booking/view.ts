// Builds everything the homepages render for the active booking mode, from the
// resolved configuration + language. Pure and isomorphic.
//
// Tracking button_ids (existing pipeline, existing payload schema):
//   studio online click   book_aroma_oil_60/90/120, book_60min, book_90min   (unchanged ids)
//   mobile online click   book_mobile_aroma_oil_90, book_mobile_thai_90, …
//   mobile WhatsApp       whatsapp_aroma_oil_90/120, whatsapp_thai_90        (unchanged ids)
//   studio WhatsApp       whatsapp_studio_aroma_oil_60, whatsapp_studio_thai_90, …
//   alternative date      whatsapp_alt_date (under the cards), whatsapp_alt_date_exit (exit sheet)
//   banner WhatsApp       whatsapp_mobile_banner, whatsapp_studio_banner, whatsapp_banner
//   general WhatsApp      whatsapp_contact                                    (unchanged id)
//   completed booking     event booking_completed; button_id booking_completed (studio, unchanged)
//                         or booking_completed_mobile (mobile Cal namespace) — BaseLayout.astro
import { t } from '../i18n/strings';
import {
  type BookingConfig,
  type BookingMode,
  type Channel,
  type Lang,
  type LinkKey,
  calLinkFromUrl,
  resolveForDate,
} from './config';

export type Location = 'studio' | 'mobile';
type Minutes = 60 | 90 | 120;

interface ServiceDef {
  key: 'aroma-oil' | 'thai';
  copyKey: 'aromaOil' | 'thai';
  options: { minutes: Minutes; price: number; studioTrack: string; durationTrack: string }[];
}

// Aroma Oil first, Traditional Thai second. Prices are the existing prices.
const SERVICES: ServiceDef[] = [
  {
    key: 'aroma-oil',
    copyKey: 'aromaOil',
    options: [
      { minutes: 60, price: 80, studioTrack: 'book_aroma_oil_60', durationTrack: 'aroma_oil_duration_60' },
      { minutes: 90, price: 110, studioTrack: 'book_aroma_oil_90', durationTrack: 'aroma_oil_duration_90' },
      { minutes: 120, price: 150, studioTrack: 'book_aroma_oil_120', durationTrack: 'aroma_oil_duration_120' },
    ],
  },
  {
    key: 'thai',
    copyKey: 'thai',
    options: [
      { minutes: 60, price: 65, studioTrack: 'book_60min', durationTrack: 'thai_duration_60' },
      { minutes: 90, price: 95, studioTrack: 'book_90min', durationTrack: 'thai_duration_90' },
    ],
  },
];

const COPY = {
  en: {
    hero: {
      mobile_online: 'Book a mobile massage',
      mobile_request: 'Request a mobile massage',
      studio_online: 'Book a session',
      studio_request: 'Request a session',
      paused: 'View sessions',
    },
    heroCta: 'Book a massage',
    ledeMobile: 'Traditional Thai massage and aroma oil massage in Munich. Slow, attentive sessions at your home, adapted to your body.',
    ledeBoth: 'Traditional Thai massage and aroma oil massage in Munich. Slow, attentive sessions in Schwabing or at your home, adapted to your body.',
    ledeNeutral: 'Traditional Thai massage and aroma oil massage in Munich. Slow, attentive sessions, adapted to your body.',
    noteMobile: 'Currently offering home visits only.',
    noteBoth: 'Sessions in Schwabing or at your home.',
    locMobile: 'At your home in Munich',
    locStudio: 'In a private space in Munich-Schwabing',
    choiceLegend: 'Where would you like your massage?',
    choiceMobile: 'At your home',
    choiceStudio: 'In Schwabing',
    bookNow: 'Book now',
    request: 'Request via WhatsApp',
    bannerCta: 'Request an appointment via WhatsApp →',
    bannerCtaPaused: 'Contact me via WhatsApp →',
    altDate: 'Request another date via WhatsApp',
    msgService: {
      mobile: (s: string, m: number) => `Hi Roman, I’d like to enquire about a home visit in Munich for a ${m}-minute ${s}.`,
      studio: (s: string, m: number) => `Hi Roman, I’d like to request an appointment in Munich-Schwabing for a ${m}-minute ${s}.`,
    },
    msgGeneral: {
      mobile: 'Hi Roman, I’d like to enquire about a home visit in Munich.',
      studio: 'Hi Roman, I’d like to request an appointment in Munich-Schwabing.',
      any: 'Hi Roman, I’d like to request an appointment.',
    },
    msgAltDate: {
      mobile: 'Hi Roman, I’d like to request another date for a mobile massage at my home in Munich.',
      studio: 'Hi Roman, I’d like to request another date for a session in Munich-Schwabing.',
      any: 'Hi Roman, I’d like to request another date.',
    },
    faqWhereMobile: (online: boolean) =>
      'Sessions currently take place at your home in central Munich. Please provide the address where the massage will take place when booking.\n\n' +
      (online ? 'You can book available dates online or contact me via WhatsApp to enquire about other dates.' : 'Please contact me via WhatsApp to arrange an appointment.'),
    faqWhereStudio: (loc: string) => `${loc}\n\nView the approximate location on Google Maps.\n\nThe exact address will be shared in your booking confirmation.`,
    faqWhereBoth: (loc: string, area: string) =>
      `You can choose between two options.\n\nIn Schwabing: ${loc}\n\nView the approximate location on Google Maps.\n\nAt your home: ${area}`,
    faqWherePaused: 'New appointments are currently paused. Please contact me via WhatsApp for details.',
    faqHome: (min: number, online: boolean) =>
      `Yes. Home visits in central Munich are available for sessions of ${min} minutes or longer. ` +
      (online
        ? 'Book available dates online or contact me via WhatsApp to enquire about another date.'
        : 'Please contact me via WhatsApp so we can discuss your location, travel time and availability.'),
    faqHomePaused: 'New appointments are currently paused. Please contact me via WhatsApp for details.',
    /** Phrase of faqHome that carries the FAQ's existing inline WhatsApp link. */
    faqHomeLink: (_online: boolean) => 'contact me via WhatsApp',
    mapText: 'View the approximate location on Google Maps.',
    selector: {
      mobileTitle: 'At your place',
      mobileSub: (min: number) => `Mobile massage · From ${min} min`,
      studioTitle: 'At the studio',
      studioSub: 'Currently unavailable',
      helper: '60-minute sessions will return when studio appointments resume.',
    },
    waPhrase: /contact me (?:via|on|through) WhatsApp/i,
  },
  de: {
    hero: {
      mobile_online: 'Mobile Massage buchen',
      mobile_request: 'Mobile Massage anfragen',
      studio_online: 'Termin buchen',
      studio_request: 'Termin anfragen',
      paused: 'Massagen ansehen',
    },
    heroCta: 'Massage buchen',
    ledeMobile: 'Traditionelle Thai-Massage und Aromaölmassage in München. Ruhige, achtsame Sessions bei dir zu Hause, individuell auf dich abgestimmt.',
    ledeBoth: 'Traditionelle Thai-Massage und Aromaölmassage in München. Ruhige, achtsame Sessions in Schwabing oder bei dir zu Hause, individuell auf dich abgestimmt.',
    ledeNeutral: 'Traditionelle Thai-Massage und Aromaölmassage in München. Ruhige, achtsame Sessions, individuell auf dich abgestimmt.',
    noteMobile: 'Aktuell nur Hausbesuche.',
    noteBoth: 'Massagen in Schwabing oder bei dir zu Hause.',
    locMobile: 'Bei dir zu Hause in München',
    locStudio: 'In einem privaten Raum in München-Schwabing',
    choiceLegend: 'Wo möchtest du deine Massage?',
    choiceMobile: 'Bei dir zu Hause',
    choiceStudio: 'In Schwabing',
    bookNow: 'Jetzt buchen',
    request: 'Per WhatsApp anfragen',
    bannerCta: 'Termin per WhatsApp anfragen →',
    bannerCtaPaused: 'Per WhatsApp kontaktieren →',
    altDate: 'Anderen Termin per WhatsApp anfragen',
    msgService: {
      mobile: (s: string, m: number) => `Hallo Roman, ich möchte eine mobile Massage in München anfragen: ${s}, ${m} Minuten.`,
      studio: (s: string, m: number) => `Hallo Roman, ich möchte einen Termin in München-Schwabing anfragen: ${s}, ${m} Minuten.`,
    },
    msgGeneral: {
      mobile: 'Hallo Roman, ich möchte eine mobile Massage in München anfragen.',
      studio: 'Hallo Roman, ich möchte einen Termin in München-Schwabing anfragen.',
      any: 'Hallo Roman, ich möchte einen Termin anfragen.',
    },
    msgAltDate: {
      mobile: 'Hallo Roman, ich möchte einen anderen Termin für eine mobile Massage bei mir zu Hause in München anfragen.',
      studio: 'Hallo Roman, ich möchte einen anderen Termin in München-Schwabing anfragen.',
      any: 'Hallo Roman, ich möchte einen anderen Termin anfragen.',
    },
    faqWhereMobile: (online: boolean) =>
      'Die Massagen finden aktuell bei dir zu Hause in zentralen Münchner Stadtteilen statt. Bitte gib bei der Buchung die Adresse an, an der die Massage stattfinden soll.\n\n' +
      (online ? 'Verfügbare Termine kannst du online buchen. Für andere Termine kannst du mich per WhatsApp kontaktieren.' : 'Für eine Terminvereinbarung kontaktiere mich bitte per WhatsApp.'),
    faqWhereStudio: (loc: string) => `${loc}\n\nUngefähren Standort in Google Maps ansehen.\n\nDie genaue Adresse erhältst du mit deiner Buchungsbestätigung.`,
    faqWhereBoth: (loc: string, area: string) =>
      `Du kannst zwischen zwei Möglichkeiten wählen.\n\nIn Schwabing: ${loc}\n\nUngefähren Standort in Google Maps ansehen.\n\nBei dir zu Hause: ${area}`,
    faqWherePaused: 'Neue Termine sind aktuell pausiert. Bitte kontaktiere mich über WhatsApp für Details.',
    faqHome: (min: number, online: boolean) =>
      `Ja. Hausbesuche in zentralen Münchner Stadtteilen sind ab ${min} Minuten möglich. ` +
      (online
        ? 'Verfügbare Termine kannst du online buchen. Für einen anderen Termin kontaktiere mich bitte per WhatsApp.'
        : 'Bitte kontaktiere mich über WhatsApp, damit wir deinen Standort, die Anfahrtszeit und die Verfügbarkeit besprechen können.'),
    faqHomePaused: 'Neue Termine sind aktuell pausiert. Bitte kontaktiere mich über WhatsApp für Details.',
    /** Phrase of faqHome that carries the FAQ's existing inline WhatsApp link. */
    faqHomeLink: (online: boolean) => (online ? 'per WhatsApp' : 'über WhatsApp'),
    mapText: 'Ungefähren Standort in Google Maps ansehen.',
    selector: {
      mobileTitle: 'Bei dir zu Hause',
      mobileSub: (min: number) => `Mobile Massage · Ab ${min} Min.`,
      studioTitle: 'Im Studio',
      studioSub: 'Aktuell nicht verfügbar',
      helper: '60-minütige Massagen sind wieder verfügbar, sobald Studiotermine angeboten werden.',
    },
    waPhrase: /kontaktiere mich (?:bitte )?(?:über|per) WhatsApp/i,
  },
};

export interface OptionView {
  id: string;
  minutes: Minutes;
  price: number;
  note: string;
  durationTrack: string;
  /** 'cal' → Cal.com popup, 'wa' → WhatsApp enquiry, 'none' → no action (paused). */
  action: 'cal' | 'wa' | 'none';
  label: string;
  track: string;
  calLink: string;
  calNs: string;
  waHref: string;
}

export interface CardView {
  key: string;
  title: string;
  format: string;
  description: string;
  /** Options per location (only locations offered by the mode are present). */
  options: Partial<Record<Location, OptionView[]>>;
  locationLine: Partial<Record<Location, string>>;
}

export interface CtaView {
  label: string;
  href: string;
  track: string;
}

export interface FaqOverride {
  a: string;
  /** Keep the original link when its text is still part of the answer. */
  keepLink?: boolean;
  /** Answer phrase to carry the kept link, when it differs from the original link text. */
  linkText?: string;
}

export interface BookingView {
  mode: BookingMode;
  periodId: string | null;
  locations: Location[];
  defaultLocation: Location;
  /** label: mode-specific booking label; cta: header, hero and floating CTA (scroll to the cards). */
  hero: { label: string; cta: string; note: string | null; lede: string | null };
  banner: {
    heading: string;
    description: string;
    extra: string;
    cta: CtaView | null;
    /** Inline WhatsApp link inside the description ("contact me via WhatsApp"). */
    descriptionLink: { before: string; text: string; after: string; href: string; track: string } | null;
  };
  choice: { legend: string; labels: Record<Location, string> } | null;
  /**
   * Compact location selector shown while only mobile sessions are offered
   * (studio not offered by the active admin booking mode): mobile selected,
   * studio shown as unavailable. null in studio / studio+mobile / paused modes.
   */
  locationSelector: {
    legend: string;
    mobile: { title: string; subtitle: string };
    studio: { title: string; subtitle: string };
    helper: string | null;
  } | null;
  cards: CardView[];
  secondary: CtaView | null;
  exitFeedback: { href: string; track: string };
  faq: Record<string, FaqOverride>;
  anyOnline: boolean;
}

export function waHref(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildView(config: BookingConfig, lang: Lang, date: string): BookingView {
  const r = resolveForDate(config, date);
  const c = COPY[lang];
  const tr = t(lang).short.sessions;
  const s = config.settings;
  const mode = r.mode;

  const locations: Location[] =
    mode === 'studio_mobile' ? ['mobile', 'studio'] : mode.startsWith('studio') ? ['studio'] : ['mobile'];
  const channel: Record<Location, Channel> = { studio: r.studioChannel, mobile: r.mobileChannel };
  const paused = mode === 'paused';
  const wa = (msg: string) => waHref(s.whatsappNumber, msg);

  const cards: CardView[] = SERVICES.map((svc) => {
    const copy = tr.cards[svc.copyKey];
    const options: CardView['options'] = {};
    const locationLine: CardView['locationLine'] = {};
    for (const loc of locations) {
      // Paused: no location promise on the cards.
      locationLine[loc] = paused ? '' : loc === 'mobile' ? c.locMobile : c.locStudio;
      // Mobile: only durations from the configured minimum are offered. The
      // studio list (SERVICES) stays complete for when studio sessions return.
      const list = loc === 'mobile' ? svc.options.filter((o) => o.minutes >= s.mobileMinMinutes) : svc.options;
      options[loc] = list.map((o) => {
        const linkKey = `${loc}_${svc.key.replace(/-/g, '_')}_${o.minutes}` as LinkKey;
        const url = s.links[linkKey] ?? '';
        const base = {
          id: `${svc.key}-${o.minutes}`,
          minutes: o.minutes,
          price: o.price,
          note: tr.durationNote[o.minutes],
          durationTrack: o.durationTrack,
          calLink: '',
          calNs: '',
          waHref: '',
        };
        const trackKey = svc.key.replace(/-/g, '_');
        if (paused) return { ...base, action: 'none' as const, label: '', track: '' };
        if (channel[loc] === 'online' && url) {
          return {
            ...base,
            action: 'cal' as const,
            calLink: calLinkFromUrl(url),
            calNs: loc === 'mobile' ? 'mobile' : o.minutes === 60 ? 'sixty' : 'ninety',
            label: loc === 'mobile' ? c.bookNow : tr.bookLabel[o.minutes],
            track: loc === 'mobile' ? `book_mobile_${trackKey}_${o.minutes}` : o.studioTrack,
          };
        }
        return {
          ...base,
          action: 'wa' as const,
          waHref: wa(c.msgService[loc](copy.title, o.minutes)),
          label: c.request,
          track: loc === 'mobile' ? `whatsapp_${trackKey}_${o.minutes}` : `whatsapp_studio_${trackKey}_${o.minutes}`,
        };
      });
    }
    return { key: svc.key, title: copy.title, format: copy.format, description: copy.description, options, locationLine };
  });

  const anyOnline = !paused && locations.some((l) => channel[l] === 'online');
  const anyRequest = !paused && locations.some((l) => channel[l] === 'request');
  const scope: 'mobile' | 'studio' | 'any' = locations.length > 1 ? 'any' : locations[0];

  // Hero
  let heroLabel: string;
  if (mode === 'studio_mobile') heroLabel = anyOnline ? c.hero.studio_online : c.hero.studio_request;
  else heroLabel = c.hero[mode as keyof typeof c.hero];
  const lede = paused ? c.ledeNeutral : scope === 'mobile' ? c.ledeMobile : scope === 'any' ? c.ledeBoth : null; // null → page default (studio)
  const note = paused ? null : scope === 'mobile' ? c.noteMobile : scope === 'any' ? c.noteBoth : null;

  // Banner (copy from the active period) + its WhatsApp CTA where requests apply.
  const b = r.banner[lang];
  const bannerCta: CtaView | null = paused
    ? { label: c.bannerCtaPaused, href: wa(c.msgGeneral.any), track: 'whatsapp_banner' }
    : anyRequest
      ? {
          label: c.bannerCta,
          href: wa(c.msgGeneral[scope]),
          track: scope === 'mobile' ? 'whatsapp_mobile_banner' : scope === 'studio' ? 'whatsapp_studio_banner' : 'whatsapp_banner',
        }
      : null;

  // Under the cards: alternative date when online booking is open; otherwise
  // the existing general WhatsApp request button.
  const secondary: CtaView | null = paused
    ? null
    : anyOnline
      ? { label: c.altDate, href: wa(c.msgAltDate[scope]), track: 'whatsapp_alt_date' }
      : { label: tr.whatsappLabel, href: wa(c.msgGeneral[scope]), track: 'whatsapp_contact' };

  // FAQ answers that depend on location / availability (keyed by FAQ analytics id).
  const faq: Record<string, FaqOverride> = {};
  const mobileOnline = channel.mobile === 'online';
  if (paused) {
    faq.faq_where_does_it_happen = { a: c.faqWherePaused };
    faq.faq_mobile_massage = { a: c.faqHomePaused, keepLink: true };
  } else if (scope === 'mobile') {
    faq.faq_where_does_it_happen = { a: c.faqWhereMobile(mobileOnline) };
    faq.faq_mobile_massage = { a: c.faqHome(s.mobileMinMinutes, mobileOnline), keepLink: true, linkText: c.faqHomeLink(mobileOnline) };
  } else if (scope === 'any') {
    faq.faq_where_does_it_happen = { a: c.faqWhereBoth(s.studioLocation[lang], s.mobileArea[lang]), keepLink: true };
    faq.faq_mobile_massage = { a: c.faqHome(s.mobileMinMinutes, mobileOnline), keepLink: true, linkText: c.faqHomeLink(mobileOnline) };
  } else {
    faq.faq_where_does_it_happen = { a: c.faqWhereStudio(s.studioLocation[lang]), keepLink: true };
  }

  // While online booking is open, the banner's "contact me via WhatsApp" phrase
  // (also in custom admin texts) becomes an inline link for alternative dates.
  let descriptionLink: BookingView['banner']['descriptionLink'] = null;
  if (anyOnline) {
    const m = c.waPhrase.exec(b.description);
    if (m) {
      descriptionLink = {
        before: b.description.slice(0, m.index),
        text: m[0],
        after: b.description.slice(m.index + m[0].length),
        href: wa(c.msgAltDate[scope]),
        track: 'whatsapp_alt_date_banner',
      };
    }
  }

  return {
    mode,
    periodId: r.period?.id ?? null,
    locations,
    defaultLocation: locations[0],
    hero: { label: heroLabel, cta: paused ? c.hero.paused : c.heroCta, note, lede },
    banner: { heading: b.heading, description: b.description, extra: b.extra, cta: bannerCta, descriptionLink },
    choice: locations.length > 1 ? { legend: c.choiceLegend, labels: { mobile: c.choiceMobile, studio: c.choiceStudio } } : null,
    cards,
    secondary,
    exitFeedback: { href: wa(c.msgAltDate[scope]), track: 'whatsapp_alt_date_exit' },
    faq,
    locationSelector:
      !paused && locations.length === 1 && locations[0] === 'mobile'
        ? {
            legend: c.choiceLegend,
            mobile: { title: c.selector.mobileTitle, subtitle: c.selector.mobileSub(s.mobileMinMinutes) },
            studio: { title: c.selector.studioTitle, subtitle: c.selector.studioSub },
            helper: s.mobileMinMinutes > 60 ? c.selector.helper : null,
          }
        : null,
    anyOnline,
  };
}
