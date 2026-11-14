// PREVIEW-ONLY content and service data for /sessions-preview/ and
// /de/sessions-preview/. Nothing in production imports this file.
//
// PROVISIONAL PREVIEW PRICES: the prices below are a local concept for review
// only. They are NOT the live prices (production stays at 60 min €65 / 90 min
// €95 in i18n/strings.ts) and must not be copied into production strings,
// structured data, Cal.com descriptions or booking links until confirmed by
// the owner.
//
// FUTURE CAL.COM MAPPING: every option has a stable id. `calLink` stays null
// until the owner supplies confirmed event links — no URL, event id or slug
// here is real. The preview page never opens Cal.com; booking buttons open a
// local preview dialog instead.

import type { Lang } from '../../i18n/strings';

export const PREVIEW_PRICES = { 60: 80, 90: 110, 120: 145 } as const;

type Minutes = keyof typeof PREVIEW_PRICES;

export type OptionId =
  | 'thai-60'
  | 'thai-90'
  | 'aroma-oil-60'
  | 'aroma-oil-90'
  | 'thai-oil-90'
  | 'thai-oil-120'
  | 'stretch-60'
  | 'legs-feet-60';

export interface PreviewOption {
  id: OptionId;
  minutes: Minutes;
  price: number;
  // Approximate division WITHIN the booked total (combination only).
  split?: Record<Lang, string>;
  // Unset on purpose: no confirmed Cal.com event exists yet.
  calLink: string | null;
}

const option = (id: OptionId, minutes: Minutes, split?: Record<Lang, string>): PreviewOption => ({
  id,
  minutes,
  price: PREVIEW_PRICES[minutes],
  split,
  calLink: null,
});

export type CardSize = 'primary' | 'wide' | 'compact';

export interface PreviewService {
  key: string;
  size: CardSize;
  options: PreviewOption[];
  defaultOption: OptionId;
  copy: Record<Lang, { title: string; description: string }>;
}

export const PREVIEW_SERVICES: PreviewService[] = [
  {
    key: 'thai',
    size: 'primary',
    options: [option('thai-60', 60), option('thai-90', 90)],
    defaultOption: 'thai-60',
    copy: {
      en: {
        title: 'Thai Massage',
        description:
          'Pressure, assisted stretches and attentive bodywork on a floor mat. A clothed session, adapted to how your body feels.',
      },
      de: {
        title: 'Thai-Massage',
        description:
          'Drucktechniken, unterstützte Dehnungen und achtsame Körperarbeit auf einer Bodenmatte. Die Massage findet bekleidet statt und wird auf dein Körpergefühl abgestimmt.',
      },
    },
  },
  {
    key: 'aroma-oil',
    size: 'primary',
    options: [option('aroma-oil-60', 60), option('aroma-oil-90', 90)],
    defaultOption: 'aroma-oil-60',
    copy: {
      en: {
        title: 'Aroma Oil Massage',
        description:
          'Slow, flowing oil massage with room to settle and unwind. Pressure and pace are adapted to you.',
      },
      de: {
        title: 'Aromaölmassage',
        description:
          'Eine ruhige Ölmassage mit fließenden Griffen und Zeit zum Entspannen. Druck und Tempo werden auf dich abgestimmt.',
      },
    },
  },
  {
    key: 'thai-oil',
    size: 'wide',
    options: [
      option('thai-oil-90', 90, {
        en: 'Approx. 30 min Thai + 60 min oil.',
        de: 'Ca. 30 Min Thai + 60 Min Öl.',
      }),
      option('thai-oil-120', 120, {
        en: 'Approx. 60 min Thai + 60 min oil.',
        de: 'Ca. 60 Min Thai + 60 Min Öl.',
      }),
    ],
    defaultOption: 'thai-oil-90',
    copy: {
      en: {
        title: 'Thai + Oil',
        description:
          'Assisted stretches and Thai bodywork, followed by a flowing oil massage. Two approaches in one session.',
      },
      de: {
        title: 'Thai + Öl',
        description:
          'Unterstützte Dehnungen und Thai-Körperarbeit, gefolgt von einer fließenden Ölmassage. Zwei Ansätze in einer Session.',
      },
    },
  },
  {
    key: 'stretch',
    size: 'compact',
    options: [option('stretch-60', 60)],
    defaultOption: 'stretch-60',
    copy: {
      en: {
        title: 'Stretch Massage',
        description:
          'A clothed session centred on assisted stretches and gentle movement. The range and intensity follow your comfort.',
      },
      de: {
        title: 'Stretch-Massage',
        description:
          'Eine bekleidete Session mit unterstützten Dehnungen und sanfter Bewegung. Umfang und Intensität richten sich nach deinem Wohlbefinden.',
      },
    },
  },
  {
    key: 'legs-feet',
    size: 'compact',
    options: [option('legs-feet-60', 60)],
    defaultOption: 'legs-feet-60',
    copy: {
      en: {
        title: 'Legs & Feet Massage',
        description:
          'A full hour dedicated to feet, calves and thighs. Focused attention for the parts that carry you, with pressure adapted to you.',
      },
      de: {
        title: 'Bein- und Fußmassage',
        description:
          'Eine ganze Stunde für Füße, Waden und Oberschenkel. Gezielte Aufmerksamkeit für die Teile, die dich tragen, mit individuell abgestimmtem Druck.',
      },
    },
  },
];

