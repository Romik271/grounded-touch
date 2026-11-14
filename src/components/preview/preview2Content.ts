// PREVIEW-ONLY configuration for the second variant at /sessions-preview-2/
// and /de/sessions-preview-2/. Reuses the first preview's services and copy;
// only prices differ. Thai keeps the live production prices (€65 / €95); the
// new services keep the provisional preview prices. Nothing in production
// imports this file.

import { PREVIEW_SERVICES, type OptionId, type PreviewService } from './previewContent';

export const PREVIEW_2_PRICES: Record<OptionId, number> = {
  'thai-60': 65,
  'thai-90': 95,
  'aroma-oil-60': 80,
  'aroma-oil-90': 110,
  'thai-oil-90': 110,
  'thai-oil-120': 145,
  'stretch-60': 80,
  'legs-feet-60': 80,
};

export const PREVIEW_2_SERVICES: PreviewService[] = PREVIEW_SERVICES.map((s) => ({
  ...s,
  options: s.options.map((o) => ({ ...o, price: PREVIEW_2_PRICES[o.id] })),
}));

export const PREVIEW_2_LANG_SWITCH = { en: '/sessions-preview-2/', de: '/de/sessions-preview-2/' };
