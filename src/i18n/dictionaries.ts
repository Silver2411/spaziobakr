export type Locale = "it" | "en";

export const locales: Locale[] = ["it", "en"];
export const defaultLocale: Locale = "en";

type Dict = {
  nav: {
    spaces: string;
    services: string;
    info: string;
    book: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAlt: string;
    sub: string;
    location: string;
    scroll: string;
  };
  manifesto: {
    eyebrow: string;
    line1: string;
    line2: string;
    line3: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    captions: { title: string; body: string }[];
  };
  useCases: {
    eyebrow: string;
    title: string;
    items: { num: string; label: string; body: string }[];
  };
  specs: {
    eyebrow: string;
    title: string;
    rows: { label: string; value: string }[];
    note: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  cta: {
    eyebrow: string;
    title: string;
    button: string;
    sub: string;
  };
  footer: {
    address: string[];
    contact: string[];
    socials: { label: string; href: string }[];
    legal: string;
  };
  booking: {
    title: string;
    sub: string;
    back: string;
    writeUs: string;
    callUs: string;
    tagline: string;
    form: {
      name: string;
      email: string;
      phone: string;
      company: string;
      type: string;
      typeOptions: { value: string; label: string }[];
      date: string;
      timeStart: string;
      timeEnd: string;
      crew: string;
      equipment: string;
      notes: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      errorTitle: string;
      errorBody: string;
      requiredHint: string;
    };
  };
  info: {
    title: string;
    sub: string;
    back: string;
    sections: { title: string; body: string[] }[];
  };
  marquee: string[];
};

export const dictionaries: Record<Locale, Dict> = {
  it: {
    nav: {
      spaces: "Spazio",
      services: "Usi",
      info: "Info",
      book: "Contatti",
    },
    hero: {
      eyebrow: "Spazio BAKR · Studio · Loft",
      title: "",
      titleAlt: "",
      sub: "",
      location: "Somewhere in Milan",
      scroll: "Scorri",
    },
    manifesto: {
      eyebrow: "S.01 — Manifesto",
      line1: "Uno spazio raffinato",
      line2: "per chi crea con visione,",
      line3: "convinzione, audacia.",
    },
    gallery: {
      eyebrow: "S.02 — Spazio",
      title: "Essenziale, bilanciato, pensato.",
      captions: [
        {
          title: "Spazio",
          body: "528 m² di design industriale. Architettura in cemento grezzo. Open space e soffitti alti.",
        },
        {
          title: "Atmosfera",
          body: "Un senso di calore dentro una struttura contemporanea, dove ogni elemento è pensato per evocare equilibrio, eleganza e armonia.",
        },
        {
          title: "Elementi",
          body: "Luce calda, interni artigianali, una selezione curata di pezzi d'arte e design.",
        },
      ],
    },
    useCases: {
      eyebrow: "S.03 — Spazio multifunzionale",
      title: "Uno spazio multifunzionale.",
      items: [
        { num: "01", label: "Shooting", body: "" },
        { num: "02", label: "Contenuti", body: "" },
        { num: "03", label: "Video & Film", body: "" },
        { num: "04", label: "Podcast", body: "" },
        { num: "05", label: "Eventi Privati", body: "" },
      ],
    },
    specs: {
      eyebrow: "S.04 — Materia",
      title: "Cemento. Acciaio. Vetro.",
      rows: [
        { label: "Cemento", value: "Pareti grezze, pavimento lucido. Texture viva." },
        { label: "Acciaio", value: "Strutture nere, dettagli industriali, riflessi opachi." },
        { label: "Vetro", value: "Vetrate a tutta altezza. Luce che entra e disegna." },
      ],
      note: "Lo spazio è la sua materia.",
    },
    faq: {
      eyebrow: "S.04 — Domande",
      title: "Risposte rapide.",
      items: [
        {
          q: "Come si prenota lo spazio?",
          a: "Scrivici a info@spaziobakrmilano.com o mandaci un WhatsApp a uno dei contatti dedicati. Rispondiamo entro 24 ore con disponibilità e preventivo.",
        },
        {
          q: "Quali sono i tempi di risposta?",
          a: "Email e WhatsApp vengono gestiti entro 24 ore nei giorni lavorativi. Per richieste urgenti consigliamo il contatto diretto via WhatsApp.",
        },
      ],
    },
    cta: {
      eyebrow: "S.06 — Disponibilità",
      title: "Tieni il tuo set.",
      button: "Richiedi una data",
      sub: "Risposta entro 24 ore.",
    },
    footer: {
      address: ["Spazio BAKR", "Somewhere in Milan"],
      contact: [
        "info@spaziobakrmilano.com",
        "Camilla · +39 345 663 8150",
        "Flavio · +39 331 833 9903",
        "Riccardo · +39 329 879 1269",
      ],
      socials: [
        { label: "Instagram", href: "https://www.instagram.com/spazio.bakr?igsh=MWNpeHdkNzM2dm9xNg==" },
      ],
      legal: "© 2026 Spazio BAKR. Tutti i diritti riservati.",
    },
    booking: {
      title: "Contatti",
      sub: "Scrivici via email o chiama uno dei nostri contatti. Rispondiamo entro 24 ore con disponibilità e preventivo.",
      back: "Torna alla home",
      writeUs: "Scrivici",
      callUs: "Scrivici su WhatsApp",
      tagline: "Let's build future together.",
      form: {
        name: "Nome e cognome",
        email: "Email",
        phone: "Telefono",
        company: "Brand · Studio · Agenzia",
        type: "Tipo di utilizzo",
        typeOptions: [
          { value: "editorial", label: "Editoriale / moda" },
          { value: "brand", label: "Brand content" },
          { value: "video", label: "Video / film" },
          { value: "podcast", label: "Podcast / interviste" },
          { value: "event", label: "Evento privato" },
          { value: "workshop", label: "Workshop / talk" },
          { value: "other", label: "Altro" },
        ],
        date: "Data desiderata",
        timeStart: "Inizio",
        timeEnd: "Fine",
        crew: "Persone in shooting",
        equipment: "Attrezzatura aggiuntiva richiesta",
        notes: "Note · brief · link riferimenti",
        submit: "Invia richiesta",
        submitting: "Invio in corso…",
        successTitle: "Richiesta inviata.",
        successBody: "Ti rispondiamo entro 24 ore con disponibilità e preventivo.",
        errorTitle: "Qualcosa è andato storto.",
        errorBody: "Riprova tra qualche istante o scrivi a info@spaziobakrmilano.com.",
        requiredHint: "I campi con * sono obbligatori.",
      },
    },
    info: {
      title: "Informazioni",
      sub: "Quello che c'è da sapere.",
      back: "Torna alla home",
      sections: [
        {
          title: "Lo spazio",
          body: [
            "528 m² di design industriale a Milano. Architettura in cemento grezzo, open space, soffitti alti.",
            "Luce calda, interni artigianali, una selezione curata di pezzi d'arte e design.",
          ],
        },
        {
          title: "Cosa puoi fare qui",
          body: [
            "Shooting · Content · Video & Film · Podcast · Eventi privati.",
          ],
        },
        {
          title: "Come prenotare",
          body: [
            "Scrivici a info@spaziobakrmilano.com o su WhatsApp ai contatti dedicati.",
            "Disponibilità, tariffe e logistica vengono condivise di volta in volta sul brief.",
          ],
        },
      ],
    },
    marquee: [
      "Spazio BAKR",
      "Loft 240 m²",
      "Cemento · Acciaio · Vetro",
      "Milano",
      "Studio · Set · Stage",
    ],
  },
  en: {
    nav: {
      spaces: "Space",
      services: "Uses",
      info: "Info",
      book: "Contacts",
    },
    hero: {
      eyebrow: "Spazio BAKR · Studio · Loft",
      title: "",
      titleAlt: "",
      sub: "",
      location: "Somewhere in Milan",
      scroll: "Scroll",
    },
    manifesto: {
      eyebrow: "S.01 — Manifesto",
      line1: "A refined space",
      line2: "designed for those who create",
      line3: "with vision, conviction, audacity.",
    },
    gallery: {
      eyebrow: "S.02 — Space",
      title: "Essential, balanced, thought.",
      captions: [
        {
          title: "Space",
          body: "528 m² of industrial design. Raw concrete architecture. Open space structure and elevated ceilings.",
        },
        {
          title: "Atmosphere",
          body: "A sense of warmth within a contemporary structure, where each element is designed to evoke balance, elegance, and harmony.",
        },
        {
          title: "Elements",
          body: "Warm lighting, handcrafted interiors, and a curated selection of art and design pieces.",
        },
      ],
    },
    useCases: {
      eyebrow: "S.03 — Multifunctional space",
      title: "A multifunctional space.",
      items: [
        { num: "01", label: "Shooting", body: "" },
        { num: "02", label: "Content", body: "" },
        { num: "03", label: "Video & Film", body: "" },
        { num: "04", label: "Podcast", body: "" },
        { num: "05", label: "Private Events", body: "" },
      ],
    },
    specs: {
      eyebrow: "S.04 — Matter",
      title: "Concrete. Steel. Glass.",
      rows: [
        { label: "Concrete", value: "Raw walls, polished floor. Living texture." },
        { label: "Steel", value: "Black frames, industrial details, matte sheen." },
        { label: "Glass", value: "Floor-to-ceiling windows. Light enters and draws." },
      ],
      note: "The space is its matter.",
    },
    faq: {
      eyebrow: "S.04 — Questions",
      title: "Quick answers.",
      items: [
        {
          q: "How do I book the space?",
          a: "Email info@spaziobakrmilano.com or send a WhatsApp to one of the dedicated contacts. We reply within 24 hours with availability and a quote.",
        },
        {
          q: "How fast do you reply?",
          a: "Email and WhatsApp are handled within 24 hours on business days. For urgent requests we recommend reaching out on WhatsApp.",
        },
      ],
    },
    cta: {
      eyebrow: "S.06 — Availability",
      title: "Hold your set.",
      button: "Request a date",
      sub: "Reply within 24 hours.",
    },
    footer: {
      address: ["Spazio BAKR", "Somewhere in Milan"],
      contact: [
        "info@spaziobakrmilano.com",
        "Camilla · +39 345 663 8150",
        "Flavio · +39 331 833 9903",
        "Riccardo · +39 329 879 1269",
      ],
      socials: [
        { label: "Instagram", href: "https://www.instagram.com/spazio.bakr?igsh=MWNpeHdkNzM2dm9xNg==" },
      ],
      legal: "© 2026 Spazio BAKR. All rights reserved.",
    },
    booking: {
      title: "Contacts",
      sub: "Write us an email or call one of our contacts. We reply within 24 hours with availability and a quote.",
      back: "Back to home",
      writeUs: "Write us",
      callUs: "Send us a WhatsApp",
      tagline: "Let's build future together.",
      form: {
        name: "Name & surname",
        email: "Email",
        phone: "Phone",
        company: "Brand · Studio · Agency",
        type: "Type of use",
        typeOptions: [
          { value: "editorial", label: "Editorial / fashion" },
          { value: "brand", label: "Brand content" },
          { value: "video", label: "Video / film" },
          { value: "podcast", label: "Podcast / interview" },
          { value: "event", label: "Private event" },
          { value: "workshop", label: "Workshop / talk" },
          { value: "other", label: "Other" },
        ],
        date: "Preferred date",
        timeStart: "Start",
        timeEnd: "End",
        crew: "People on set",
        equipment: "Extra equipment requested",
        notes: "Notes · brief · references",
        submit: "Send request",
        submitting: "Sending…",
        successTitle: "Request sent.",
        successBody: "We'll reply within 24 hours with availability and a quote.",
        errorTitle: "Something went wrong.",
        errorBody: "Please try again or write to info@spaziobakrmilano.com.",
        requiredHint: "Fields marked with * are required.",
      },
    },
    info: {
      title: "Information",
      sub: "What there is to know.",
      back: "Back to home",
      sections: [
        {
          title: "The space",
          body: [
            "528 m² of industrial design in Milan. Raw concrete architecture, open space structure, elevated ceilings.",
            "Warm lighting, handcrafted interiors, a curated selection of art and design pieces.",
          ],
        },
        {
          title: "What you can do here",
          body: [
            "Shooting · Content · Video & Film · Podcast · Private events.",
          ],
        },
        {
          title: "How to book",
          body: [
            "Email info@spaziobakrmilano.com or WhatsApp one of the dedicated contacts.",
            "Availability, rates and logistics are agreed case by case on the brief.",
          ],
        },
      ],
    },
    marquee: [
      "Spazio BAKR",
      "Loft 240 m²",
      "Concrete · Steel · Glass",
      "Milan",
      "Studio · Set · Stage",
    ],
  },
};