export const previewUi = {
  en: {
    seoTitle: 'Sessions preview | Grounded Touch',
    heroLede:
      'Thai massage, aroma oil massage and focused sessions with Roman in Munich Schwabing. Choose the approach and duration that suit you.',
    trustMarker: 'Trained in Chiang Mai, Thailand',
    sessionsTitle: 'Choose your session.',
    sessionsLede:
      'Start with the kind of massage you want, then choose how much time to give yourself. Every session is adapted to you.',
    durationLegend: 'Duration',
    minutes: (m: number) => `${m} min`,
    book: (_m: number) => 'Book a session',
    dialog: {
      title: 'Booking preview',
      service: 'Service',
      duration: 'Duration',
      price: 'Price',
      split: 'Approximate split',
      note: 'Preview only. No appointment is booked and nothing is sent.',
      close: 'Close',
    },
  },
  de: {
    seoTitle: 'Sessions-Vorschau | Grounded Touch',
    heroLede:
      'Thai-Massage, Aromaölmassage und gezielte Sessions mit Roman in München-Schwabing. Wähle die Massage und Dauer, die zu dir passen.',
    trustMarker: 'Ausbildung in Chiang Mai, Thailand',
    sessionsTitle: 'Wähle deine Massage.',
    sessionsLede:
      'Wähle zuerst die Art der Massage und dann die passende Dauer. Jede Session wird individuell auf dich abgestimmt.',
    durationLegend: 'Dauer',
    minutes: (m: number) => `${m} Min`,
    book: (_m: number) => 'Termin buchen',
    dialog: {
      title: 'Buchungsvorschau',
      service: 'Massage',
      duration: 'Dauer',
      price: 'Preis',
      split: 'Ungefähre Aufteilung',
      note: 'Nur eine Vorschau. Es wird kein Termin gebucht und nichts gesendet.',
      close: 'Schließen',
    },
  },
} as const;

// FAQ for the preview page only. Mirrors short.faq in i18n/strings.ts, with
// two scoped changes:
//   • "What should I wear?" — the existing (Thai) answer is limited to Thai and
//     Stretch Massage. The oil line is deliberately neutral: clothing / setup
//     for oil sessions is NOT yet confirmed by the owner.
//   • Gift vouchers — scope kept explicitly to the current 60/90-minute Thai
//     offering; new preview services are not offered as vouchers.
// Everything else (location, payment, mobile sessions, boundaries) is copied
// unchanged.
const mapsHref =
  "https://www.google.com/maps/place/48%C2%B009'59.5%22N+11%C2%B035'07.3%22E/@48.1666021,11.585234,19z/data=!4m4!3m3!8m2!3d48.1665278!4d11.5853611?entry=ttu&g_ep=EgoyMDI2MDcyOS4wIKXMDSoASAFQAw%3D%3D";
const whatsappHref =
  'https://wa.me/4915233935530?text=Hi%20Roman%2C%20I%20would%20like%20to%20book%20a%20massage.';

export interface PreviewFaqItem {
  q: string;
  a: string;
  link?: { text: string; href: string; rel?: string };
}

