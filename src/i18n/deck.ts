/**
 * The slide deck: ten slides that introduce the firm, to present or to read alone.
 * Figures on the research slide are the ones cited in the blog articles.
 */
import type { Locale } from './types';

export interface DeckCopy {
  title: string;
  description: string;
  button: string;
  ui: { back: string; prev: string; next: string; full: string; hint: string; other: string };
  cover: { eyebrow: string; before: string; em: string; after: string; lead: string };
  drift: { tag: string; h: string; p: string; signs: string[] };
  research: { tag: string; h: string; items: { from: string; to: string; label: string; source: string }[]; note: string };
  stance: { tag: string; before: string; em: string; after: string; role: string; p: string };
  value: { tag: string; h: string; less: string; lessLine: string; more: string; moreLine: string; vs: string };
  rules: { tag: string; h: string; items: { rule: string; org: string }[] };
  offer: { tag: string; h: string; items: { t: string; b: string }[] };
  arvemo: { tag: string; before: string; em: string; after: string; p: string; agents: string; alt: string };
  route: { tag: string; h: string; steps: string[]; note: string };
  contact: { tag: string; h: string; p: string; site: string };
}

const de: DeckCopy = {
  title: 'Slide-Deck',
  description: 'Slow Intelligence in zehn Folien: was Drift ist, was die Forschung zeigt und wie wir Unternehmen helfen, mit KI stärker zu werden.',
  button: 'Slide-Deck ansehen',
  ui: { back: 'Zur Website', prev: 'Zurück', next: 'Weiter', full: 'Vollbild', hint: 'Pfeiltasten oder scrollen', other: 'EN' },
  cover: {
    eyebrow: 'AI Studio · Berlin',
    before: 'Mit KI ',
    em: 'stärker',
    after: ' werden, ohne Souveränität aufzugeben.',
    lead: 'Wer wir sind, was wir beobachten und wie wir Unternehmen helfen.',
  },
  drift: {
    tag: 'Das Problem',
    h: 'Drift: der schleichende Verlust von Können.',
    p: 'Er entsteht, wenn man das Denken Stück für Stück an KI abgibt. Im Unternehmen fällt er später auf.',
    signs: ['Freigaben, die niemand mehr wirklich liest', 'Wissen, das nur noch im Werkzeug steckt', 'Teams, die schneller liefern und weniger verstehen'],
  },
  research: {
    tag: 'Was die Forschung zeigt',
    h: 'Das ist belegt, nicht gefühlt.',
    items: [
      { from: '28,4 %', to: '22,4 %', label: 'Trefferquote von Ärzten bei Darmspiegelungen ohne KI, nachdem sie regelmäßig mit KI gearbeitet hatten', source: 'Budzyń et al., Lancet Gastroenterology & Hepatology 2025' },
      { from: '79,7 %', to: '19,8 %', label: 'Richtige Befunde unerfahrener Radiologen, wenn der KI-Vorschlag stimmte und wenn er falsch war', source: 'Dratsch et al., Radiology 2023' },
      { from: '', to: '40 %', label: 'der befragten Büroangestellten erhielten im Monat davor KI-Inhalte ohne Substanz (Selbstauskunft)', source: 'BetterUp und Stanford Social Media Lab 2025' },
    ],
    note: 'Quellen und Einordnung stehen im Blog auf slow-intelligence.com.',
  },
  stance: {
    tag: 'Die Haltung',
    before: 'Je langsamer ich selbst wurde, desto ',
    em: 'schneller',
    after: ' kam ich mit meinen Agenten voran.',
    role: 'Gründer von Slow Intelligence',
    p: '„Slow“ meint dasselbe wie bei Slow Food: Sorgfalt und Qualität, nicht Trödeln. Wir sind nicht gegen KI. Wir bauen selbst mit Agenten.',
  },
  value: {
    tag: 'Mehr Wert',
    h: 'Einsparen kann jeder. Den Unterschied macht, was ihr mit der Zeit anfangt.',
    less: 'Einsparen',
    lessLine: 'Rechnet sich einmal. Dieselben Werkzeuge hat jeder Wettbewerber.',
    more: 'Investieren',
    moreLine: 'Die gewonnene Zeit in bessere Arbeit stecken: gründlichere Entscheidungen, mehr Zeit beim Kunden, Können, das sich nicht kopieren lässt.',
    vs: 'vs.',
  },
  rules: {
    tag: 'Drei Regeln für Unternehmen',
    h: 'Woran wir uns halten.',
    items: [
      { rule: 'Legt fest, welche Fähigkeiten im Haus bleiben.', org: 'Dort arbeiten Menschen weiter selbst, auch wenn KI es schneller könnte.' },
      { rule: 'Erst das eigene Urteil, dann die Maschine.', org: 'So vergleichen Teams zwei Einschätzungen, statt eine zu übernehmen.' },
      { rule: 'Keine Freigabe ohne Verständnis.', org: 'Klar ist, wer freigibt und wer dafür geradesteht.' },
    ],
  },
  offer: {
    tag: 'Wie wir helfen',
    h: 'Ein Vortrag, eine Beratung, ein Werkzeug.',
    items: [
      { t: 'Vortrag', b: 'Ein Impuls für Vorstand, Führungskreis oder Konferenz: was Drift ist, was die Forschung zeigt, was zu tun ist.' },
      { t: 'Beratung', b: 'Wir klären mit euch, wie ihr KI einsetzt: was ihr bewahrt, was ihr abgebt und wer freigibt.' },
      { t: 'Arvemo für Teams', b: 'Das Werkzeug dazu: ein gemeinsamer Kontext, geprüfte Ergebnisse, Freigaben bei der zuständigen Person.' },
    ],
  },
  arvemo: {
    tag: 'Das Produkt',
    before: 'Eure Agenten arbeiten. Arvemo ',
    em: 'prüft',
    after: '. Ihr entscheidet.',
    p: 'Alle Agenten im Team lesen dieselben Ziele, Entscheidungen und Risiken. Was ein Agent vorschlägt, wird daran geprüft und landet bei der Person, die zuständig ist.',
    agents: 'Mit den Agenten, die ihr schon nutzt',
    alt: 'Arvemo auf iPad und iPhone',
  },
  route: {
    tag: 'Der Ablauf',
    h: 'So kann eine Zusammenarbeit aussehen.',
    steps: ['Vorgespräch', 'Impulsvortrag', 'Leitlinien', 'Schulung', 'Freigaben', 'Arvemo'],
    note: 'Ein typischer Ablauf. Was davon zu euch passt, klären wir im Vorgespräch.',
  },
  contact: {
    tag: 'Vorgespräch',
    h: 'Lass uns sprechen.',
    p: 'Am Anfang steht ein Vorgespräch: Wo steht ihr, was beschäftigt euch, und wie können wir helfen?',
    site: 'slow-intelligence.com',
  },
};

