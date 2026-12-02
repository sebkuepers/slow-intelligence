export type Locale = 'en' | 'de';

export interface FaqItem {
  q: string;
  a: string;
}

export interface Copy {
  locale: Locale;
  ogLocale: 'en_GB' | 'de_DE';
  documentTitle: string;
  description: string;
  ogImageAlt: string;
  jobTitle: string;
  countryName: string;
  nav: {
    philosophy: string;
    work: string;
    arvemo: string;
    firm: string;
    faq: string;
    imprint: string;
    privacy: string;
    blog: string;
    follow: string;
    language: string;
    product: string;
    menu: string;
    main: string;
  };
  hero: {
    eyebrow: string;
    h1Before: string;
    h1Em: string;
    h1After: string;
    leadBefore: string;
    leadEm: string;
    leadAfter: string;
    ctaProduct: string;
    bylineRole: string;
    scroll: string;
  };
  drift: {
    eyebrow: string;
    h2Before: string;
    h2Em: string;
    lead: string;
    rows: { give: string; lose: string }[];
  };
  premise: {
    eyebrow: string;
    h2Before: string;
    h2For: string;
    h2Mid: string;
    h2With: string;
    lead: string;
    driftTag: string;
    driftH: string;
    driftEm: string;
    driftAfter: string;
    driftGloss: string;
    siTag: string;
    siH: string;
    siEm: string;
    siAfter: string;
    siGloss: string;
    fig: string;
    figH: string;
    figBody: string;
    /** Link to the blog under the diagram text. */
    blogText: string;
    blogLink: string;
  };
  diagram: {
    aria: string;
    hint: string;
    clarity: string;
    labels: [string, string, string];
    verdicts: { max: number; k: string; t: string }[];
  };
  quote: { before: string; em: string; after: string; gloss: string; role: string };
  laws: {
    eyebrow: string;
    h2: string;
    lead: string;
    items: { n: string; t: string; rule: string[]; gloss: string }[];
  };
  inversion: {
    eyebrow: string;
    h2: string;
    before: string;
    hardWord: string;
    mid: string;
    deepWord: string;
    after: string;
    todayTitle: string;
    todaySub: string;
    siTitle: string;
    siSub: string;
    hardSeg: string;
    deepSeg: string;
    invert: string;
    note: string;
    legend: { label: string; desc: string }[];
    stats: { num: string; unit: string; label: string }[];
  };
  flywheel: {
    eyebrow: string;
    h2: string;
    lead: string;
    center1: string;
    center2: string;
    steps: { n: string; t: string; b: string }[];
  };
  human: {
    /** The large word that opens the section. */
    figure: string;
    eyebrow: string;
    h2Before: string;
    h2Em: string;
    h2After: string;
    lead: string;
    aiPrefix: string;
    rows: { ai: string; you: string; v: string; s: string }[];
  };
  work: {
    /** The large word that opens the section. */
    figure: string;
    eyebrow: string;
    h2Before: string;
    h2Em: string;
    h2After: string;
    lead: string;
    senses: { t: string; b: string }[];
    principlesEyebrow: string;
    principles: { t: string; b: string }[];
    devices: string;
  };
  arvemo: {
    eyebrow: string;
    h2Before: string;
    h2Em: string;
    h2After: string;
    lead: string;
    agentsTag: string;
    agentsH: string;
    agents: string;
    agentsOwn: string;
    checkTag: string;
    checkHBefore: string;
    checkEm: string;
    checkHAfter: string;
    check: string;
    cta: string;
    shotAlt: string;
    shotCaption: string;
  };
  faq: { eyebrow: string; h2: string; items: FaqItem[] };
  firm: { eyebrow: string; h2: string; lead: string };
  imprint: {
    eyebrow: string;
    h1: string;
    intro: string;
    statute: string;
    statuteNote: string;
    other: string;
    provider: string;
    director: string;
    contact: string;
    email: string;
    phone: string;
    responsibleTitle: string;
    responsible: string;
    disputeTitle: string;
    dispute: string;
    linksTitle: string;
    links: string;
    back: string;
  };
  follow: {
    eyebrow: string;
    h2: string;
    lead: string;
    items: { tag: string; t: string; b: string }[];
    formLabel: string;
    placeholder: string;
    submit: string;
    consentBefore: string;
    consentLink: string;
    consentAfter: string;
    done: string;
    errInvalid: string;
    errGeneric: string;
  };
  blog: {
    eyebrow: string;
    h1: string;
    lead: string;
    back: string;
    published: string;
    /** Arvemo under every article: a tag line and a few lines of text. */
    endTag: string;
    endText: string;
  };
  privacy: {
    eyebrow: string;
    h1: string;
    intro: string;
    other: string;
    updated: string;
    back: string;
    sections: { h: string; p: string[]; followOnly?: boolean }[];
  };
  notFound: { eyebrow: string; h1: string; body: string; cta: string };
}
