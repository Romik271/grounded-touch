export type Lang = 'en' | 'de';

export const strings = {
  en: {
    nav: {
      approach: 'Approach',
      about: 'About',
      sessions: 'Sessions',
      faq: 'FAQ',
      book: 'Book a session',
      menuOpen: 'Open menu',
    },
    hero: {
      eyebrow: 'Thai Bodywork & Massage - Munich Schwabing',
      titleA: 'Your body deserves time ',
      titleB: 'to recover.',
      lede: 'Thai massage in Munich Schwabing, in a calm private space. Attentive sessions for tired legs, tense muscles, and the whole body.',
      cta: 'Book a session',
      secondary: 'The approach',
      alt: 'Bodywork on the leg in a warm daylit studio - Grounded Touch, Munich',
    },
    approach: {
      label: 'Approach',
      titleA: 'Three principles',
      titleB: 'guide every session.',
      lede: 'Each session is adapted to your body in the moment. The pace, pressure, and focus change with what feels right, to create space for relaxation and easier movement.',
      principles: [
        { n: '01', word: 'Slow', text: 'The pace of the session follows the breath, not the clock. Nothing arrives before the body is ready.' },
        { n: '02', word: 'Attentive', text: 'Each touch listens before it moves. Pressure and rhythm are decided by what the tissue answers back.' },
        { n: '03', word: 'Responsive', text: 'No fixed protocol. Areas that need less are given less; areas that ask for more are met with more.' },
      ],
    },
    about: {
      label: 'About',
      title: 'About.',
      summary: 'The person behind Grounded Touch.',
      paragraphs: [
        'My name is Roman.',
        'I came to bodywork through movement - through dance, climbing, walking, and the simple experience of living in a body every day.',
        'Over time, I became interested not only in how the body moves, but in how it holds tension, adapts, and finds its way back to ease.',
        'My approach is slow and attentive. I do not try to force change, but rather give your body and mind space for relaxation and joy.',
        'Each session is a conversation through touch - adjusting to what your body is asking for in that moment.',
        'Grounded Touch is a small private space in Munich where you can slow down, disconnect, and give your body some undivided attention.',
      ],
      training: 'Training',
      caption: 'Thai bodywork training - Chiang Mai, Thailand',
      certAlt: 'Thai bodywork training certificate',
      portraitAlt: 'Portrait - Grounded Touch',
      languages: 'Sessions available in English, Deutsch and Russian.',
    },
    legs: {
      label: 'The focus',
      titleA: 'Legs and feet.',
      titleB: 'The parts that carry you.',
      p1: 'Your feet meet the ground thousands of times a day. Your calves and hips hold you upright through meetings, climbs, commutes, and the walk home in the evening.',
      p2: 'Grounded Touch begins there - with the parts that carry you, and works upward as the body allows. Time returned to legs, feet, hips, and the whole quiet system that keeps you moving.',
      forWhomLabel: 'Who it is for',
      forWhom: [
        'People who walk their city',
        'Cyclists and commuters',
        'Climbers and boulderers',
        'Dancers and movers',
        'Standing professionals',
        'Long-day desk workers',
      ],
      caption: 'Thai bodywork training - Chiang Mai, Thailand',
      alt: 'Studio detail - legs at rest under linen',
    },
    sessions: {
      label: 'Rates',
      title: 'Choose your time.',
      lede: 'Each session is slow, attentive, and adapted to what your body needs. Mobile massage in Munich - I come to your home or preferred location.',
      minLabel: 'min',
      bookLabel: 'Book',
      rows: [
        { duration: '60', price: '65', title: 'A short pause', text: 'Time enough to settle from head to feet. Ideal for a first visit.' },
        { duration: '90', price: '95', title: 'A longer stay', text: 'More room for the body to unwind. The work reaches deeper without pushing.' },
      ],
      bookingLabel: 'Booking',
      bookingTitle: 'Find a time that works for you.',
      bookingLede: 'You will receive a short confirmation with the details for your visit.',
      whatsapp: 'WhatsApp',
    },
    faq: {
      label: 'Questions',
      title: 'Before your first visit.',
      items: [
        { q: 'Where does it happen?', a: 'At my place:\nA private space in Munich-Schwabing, about 8 minutes on foot from U Münchner Freiheit. The exact address is provided after your booking is confirmed.\n\nAt your place:\nAvailable within Munich. Please provide your address when booking.' },
        { q: 'What should I wear?', a: 'You can wear loose, comfortable clothes or just underwear - whichever feels more comfortable for you.' },
        { q: 'How does it feel?', a: 'Slow, warm, and quiet. Pressure adjusts to what you actually feel, not to a fixed routine. If something feels off, you can say so at any point.' },
        { q: 'Payment', a: 'Cash, bank transfer, or PayPal after the session. A simple receipt is available on request.' },
        { q: 'Cancellation', a: 'If you need to cancel or reschedule, please let me know as early as possible. Your time slot is reserved specifically for you, and giving notice helps make it available to someone else.' },
        { q: 'Boundaries', a: 'This is non-sexual bodywork. Every person is welcome regardless of gender, body, or background. Consent is checked before and during the session - you can pause or stop at any point.' },
        { q: 'Professional boundaries?', a: 'Sessions are strictly professional and focused on relaxation, recovery and wellbeing - nothing more.' },
      ],
    },
    footer: {
      tagline: 'Slow, attentive bodywork.',
      taglineCity: 'Munich.',
      site: 'Site',
      legal: 'Legal',
      disclaimer: 'This is not medical treatment',
      instagramLabel: 'Follow Grounded Touch on Instagram',
      whatsappLabel: 'Contact Grounded Touch on WhatsApp',
    },
    seo: {
      title: 'Thai & Aroma Oil Massage in Munich | Grounded Touch',
      description: 'Traditional Thai massage and aroma oil massage with Roman in Munich-Schwabing. Individual sessions in a calm private space. Choose your massage and book online.',
    },
    short: {
      // Homepage-only hero paragraph (Hero.astro `lede` prop). hero.lede stays
      // as-is for /long.
      heroLede: 'Traditional Thai massage and aroma oil massage in Munich Schwabing. Slow, attentive sessions in a calm private space, adapted to your body.',
      // Temporary mobile-massage-only mode (src/config/mobileMode.ts).
      mobileMode: {
        bannerTitle: 'Mobile massages in Munich',
        bannerText: 'Online bookings are temporarily paused. I’m currently offering home visits for sessions of 90 minutes or longer.',
        bannerCta: 'Request an appointment via WhatsApp →',
        ctaLabel: 'Request a session',
        ctaNote: 'Currently offering home visits only.',
        heroLede: 'Traditional Thai massage and aroma oil massage in Munich. Slow, attentive sessions at your home, adapted to your body.',
        requestLabel: 'Request via WhatsApp',
        generalMessage: 'Hi Roman, I’d like to enquire about a home visit in Munich.',
        serviceMessage: (service: string, minutes: number) =>
          `Hi Roman, I’d like to enquire about a home visit in Munich for a ${minutes}-minute ${service}.`,
        // FAQ answer overrides, keyed by the FAQ's analytics id (FaqShort.astro).
        faq: {
          faq_where_does_it_happen: {
            a: 'Appointments currently take place at your home in Munich and are arranged via WhatsApp.',
          },
          faq_mobile_massage: {
            a: 'Yes. Home visits within Munich are currently available for sessions of 90 minutes or longer. Please contact me via WhatsApp so we can discuss your location, travel time and availability.',
          },
        },
      },
      approach: {
        title: 'Three principles guide every session.',
        principles: [
          { word: 'Slow', text: 'The pace follows your body. Nothing is rushed. Time is given where it is needed.' },
          { word: 'Attentive', text: 'Listen before applying pressure. I react to what your body communicates.' },
          { word: 'Responsive', text: 'No two sessions are exactly the same. The work adapts to where you hold tension and what you need.' },
        ],
      },
      about: {
        title: 'About.',
        summary: 'The person behind Grounded Touch.',
        paragraphs: [
          'My name is Roman.',
          'I came to bodywork through movement - dance, climbing, and a curiosity about how the body adapts, holds tension, and finds balance again.',
          'My approach is calm and attentive: every session is shaped by the person in front of me, not by a fixed routine.',
        ],
        bullets: [
          'Male massage therapist with certified Thai massage training in Chiang Mai, Thailand',
          'Calm, attentive, individual sessions',
          'Focus on recovery instead of routines',
          'Working with breath, movement and tissue response',
        ],
        training: 'Training',
        caption: 'Thai bodywork training - Chiang Mai, Thailand',
        certAlt: 'Thai bodywork training certificate',
        portraitAlt: 'Portrait - Grounded Touch',
        openCert: 'Open certificate',
        close: 'Close',
        instagram: 'Follow Grounded Touch on Instagram →',
      },
      legs: {
        title: 'Legs and feet - the parts that carry you.',
        paragraph: 'Grounded Touch starts with the parts that carry you - feet, calves, hips - and works upward as the body allows.',
        forWhomLabel: 'Who it is for',
        forWhom: [
          'Desk workers seeking recovery and movement',
          'Climbers, cyclists and active lifestyles',
          'People dealing with everyday stress and tension',
        ],
        alt: 'Studio detail - legs at rest under linen',
        // Homepage photo (LegsShort with oilPhoto).
        oilPhotoAlt: 'Roman giving an oil massage to a client’s leg on a massage table.',
      },
      sessions: {
        title: 'Choose your session.',
        durationLabel: 'duration',
        durationNote: { 60: 'Focus on selected areas.', 90: 'Time for a full-body session.', 120: 'Extra time for an unhurried full-body session.' },
        minLabel: 'min',
        bookLabel: { 60: 'Book 60 min', 90: 'Book 90 min', 120: 'Book 120 min' },
        cards: {
          thai: {
            title: 'Traditional Thai Massage',
            format: 'Without oil · On a mat',
            description:
              'Slow, relaxing bodywork with deeper pressure and assisted stretches, always adapted to you.',
          },
          aromaOil: {
            title: 'Aroma Oil Massage',
            format: 'With oil · On a table',
            description: 'An oil massage with flowing movements to help you relax and switch off.',
          },
        },
        whatsappLabel: 'Book via WhatsApp',
      },
      reviews: {
        title: 'What clients say.',
        starsLabel: '5 out of 5 stars',
        ratingSuffix: 'on',
        googleReviewLabel: 'Google review',
        collapsed: 'Read full review →',
        expanded: 'See on Google Maps →',
        readAriaPrefix: "Read ",
        readAriaSuffix: "'s review",
        seeAllAriaLabel: 'See all Grounded Touch reviews on Google',
      },
      faq: {
        label: 'Questions',
        items: [
          {
            q: 'What’s the difference between Thai massage and aroma oil massage?',
            a: 'Traditional Thai massage takes place on a mat, without oil, and combines pressure with assisted stretches. Aroma oil massage takes place on a massage table and uses flowing movements with oil. Both follow a slow, attentive approach, with pressure adapted to you.',
          },
          {
            q: 'Where does it happen?',
            a: 'A private space in Munich Schwabing, about 8 minutes on foot from U Münchner Freiheit.\n\nView the approximate location on Google Maps.\n\nThe exact address will be shared in your booking confirmation.',
            link: {
              text: 'View the approximate location on Google Maps.',
              href: 'https://www.google.com/maps/place/48%C2%B009\'59.5%22N+11%C2%B035\'07.3%22E/@48.1666021,11.585234,19z/data=!4m4!3m3!8m2!3d48.1665278!4d11.5853611?entry=ttu&g_ep=EgoyMDI2MDcyOS4wIKXMDSoASAFQAw%3D%3D',
              track: 'faq_location_map',
              rel: 'noopener noreferrer',
            },
          },
          {
            q: 'What should I wear?',
            a: 'You can wear loose, comfortable clothes or just underwear - whichever feels more comfortable for you.',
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
            link: {
              text: 'contact me via WhatsApp',
              href: 'https://wa.me/4915233935530?text=Hi%20Roman%2C%20I%20would%20like%20to%20book%20a%20massage.',
              track: 'whatsapp_contact',
            },
          },
          {
            q: 'Professional boundaries?',
            a: 'Sessions are strictly professional and focused on relaxation, recovery and wellbeing - nothing more.',
          },
          {
            q: 'Do you offer gift vouchers?',
            a: 'Yes - for 60 or 90-minute sessions. A thoughtful gift for a friend, partner or someone you care about.\n\nGet a voucher →',
            link: {
              text: 'Get a voucher →',
              href: 'https://wa.me/4915233935530?text=Hi%20Roman%2C%20I%27d%20like%20to%20get%20a%20Grounded%20Touch%20gift%20voucher.',
              track: 'gift_voucher_whatsapp',
            },
          },
        ],
      },
    },
  },
  de: {
    nav: {
      approach: 'Ansatz',
      about: 'Über mich',
      sessions: 'Sessions',
      faq: 'Fragen',
      book: 'Termin buchen',
      menuOpen: 'Menü öffnen',
    },
    hero: {
      eyebrow: 'Thai Massage & achtsame Körperarbeit - München Schwabing',
      titleA: 'Dein Körper verdient Zeit ',
      titleB: 'zur Erholung.',
      lede: 'Thai Massage in München Schwabing, in einem ruhigen privaten Raum. Aufmerksame Sessions für müde Beine, verspannte Muskeln und den ganzen Körper.',
      cta: 'Termin buchen',
      secondary: 'Der Ansatz',
      alt: 'Sanfte Arbeit am Bein in einem warmen, tageslichthellen Studio - Grounded Touch, München',
    },
    approach: {
      label: 'Ansatz',
      titleA: 'Drei Prinzipien',
      titleB: 'tragen jede Session.',
      lede: 'Jede Session wird im Moment auf deinen Körper abgestimmt. Tempo, Druck und Fokus verändern sich mit dem, was gerade stimmig ist - für Entspannung und leichtere Beweglichkeit.',
      principles: [
        { n: '01', word: 'Ruhig', text: 'Das Tempo folgt dem Atem, nicht der Uhr. Nichts geschieht, bevor dein Körper bereit ist.' },
        { n: '02', word: 'Achtsam', text: 'Jede Berührung hört zuerst zu. Druck und Rhythmus richten sich nach dem, was dein Gewebe zurückgibt.' },
        { n: '03', word: 'Wandelbar', text: 'Kein festes Protokoll. Wo weniger genügt, gibt es weniger. Wo mehr gefragt ist, wird mehr gegeben.' },
      ],
    },
    about: {
      label: 'Über mich',
      title: 'Über mich.',
      summary: 'Die Person hinter Grounded Touch.',
      paragraphs: [
        'Mein Name ist Roman.',
        'Zur Körperarbeit bin ich über Bewegung gekommen - durch Tanzen, Klettern, Gehen und die einfache Erfahrung, jeden Tag in einem Körper zu leben.',
        'Mit der Zeit hat mich nicht nur interessiert, wie sich der Körper bewegt, sondern auch wie er Spannung hält, sich anpasst und zurück in die Leichtigkeit findet.',
        'Mein Ansatz ist ruhig und achtsam. Ich versuche nichts zu erzwingen, sondern gebe deinem Körper und deinem Kopf Raum für Entspannung und Freude.',
        'Jede Session ist ein Gespräch durch Berührung - angepasst an das, was dein Körper in diesem Moment braucht.',
        'Grounded Touch ist ein kleiner, privater Ort in München, an dem du zur Ruhe kommen, abschalten und deinem Körper ungeteilte Aufmerksamkeit schenken kannst.',
      ],
      training: 'Ausbildung',
      caption: 'Thai-Massage-Ausbildung - Chiang Mai, Thailand',
      certAlt: 'Zertifikat Thai-Massage-Ausbildung',
      portraitAlt: 'Portrait - Grounded Touch',
      languages: 'Sessions auf English, Deutsch und Russisch.',
    },
    legs: {
      label: 'Der Fokus',
      titleA: 'Beine und Füße.',
      titleB: 'Die Teile, die dich tragen.',
      p1: 'Deine Füße berühren tausendmal am Tag den Boden. Deine Waden und Hüften halten dich aufrecht - durch Meetings, Touren, Wege und den Heimweg am Abend.',
      p2: 'Grounded Touch beginnt genau dort - bei den Teilen, die dich tragen - und arbeitet sich behutsam nach oben, so wie es dein Körper zulässt. Zeit, die an Beine, Füße, Hüften und das ganze stille System zurückgegeben wird, das dich in Bewegung hält.',
      forWhomLabel: 'Für wen',
      forWhom: [
        'Menschen, die viel in der Stadt unterwegs sind',
        'Radfahrer und Pendler',
        'Kletterer und Boulderer',
        'Tänzer und Bewegungsmenschen',
        'Berufe im Stehen',
        'Lange Tage am Schreibtisch',
      ],
      caption: 'Thai-Massage-Ausbildung - Chiang Mai, Thailand',
      alt: 'Studiodetail - Beine ruhen unter Leinen',
    },
    sessions: {
      label: 'Preise',
      title: 'Wähle deine Zeit.',
      lede: 'Jede Session ist ruhig, aufmerksam und auf das abgestimmt, was dein Körper braucht. Mobile Massage in München - ich komme zu dir nach Hause oder an deinen Wunschort.',
      minLabel: 'Min',
      bookLabel: 'Buchen',
      rows: [
        { duration: '60', price: '65', title: 'Eine kurze Pause', text: 'Genug Zeit, um von Kopf bis Fuß anzukommen. Ideal für den ersten Besuch.' },
        { duration: '90', price: '95', title: 'Ein längeres Bleiben', text: 'Mehr Raum, damit dein Körper loslassen kann. Die Arbeit geht tiefer, ohne zu drängen.' },
      ],
      bookingLabel: 'Buchung',
      bookingTitle: 'Finde eine passende Zeit.',
      bookingLede: 'Du bekommst eine kurze Bestätigung mit allen Details zu deinem Besuch.',
      whatsapp: 'WhatsApp',
    },
    faq: {
      label: 'Fragen',
      title: 'Vor deinem ersten Besuch.',
      items: [
        { q: 'Wo findet die Session statt?', a: 'Bei mir:\nEin privater Raum in München-Schwabing, etwa 8 Minuten zu Fuß vom U-Bahnhof Münchner Freiheit. Die genaue Adresse bekommst du, sobald deine Buchung bestätigt ist.\n\nBei dir:\nInnerhalb Münchens möglich. Bitte gib deine Adresse bei der Buchung an.' },
        { q: 'Was soll ich anziehen?', a: 'Du kannst lockere, bequeme Kleidung oder einfach Unterwäsche tragen - je nachdem, womit du dich wohler fühlst.' },
        { q: 'Wie fühlt es sich an?', a: 'Ruhig, warm und still. Der Druck passt sich an das an, was du wirklich spürst - nicht an ein festes Programm. Wenn sich etwas nicht stimmig anfühlt, darfst du das jederzeit sagen.' },
        { q: 'Bezahlung', a: 'Bar, per Überweisung oder PayPal nach der Session. Eine einfache Quittung stelle ich dir auf Wunsch aus.' },
        { q: 'Absage', a: 'Wenn du absagen oder verschieben möchtest, gib mir bitte so früh wie möglich Bescheid. Deine Zeit ist ausschließlich für dich reserviert - eine frühzeitige Nachricht hilft, sie jemand anderem anzubieten.' },
        { q: 'Rahmen', a: 'Dies ist nicht-sexuelle Körperarbeit. Jeder Mensch ist willkommen - unabhängig von Geschlecht, Körper oder Hintergrund. Einverständnis wird vor und während der Session immer wieder abgefragt, und du kannst jederzeit pausieren oder aufhören.' },
        { q: 'Professionelle Grenzen?', a: 'Die Sessions sind rein professionell und auf Entspannung, Regeneration und Wohlbefinden ausgerichtet - nicht mehr.' },
      ],
    },
    footer: {
      tagline: 'Ruhige, achtsame Körperarbeit.',
      taglineCity: 'München.',
      site: 'Seite',
      legal: 'Rechtliches',
      disclaimer: 'Dies ist keine medizinische Behandlung',
      instagramLabel: 'Grounded Touch auf Instagram ansehen',
      whatsappLabel: 'Grounded Touch über WhatsApp kontaktieren',
    },
    seo: {
      title: 'Thai-Massage & Aromaölmassage München | Grounded Touch',
      description: 'Traditionelle Thai-Massage und Aromaölmassage bei Roman in München-Schwabing. Individuelle Sessions in ruhiger Atmosphäre. Massage auswählen und online buchen.',
    },
    short: {
      heroLede: 'Traditionelle Thai-Massage und Aromaölmassage in München-Schwabing. Ruhige, achtsame Sessions in einem privaten Raum, individuell auf dich abgestimmt.',
      mobileMode: {
        bannerTitle: 'Mobile Massagen in München',
        bannerText: 'Online-Buchungen sind vorübergehend pausiert. Aktuell komme ich für Massagen ab 90 Minuten zu dir nach Hause.',
        bannerCta: 'Termin per WhatsApp anfragen →',
        ctaLabel: 'Termin anfragen',
        ctaNote: 'Aktuell nur Hausbesuche.',
        heroLede: 'Traditionelle Thai-Massage und Aromaölmassage in München. Ruhige, achtsame Sessions bei dir zu Hause, individuell auf dich abgestimmt.',
        requestLabel: 'Per WhatsApp anfragen',
        generalMessage: 'Hallo Roman, ich möchte eine mobile Massage in München anfragen.',
        serviceMessage: (service: string, minutes: number) =>
          `Hallo Roman, ich möchte eine mobile Massage in München anfragen: ${service}, ${minutes} Minuten.`,
        faq: {
          faq_where_does_it_happen: {
            a: 'Die Termine finden aktuell bei dir zu Hause in München statt und werden über WhatsApp vereinbart.',
          },
          faq_mobile_massage: {
            a: 'Ja. Mobile Massagen innerhalb Münchens sind aktuell für Massagen ab 90 Minuten möglich. Bitte kontaktiere mich über WhatsApp, damit wir deinen Standort, die Anfahrtszeit und die Verfügbarkeit besprechen können.',
          },
        },
      },
      approach: {
        title: 'Drei Prinzipien tragen jede Session.',
        principles: [
          { word: 'Ruhig', text: 'Das Tempo folgt deinem Körper. Nichts wird beschleunigt. Zeit wird dort gegeben, wo sie gebraucht wird.' },
          { word: 'Achtsam', text: 'Ich höre zuerst zu, bevor ich Druck aufbaue. Meine Arbeit reagiert auf das, was dein Körper mitteilt.' },
          { word: 'Wandelbar', text: 'Keine zwei Sessions sind gleich. Die Arbeit passt sich an, wo du Spannung hältst und was du gerade brauchst.' },
        ],
      },
      about: {
        title: 'Über mich.',
        summary: 'Die Person hinter Grounded Touch.',
        paragraphs: [
          'Mein Name ist Roman.',
          'Zur Körperarbeit bin ich über Bewegung gekommen - über Tanzen, Klettern und die Neugier, wie sich der Körper anpasst, Spannung hält und wieder ins Gleichgewicht findet.',
          'Mein Ansatz ist ruhig und achtsam: Jede Session wird von dem Menschen geprägt, der vor mir liegt - nicht von einem festen Ablauf.',
        ],
        bullets: [
          'Männlicher Masseur mit zertifizierter Thai-Massage-Ausbildung in Chiang Mai, Thailand',
          'Ruhige, achtsame, individuelle Sessions',
          'Fokus auf Erholung statt festen Abläufen',
          'Arbeit mit Atem, Bewegung und Gewebeantwort',
        ],
        training: 'Ausbildung',
        caption: 'Thai-Massage-Ausbildung - Chiang Mai, Thailand',
        certAlt: 'Zertifikat Thai-Massage-Ausbildung',
        portraitAlt: 'Portrait - Grounded Touch',
        openCert: 'Zertifikat öffnen',
        close: 'Schließen',
        instagram: 'Grounded Touch auf Instagram ansehen →',
      },
      legs: {
        title: 'Beine und Füße - die Teile, die dich tragen.',
        paragraph: 'Grounded Touch beginnt bei den Teilen, die dich tragen - Füße, Waden, Hüften - und arbeitet sich behutsam nach oben, so wie es dein Körper zulässt.',
        forWhomLabel: 'Für wen',
        forWhom: [
          'Menschen, die viel am Schreibtisch sitzen',
          'Kletterer, Radfahrer und aktive Lebensstile',
          'Menschen mit alltäglichem Stress und Anspannung',
        ],
        alt: 'Studiodetail - Beine ruhen unter Leinen',
        // Homepage-Foto (LegsShort mit oilPhoto).
        oilPhotoAlt: 'Roman bei einer Ölmassage am Bein eines Kunden auf einer Massageliege.',
      },
      sessions: {
        title: 'Wähle deine Massage.',
        durationLabel: 'Dauer',
        durationNote: { 60: 'Fokus auf ausgewählte Körperbereiche.', 90: 'Zeit für eine Ganzkörpermassage.', 120: 'Extra Zeit für eine ausgiebige Ganzkörpermassage.' },
        minLabel: 'Min',
        bookLabel: { 60: '60 Min. buchen', 90: '90 Min. buchen', 120: '120 Min. buchen' },
        cards: {
          thai: {
            title: 'Traditionelle Thai-Massage',
            format: 'Ohne Öl · Auf der Matte',
            description:
              'Ruhige, entspannende Körperarbeit mit tieferem Druck und unterstützten Dehnungen, individuell auf dich abgestimmt.',
          },
          aromaOil: {
            title: 'Aromaölmassage',
            format: 'Mit Öl · Auf der Massageliege',
            description:
              'Eine Ölmassage mit fließenden Bewegungen, die dir hilft, zu entspannen und abzuschalten.',
          },
        },
        whatsappLabel: 'Über WhatsApp buchen',
      },
      reviews: {
        title: 'Was Kund:innen sagen.',
        starsLabel: '5 von 5 Sternen',
        ratingSuffix: 'auf',
        googleReviewLabel: 'Google-Rezension',
        collapsed: 'Ganze Rezension lesen →',
        expanded: 'Bei Google Maps ansehen →',
        readAriaPrefix: 'Rezension von ',
        readAriaSuffix: ' lesen',
        seeAllAriaLabel: 'Alle Grounded-Touch-Rezensionen bei Google ansehen',
      },
      faq: {
        label: 'Fragen',
        items: [
          {
            q: 'Was ist der Unterschied zwischen Thai-Massage und Aromaölmassage?',
            a: 'Die traditionelle Thai-Massage findet ohne Öl auf einer Matte statt und verbindet Druck mit unterstützten Dehnungen. Die Aromaölmassage erfolgt auf einer Massageliege mit fließenden Bewegungen und Öl. Beide Massagen sind ruhig und achtsam; den Druck passe ich individuell an dich an.',
          },
          {
            q: 'Wo findet die Session statt?',
            a: 'Ein privater Raum in München-Schwabing, etwa 8 Gehminuten von der U-Bahn-Station Münchner Freiheit entfernt.\n\nUngefähren Standort in Google Maps ansehen.\n\nDie genaue Adresse erhältst du mit deiner Buchungsbestätigung.',
            link: {
              text: 'Ungefähren Standort in Google Maps ansehen.',
              href: 'https://www.google.com/maps/place/48%C2%B009\'59.5%22N+11%C2%B035\'07.3%22E/@48.1666021,11.585234,19z/data=!4m4!3m3!8m2!3d48.1665278!4d11.5853611?entry=ttu&g_ep=EgoyMDI2MDcyOS4wIKXMDSoASAFQAw%3D%3D',
              track: 'faq_location_map',
              rel: 'noopener noreferrer',
            },
          },
          {
            q: 'Was soll ich anziehen?',
            a: 'Du kannst lockere, bequeme Kleidung oder einfach Unterwäsche tragen - je nachdem, womit du dich wohler fühlst.',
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
            link: {
              text: 'über WhatsApp',
              href: 'https://wa.me/4915233935530?text=Hi%20Roman%2C%20I%20would%20like%20to%20book%20a%20massage.',
              track: 'whatsapp_contact',
            },
          },
          {
            q: 'Professionelle Grenzen?',
            a: 'Die Sessions sind rein professionell und auf Entspannung, Regeneration und Wohlbefinden ausgerichtet - nicht mehr.',
          },
          {
            q: 'Gibt es Gutscheine?',
            a: 'Ja - für 60- oder 90-minütige Sessions. Ein schönes Geschenk für einen Freund, Partner oder einen lieben Menschen.\n\nGutschein kaufen →',
            link: {
              text: 'Gutschein kaufen →',
              href: 'https://wa.me/4915233935530?text=Hi%20Roman%2C%20ich%20w%C3%BCrde%20gerne%20einen%20Grounded%20Touch%20Gutschein%20kaufen.',
              track: 'gift_voucher_whatsapp',
            },
          },
        ],
      },
    },
  },
} as const;

export function t(lang: Lang) {
  return strings[lang];
}