const en: DeckCopy = {
  title: 'Slide deck',
  description: 'Slow Intelligence in ten slides: what drift is, what research shows, and how we help companies get stronger with AI.',
  button: 'View the slide deck',
  ui: { back: 'To the website', prev: 'Back', next: 'Next', full: 'Full screen', hint: 'Arrow keys or scroll', other: 'DE' },
  cover: {
    eyebrow: 'AI Studio · Berlin',
    before: 'Get ',
    em: 'stronger',
    after: ' with AI, without giving up sovereignty.',
    lead: 'Who we are, what we observe, and how we help companies.',
  },
  drift: {
    tag: 'The problem',
    h: 'Drift: the gradual loss of skill.',
    p: 'It happens when thinking is handed to AI piece by piece. In a company it shows later.',
    signs: ['Approvals nobody really reads any more', 'Knowledge that only lives in the tool', 'Teams that deliver faster and understand less'],
  },
  research: {
    tag: 'What research shows',
    h: 'This is documented, not a feeling.',
    items: [
      { from: '28.4%', to: '22.4%', label: 'Detection rate of doctors in colonoscopies without AI, after working with AI regularly', source: 'Budzyń et al., Lancet Gastroenterology & Hepatology 2025' },
      { from: '79.7%', to: '19.8%', label: 'Correct readings by inexperienced radiologists when the AI suggestion was right and when it was wrong', source: 'Dratsch et al., Radiology 2023' },
      { from: '', to: '40%', label: 'of surveyed desk workers received AI content without substance in the previous month (self-reported)', source: 'BetterUp and Stanford Social Media Lab 2025' },
    ],
    note: 'Sources and context are on the blog at slow-intelligence.com.',
  },
  stance: {
    tag: 'The stance',
    before: 'The slower I became as a human, the ',
    em: 'faster',
    after: ' I got with agents.',
    role: 'Founder, Slow Intelligence',
    p: '“Slow” means what it means in Slow Food: care and quality, not dawdling. We are not against AI. We build with agents ourselves.',
  },
  value: {
    tag: 'More value',
    h: 'Anyone can cut costs. What counts is what you do with the time.',
    less: 'Cutting',
    lessLine: 'Pays off once. Every competitor has the same tools.',
    more: 'Investing',
    moreLine: 'Put the time gained into better work: more thorough decisions, more time with customers, skill that cannot be copied.',
    vs: 'vs.',
  },
  rules: {
    tag: 'Three rules for companies',
    h: 'What we hold to.',
    items: [
      { rule: 'Decide which capabilities stay in-house.', org: 'There, people keep doing the work themselves, even where AI would be faster.' },
      { rule: 'Your own judgment first, then the machine.', org: 'That way teams compare two assessments instead of adopting one.' },
      { rule: 'No approval without understanding.', org: 'It is clear who approves and who answers for it.' },
    ],
  },
  offer: {
    tag: 'How we help',
    h: 'A talk, consulting, a tool.',
    items: [
      { t: 'Talk', b: 'A keynote for the board, the leadership team or a conference: what drift is, what research shows, what to do.' },
      { t: 'Consulting', b: 'We work out with you how you use AI: what you keep, what you hand over, and who approves.' },
      { t: 'Arvemo for teams', b: 'The tool for it: a shared context, checked results, approvals with the person in charge.' },
    ],
  },
  arvemo: {
    tag: 'The product',
    before: 'Your agents work. Arvemo ',
    em: 'checks',
    after: '. You decide.',
    p: 'All agents in the team read the same goals, decisions and risks. What an agent proposes is checked against them and lands with the person in charge.',
    agents: 'With the agents you already use',
    alt: 'Arvemo on iPad and iPhone',
  },
  route: {
    tag: 'The process',
    h: 'What working together can look like.',
    steps: ['Intro call', 'Keynote', 'Guidelines', 'Training', 'Approvals', 'Arvemo'],
    note: 'A typical course. What fits you, we settle in the intro call.',
  },
  contact: {
    tag: 'Intro call',
    h: 'Let’s talk.',
    p: 'It starts with an intro call: where do you stand, what is on your mind, and how can we help?',
    site: 'slow-intelligence.com',
  },
};

export function getDeckCopy(locale: Locale): DeckCopy {
  return locale === 'de' ? de : en;
}

export function deckPath(locale: Locale): string {
  return locale === 'de' ? '/de/deck/' : '/deck/';
}
