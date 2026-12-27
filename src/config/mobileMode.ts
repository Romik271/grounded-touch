// Temporary "mobile massage only" mode for the homepages (/ and /de/).
//
// true  → banner above the service cards, 60-minute options hidden, card /
//         hero / header CTAs become WhatsApp enquiries or scroll to #sessions,
//         no Cal.com booking opens from the homepages, home-visit copy in the
//         hero and location FAQs (copy: strings.<lang>.short.mobileMode).
// false → everything renders exactly as before (original options, prices,
//         Cal.com links and copy are left untouched in the source).
export const MOBILE_MASSAGE_ONLY = true;

// Shared WhatsApp number (same as the existing homepage WhatsApp links).
export const WHATSAPP_BASE = 'https://wa.me/4915233935530';

export function whatsappHref(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}