export const previewFaq: Record<Lang, { label: string; items: PreviewFaqItem[] }> = {
  en: {
    label: 'Questions',
    items: [
      {
        q: 'Where does it happen?',
        a: 'A private space in Munich Schwabing, about 8 minutes on foot from U Münchner Freiheit.\n\nView the approximate location on Google Maps.\n\nThe exact address will be shared in your booking confirmation.',
        link: { text: 'View the approximate location on Google Maps.', href: mapsHref, rel: 'noopener noreferrer' },
      },
      {
        q: 'What should I wear?',
        a: 'For Thai Massage and Stretch Massage, you can wear loose, comfortable clothes or just underwear - whichever feels more comfortable for you.\n\nFor sessions with oil, I will explain what to wear before your session.',
      },
      {
        q: 'How does it feel?',
        a: 'Slow, warm, and quiet. Pressure adjusts to what you actually feel, not to a fixed routine. If something feels off, you can say so at any point.',
      },
      {
        q: 'Payment',
        a: 'Cash, bank transfer, or PayPal after the session. A simple receipt is available on request.',
      },
      {
        q: 'Can I book a massage at my place?',
        a: 'Yes. Mobile sessions within Munich are available on request. Please contact me via WhatsApp before booking so we can discuss your location, travel time and availability.',
        link: { text: 'contact me via WhatsApp', href: whatsappHref },
      },
      {
        q: 'Professional boundaries?',
        a: 'Sessions are strictly professional and focused on relaxation, recovery and wellbeing - nothing more.',
      },
      {
        q: 'Do you offer gift vouchers?',
        a: 'Yes - for 60 or 90-minute Thai Massage sessions. A thoughtful gift for a friend, partner or someone you care about.\n\nGet a voucher →',
        link: {
          text: 'Get a voucher →',
          href: 'https://wa.me/4915233935530?text=Hi%20Roman%2C%20I%27d%20like%20to%20get%20a%20Grounded%20Touch%20gift%20voucher.',
        },
      },
    ],
  },
  de: {
    label: 'Fragen',
    items: [
      {
        q: 'Wo findet die Session statt?',
        a: 'Ein privater Raum in München-Schwabing, etwa 8 Gehminuten von der U-Bahn-Station Münchner Freiheit entfernt.\n\nUngefähren Standort in Google Maps ansehen.\n\nDie genaue Adresse erhältst du mit deiner Buchungsbestätigung.',
        link: { text: 'Ungefähren Standort in Google Maps ansehen.', href: mapsHref, rel: 'noopener noreferrer' },
      },
      {
        q: 'Was soll ich anziehen?',
        a: 'Bei Thai-Massage und Stretch-Massage kannst du lockere, bequeme Kleidung oder einfach Unterwäsche tragen - je nachdem, womit du dich wohler fühlst.\n\nFür Sessions mit Öl erkläre ich dir vorab, was du am besten trägst.',
      },
      {
        q: 'Wie fühlt es sich an?',
        a: 'Ruhig, warm und still. Der Druck passt sich an das an, was du wirklich spürst - nicht an ein festes Programm. Wenn sich etwas nicht stimmig anfühlt, darfst du das jederzeit sagen.',
      },
      {
        q: 'Bezahlung',
        a: 'Bar, per Überweisung oder PayPal nach der Session. Eine einfache Quittung stelle ich dir auf Wunsch aus.',
      },
      {
        q: 'Kann ich eine Massage bei mir zu Hause buchen?',
        a: 'Ja. Mobile Massagen innerhalb Münchens sind auf Anfrage möglich. Bitte kontaktiere mich vor der Buchung über WhatsApp, damit wir deinen Standort, die Anfahrtszeit und die Verfügbarkeit besprechen können.',
        link: { text: 'über WhatsApp', href: whatsappHref },
      },
      {
        q: 'Professionelle Grenzen?',
        a: 'Die Sessions sind rein professionell und auf Entspannung, Regeneration und Wohlbefinden ausgerichtet - nicht mehr.',
      },
      {
        q: 'Gibt es Gutscheine?',
        a: 'Ja - für 60- oder 90-minütige Thai-Massage-Sessions. Ein schönes Geschenk für einen Freund, Partner oder einen lieben Menschen.\n\nGutschein kaufen →',
        link: {
          text: 'Gutschein kaufen →',
          href: 'https://wa.me/4915233935530?text=Hi%20Roman%2C%20ich%20w%C3%BCrde%20gerne%20einen%20Grounded%20Touch%20Gutschein%20kaufen.',
        },
      },
    ],
  },
};
