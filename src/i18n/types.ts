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
    language: string;
  };
  hero: {
    eyebrow: string;
    h1Before: string;
    h1Em: string;
    h1After: string;
    leadBefore: string;
    leadEm: string;
    leadAfter: string;
    ctaWork: string;
    ctaPhilosophy: string;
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
  };
  diagram: {
    aria: string;
    hint: string;
    clarity: string;
    labels: [string, string, string];
    verdicts: { max: number; k: string; t: string }[];
  };
  quote: { before: string; em: string; after: string; role: string };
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
    badge: string;
    hardSeg: string;
    deepSeg: string;
    invert: string;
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
    eyebrow: string;
    h2Before: string;
    h2Em: string;
    h2After: string;
    lead: string;
    aiPrefix: string;
    rows: { ai: string; you: string; v: string; s: string }[];
  };
  work: {
    eyebrow: string;
    h2: string;
    lead: string;
    items: { t: string; b: string }[];
    cta: string;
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
    checkTag: string;
    checkHBefore: string;
    checkEm: string;
    checkHAfter: string;
    check: string;
    cta: string;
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
  notFound: { eyebrow: string; h1: string; body: string; cta: string };
}
