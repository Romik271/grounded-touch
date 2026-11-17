// PREVIEW-ONLY configuration for the second variant at /sessions-preview-2/
// and /de/sessions-preview-2/. Two cards only (Thai, Aroma Oil), rendered by
// Preview2Sessions.astro. Booking buttons open the real Cal.com events via the
// production embed (data-cal-link, handled by BaseLayout). Nothing in
// production imports this file.

import type { Lang } from '../../i18n/strings';

export type Preview2OptionId = 'thai-60' | 'thai-90' | 'aroma-oil-60' | 'aroma-oil-90';

export interface Preview2Option {
  id: Preview2OptionId;
  minutes: 60 | 90;
  price: number;
  calLink: string;
}

export interface Preview2Service {
  key: string;
  options: Preview2Option[];
  defaultOption: Preview2OptionId;
  copy: Record<Lang, { title: string; format: string; description: string }>;
}

// Thai links are the production events (see sections/short/SessionsShort.astro).
export const PREVIEW_2_SERVICES: Preview2Service[] = [
  {
    key: 'thai',
    options: [
      { id: 'thai-60', minutes: 60, price: 65, calLink: 'grounded-touch/60-min-thai-massage' },
      { id: 'thai-90', minutes: 90, price: 95, calLink: 'grounded-touch/90-min-thai-massage' },
    ],
    defaultOption: 'thai-60',
    copy: {
      en: {
        title: 'Traditional Thai Massage',
        format: 'Without oil · On a mat',
        description:
          'Slow, relaxing bodywork with deeper pressure and assisted stretches, always adapted to you.',
      },
      de: {
        title: 'Traditionelle Thai-Massage',
        format: 'Ohne Öl · Auf der Matte',
        description:
          'Ruhige, entspannende Körperarbeit mit tieferem Druck und unterstützten Dehnungen, individuell auf dich abgestimmt.',
      },
    },
  },
  {
    key: 'aroma-oil',
    options: [
      { id: 'aroma-oil-60', minutes: 60, price: 80, calLink: 'grounded-touch/aroma-oil-massage-60-min-80' },
      { id: 'aroma-oil-90', minutes: 90, price: 110, calLink: 'grounded-touch/aroma-oil-massage-90-min-110' },
    ],
    defaultOption: 'aroma-oil-60',
    copy: {
      en: {
        title: 'Aroma Oil Massage',
        format: 'With oil · On a massage table',
        description: 'An oil massage with flowing movements to help you relax and switch off.',
      },
      de: {
        title: 'Aromaölmassage',
        format: 'Mit Öl · Auf der Massageliege',
        description:
          'Eine Ölmassage mit fließenden Bewegungen, die dir hilft, zu entspannen und abzuschalten.',
      },
    },
  },
];

export const preview2Ui = {
  en: {
    durationLabel: (service: string) => `${service}: duration`,
    durationNote: { 60: 'Focus on selected areas.', 90: 'Time for a full-body session.' },
    book: (m: number) => `Book ${m} min`,
  },
  de: {
    durationLabel: (service: string) => `${service}: Dauer`,
    durationNote: { 60: 'Fokus auf ausgewählte Körperbereiche.', 90: 'Zeit für eine Ganzkörpermassage.' },
    book: (m: number) => `${m} Min. buchen`,
  },
} as const;

export const PREVIEW_2_HERO_LEDE = {
  en: 'Thai massage and aroma oil massage with Roman in Munich Schwabing. Choose the approach and duration that suit you.',
  de: 'Thai-Massage und Aromaölmassage mit Roman in München-Schwabing. Wähle die Massage und Dauer, die zu dir passen.',
};

export const PREVIEW_2_LANG_SWITCH = { en: '/sessions-preview-2/', de: '/de/sessions-preview-2/' };
