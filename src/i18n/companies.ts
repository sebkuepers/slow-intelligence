/**
 * Copy for the page "For companies": how Slow Intelligence helps organisations.
 * The home page speaks to one person ("du"); this page speaks to a company ("ihr").
 * The Arvemo-for-teams lines follow what arvemo.ai itself says about teams.
 */
import type { Copy, Locale } from './types';

export interface CompaniesCopy {
  title: string;
  description: string;
  nav: { self: string; you: string; questions: string; inversion: string; teams: string; offer: string; cta: string; audience: string };
  hero: { eyebrow: string; h1Before: string; h1Em: string; h1After: string; lead: string; cta: string; second: string };
  quote: Copy['quote'];
  questions: { figure: string; h2: string; lead: string; items: { q: string; s: string }[] };
  drift: { eyebrow: string; h2: string; p: string; blog: string; check: string };
  value: { figure: string; eyebrow: string; h2: string; vs: string; left: { word: string; tag: string; line: string; p: string }; right: { word: string; tag: string; line: string; points: string[] }; examplesTag: string; examples: { who: string; t: string; b: string }[] };
  inversion: Partial<Copy['inversion']>;
  flywheel: Partial<Copy['flywheel']>;
  laws: { figure: string; eyebrow: string; h2: string; items: { rule: string; org: string }[] };
  read: { eyebrow: string; h2: string; all: string; tag: string; more: string };
  teams: { eyebrow: string; h2: string; p: string; points: string[]; agents: string; agentsOwn: string; cta: string; alt: string };
  offer: { figure: string; eyebrow: string; h2: string; items: { t: string; b: string }[] };
  route: { eyebrow: string; h2: string; note: string; steps: { t: string; b: string }[] };
  faq: Copy['faq'];
  contact: { eyebrow: string; h2: string; p: string; cta: string; subject: string; phone: string };
}

const de: CompaniesCopy = {
  title: 'Für Unternehmen',
  description:
    'Wie nutzt ein Unternehmen KI, ohne sich auszuhöhlen? Wir helfen dabei: mit Vorträgen, Beratung und Arvemo für Teams.',
  nav: {
    self: 'Für Unternehmen',
    you: 'Für dich',
    questions: 'Die Fragen',
    inversion: 'Die Umkehr',
    teams: 'Arvemo für Teams',
    offer: 'Wie wir helfen',
    cta: 'Vorgespräch',
    audience: 'Für wen',
  },
  hero: {
    eyebrow: 'Für Unternehmen',
    h1Before: 'Mit KI ',
    h1Em: 'stärker',
    h1After: ' werden, ohne\u00a0Souveränität\u00a0aufzugeben.',
    lead: 'Die Werkzeuge sind da, und eure Leute nutzen sie. Souverän bleibt, wer selbst festlegt, was er abgibt, was er bewahrt und wer am Ende entscheidet. Dabei helfen wir: mit Vorträgen, Beratung und Arvemo für Teams.',
    cta: 'Vorgespräch anfragen',
    second: 'Die Fragen ansehen',
  },
  questions: {
    figure: 'Die Fragen',
    h2: 'Bevor ihr über Werkzeuge sprecht, klärt, was ihr wollt.',
    lead: 'KI kommt oft über Lizenzen und Schulungen ins Haus. Die eigentlichen Fragen bleiben dabei leicht liegen.',
    items: [
      { q: 'Wo setzen wir KI ein, und wo nicht?', s: 'Wer das nicht selbst festlegt, bekommt es von den Werkzeugen festgelegt.' },
      { q: 'Wie sollen unsere Leute sie nutzen?', s: 'Als Abkürzung, die das Denken ersetzt, oder als Werkzeug, das Fleißarbeit abnimmt und Zeit zum Denken schafft?' },
      { q: 'Was macht uns als Unternehmen aus?', s: 'Diese Fähigkeiten müssen im Haus bleiben und weiter geübt werden, auch wenn KI es schneller könnte.' },
      { q: 'Was geben wir ab, und was behalten wir?', s: 'Nicht jede Fähigkeit ist es wert, gepflegt zu werden. Aber abgeben sollte eine Entscheidung sein, kein Versehen.' },
      { q: 'Wer gibt frei, was KI geliefert hat?', s: 'Agenten liefern mehr, als ein Mensch lesen kann. Wer prüft, wer entscheidet, und wer steht am Ende dafür gerade?' },
      { q: 'Wie lernen die, die neu anfangen?', s: 'Wenn KI die Einstiegsaufgaben übernimmt: Woran wächst dann der Nachwuchs, der später urteilen soll?' },
    ],
  },
  quote: {
    before: 'Unternehmen machen immer wieder denselben Fehler: Sie wollen die Arbeit an KI abgeben, ',
    em: 'die sie ausmacht',
    after: ', statt die Fleißarbeit, die man abgeben kann.',
    gloss: '',
    role: 'Gründer von Slow Intelligence',
  },
  drift: {
    eyebrow: 'Drift im Unternehmen',
    h2: 'Was Einzelnen passiert, passiert auch Organisationen.',
    p: 'Drift ist der schleichende Verlust von Können, wenn man das Denken Stück für Stück abgibt. Im Unternehmen fällt er später auf: Freigaben, die niemand mehr wirklich liest. Wissen, das nur noch im Werkzeug steckt. Teams, die schneller liefern und weniger verstehen.',
    blog: 'Was die Forschung dazu zeigt',
    check: 'Den Drift-Check selbst machen',
  },
  value: {
    figure: 'Mehr Wert',
    eyebrow: 'Und die gewonnene Zeit?',
    h2: 'Einsparen kann jeder. Den Unterschied macht, was ihr mit der Zeit anfangt.',
    vs: 'vs.',
    left: {
      word: 'Einsparen',
      tag: 'Worüber alle reden',
      line: 'Die gewonnene Zeit streichen.',
      p: 'Das rechnet sich einmal. Dieselben Werkzeuge hat aber jeder Wettbewerber, ein Vorsprung entsteht so nicht. Und wer zu weit geht, spart das Urteilsvermögen weg, das das Unternehmen ausmacht.',
    },
    right: {
      word: 'Investieren',
      tag: 'Worum es geht',
      line: 'Die gewonnene Zeit in bessere Arbeit stecken.',
      points: ['Entscheidungen, die gründlicher durchdacht sind', 'Arbeit, für die bisher die Zeit fehlte', 'Können, das sich nicht kopieren lässt'],
    },
    examplesTag: 'Zum Beispiel',
    examples: [
      { who: 'Vertrieb', t: 'Mehr Zeit beim Kunden, und besser vorbereitet.', b: 'Die Vorbereitung übernimmt die KI. Eure Vertriebsleute gehen mit mehr Wissen ins Gespräch und haben mehr Zeit dafür.' },
      { who: 'Reporting', t: 'Verstehen, was die Zahlen bedeuten.', b: 'Statt den Großteil der Zeit Folien zu bauen, denken eure Leute darüber nach, was aus den Zahlen folgt.' },
      { who: 'Entwicklung', t: 'Entscheiden, was gebaut wird.', b: 'Agenten schreiben den Code. Eure Entwicklerinnen und Entwickler klären, was das Produkt braucht, und verstehen, was sie freigeben.' },
      { who: 'Kundenservice', t: 'Zeit für die schwierigen Fälle.', b: 'Die Standardanfragen beantwortet die KI. Eure Leute kümmern sich um die Fälle, in denen es auf Urteil und Fingerspitzengefühl ankommt.' },
    ],
  },
  inversion: {
    h2: 'Mehr Zeit für die Arbeit, die Wert schafft.',
    before: 'Ein großer Teil der Arbeitszeit eurer Leute ist ',
    mid: ': verarbeiten, entwerfen, formatieren. Für ',
    after: ', also die Arbeit, mit der sie für euer Unternehmen Wert schaffen, bleibt zu wenig Zeit. Richtig eingesetzt, nimmt KI ihnen die Fleißarbeit ab und gibt ihnen diese Zeit zurück.',
    todayTitle: 'Arbeitszeit heute',
    legend: [
      { label: 'Denkarbeit', desc: 'Urteilen, entscheiden, gestalten. Hier entsteht der Wert.' },
      { label: 'Fleißarbeit', desc: 'Routine im Kopf. Nötig, aber gut mit KI zu erledigen.' },
      { label: 'Drift', desc: 'Was unbemerkt an die KI abwandert. Erkannt und bewusst zurückgeholt.' },
    ],
  },
  flywheel: {
    h2: 'So eingesetzt, wächst der Wert mit jeder Runde.',
    steps: [
      { n: '01', t: 'Besserer Kontext', b: 'Eure Leute halten fest, worauf es ankommt: Ziele, Entscheidungen, Wissen. An einem Ort, den auch die KI nutzen kann.' },
      { n: '02', t: 'Bessere Automatisierung', b: 'Mit diesem Kontext übernimmt KI mehr Fleißarbeit und erledigt sie gut.' },
      { n: '03', t: 'Mehr Zeit für das, was Wert schafft', b: 'Die gewonnene Zeit geht in die Arbeit, für die ihr eure Leute habt: urteilen, entscheiden, gestalten.' },
      { n: '04', t: 'Bessere Ergebnisse', b: 'Bessere Arbeit bringt bessere Einsichten, und die werden zu besserem Kontext. So dreht sich das Rad immer schneller.' },
    ],
  },
  laws: {
    figure: 'Drei Regeln',
    eyebrow: 'Drei Regeln für euer Unternehmen',
    h2: 'Drei Regeln, die auch für Organisationen gelten.',
    items: [
      { rule: 'Legt fest, welche Fähigkeiten im Haus bleiben.', org: 'Benennt, was euer Unternehmen ausmacht. Dort arbeiten Menschen weiter selbst, auch wenn KI es schneller könnte.' },
      { rule: 'Erst das eigene Urteil, dann die Maschine.', org: 'Teams legen sich fest, bevor sie die KI fragen. So vergleichen sie zwei Einschätzungen, statt eine zu übernehmen.' },
      { rule: 'Keine Freigabe ohne Verständnis.', org: 'Klärt, wer was freigibt und wer dafür geradesteht. Und sorgt dafür, dass Ergebnisse so knapp ankommen, dass man sie prüfen kann.' },
    ],
  },
  read: {
    eyebrow: 'Zum Weiterlesen',
    h2: 'Was auf dem Spiel steht.',
    all: 'Alle Artikel',
    tag: 'Artikel',
    more: 'Artikel lesen',
  },
  teams: {
    eyebrow: 'Arvemo für Teams',
    h2: 'Ein Kontext für alle im Team.',
    p: 'Jede arbeitet mit ihrem eigenen Agenten. Alle Agenten lesen dieselben Ziele, Entscheidungen und Risiken. Was ein Agent vorschlägt, wird daran geprüft und landet bei der Person, die zuständig ist. Die Zeitleiste zeigt, wie eine Entscheidung zustande kam.',
    points: ['Ziele und Entscheidungen an einem Ort', 'Jeder Agent arbeitet darauf', 'Freigaben bei der richtigen Person'],
    agents: 'Mit den Agenten, die ihr schon nutzt',
    agentsOwn: 'und euren eigenen',
    cta: 'Arvemo ansehen',
    alt: 'Arvemo auf einem iPad und einem iPhone: eine Freigabe mit Kernaussage, Kennzahlen und Quellen.',
  },
  offer: {
    figure: 'Wie wir helfen',
    eyebrow: 'Das Angebot',
    h2: 'Ein Vortrag, eine Beratung, ein Werkzeug.',
    items: [
      { t: 'Vortrag', b: 'Ein Impuls für Führungskreis, Offsite oder Konferenz: was Drift ist, was die Forschung zeigt und wie Slow Intelligence im Arbeitsalltag aussieht.' },
      { t: 'Beratung', b: 'Wir klären mit euch, wie ihr KI einsetzt: welche Fähigkeiten ihr bewahrt, was ihr abgebt, wer freigibt und wie das im Unternehmen ankommt.' },
      { t: 'Arvemo für Teams', b: 'Das Werkzeug dazu: ein gemeinsamer Kontext, geprüfte Ergebnisse und Freigaben bei der Person, die zuständig ist.' },
    ],
  },
  route: {
    eyebrow: 'Der Ablauf',
    h2: 'So kann eine Zusammenarbeit aussehen.',
    note: 'Ein typischer Ablauf. Was davon zu euch passt, klären wir im Vorgespräch.',
    steps: [
      { t: 'Vorgespräch', b: 'Wo steht ihr, was beschäftigt euch, wobei können wir helfen?' },
      { t: 'Impulsvortrag', b: 'Beim Vorstand oder im Führungskreis: was Drift ist und was auf dem Spiel steht.' },
      { t: 'Leitlinien', b: 'Was behaltet ihr, was automatisiert ihr? Gemeinsam festgelegt.' },
      { t: 'Schulung', b: 'Eure Mitarbeitenden lernen, Drift zu erkennen und die drei Regeln anzuwenden.' },
      { t: 'Freigaben', b: 'Wer prüft, wer gibt frei, wer steht dafür gerade? Klare Zuständigkeiten.' },
      { t: 'Arvemo', b: 'Der gemeinsame Kontext für das Team, mit Prüfungen und Freigaben.' },
    ],
  },
  faq: {
    eyebrow: 'Fragen',
    h2: 'Was Unternehmen uns fragen.',
    items: [
      { q: 'Für wen ist das gedacht?', a: 'Für Unternehmen und Teams, die KI schon nutzen oder gerade einführen und klären wollen, wie sie damit arbeiten.' },
      { q: 'Seid ihr gegen KI?', a: 'Nein. Slow Intelligence ist nicht gegen KI, sondern für den Menschen. Wir bauen selbst mit Agenten. Es geht darum, wie man sie einsetzt und was das auf Dauer mit den Menschen im Unternehmen macht.' },
      { q: 'Macht uns „slow“ nicht langsamer?', a: 'Nein. „Slow“ meint hier dasselbe wie bei Slow Food: Sorgfalt und Qualität, nicht Trödeln. Wer sich vorher über Ziele und Prioritäten klar wird, bekommt bessere Ergebnisse und muss weniger nacharbeiten.' },
      { q: 'Was ist Drift im Unternehmen?', a: 'Der schleichende Verlust von Können, wenn das Denken Stück für Stück an KI abgegeben wird. Im Unternehmen zeigt er sich bei Freigaben, die niemand mehr wirklich liest, und bei Wissen, das nur noch im Werkzeug steckt.' },
      { q: 'Müssen wir dafür Arvemo einsetzen?', a: 'Nein. Die drei Regeln gelten mit jedem Werkzeug. Arvemo ist unser Produkt dafür: ein gemeinsamer Kontext für das Team, geprüfte Ergebnisse und Freigaben bei der Person, die zuständig ist.' },
      { q: 'Was passiert im Vorgespräch?', a: 'Wir sprechen darüber, wo ihr steht, was euch beschäftigt und ob und wie wir helfen können. Danach wisst ihr, was ein sinnvoller nächster Schritt wäre.' },
    ],
  },
  contact: {
    eyebrow: 'Vorgespräch',
    h2: 'Lass uns sprechen.',
    p: 'Am Anfang steht ein Vorgespräch: Wo steht ihr, was beschäftigt euch, und wie können wir helfen?',
    cta: 'Um einen Termin bitten',
    subject: 'Vorgespräch Slow Intelligence',
    phone: 'Oder ruf an:',
  },
};

const en: CompaniesCopy = {
  title: 'For companies',
  description:
    'How does a company use AI without hollowing itself out? We help with that: with talks, consulting and Arvemo for teams.',
  nav: {
    self: 'For companies',
    you: 'For you',
    questions: 'The questions',
    inversion: 'The inversion',
    teams: 'Arvemo for teams',
    offer: 'How we help',
    cta: 'Intro call',
    audience: 'Audience',
  },
  hero: {
    eyebrow: 'For companies',
    h1Before: 'Get ',
    h1Em: 'stronger',
    h1After: ' with AI, without\u00a0giving\u00a0up\u00a0sovereignty.',
    lead: 'The tools are here, and your people use them. You stay sovereign by settling yourself what you hand over, what you keep, and who decides in the end. That is what we help with: talks, consulting and Arvemo for teams.',
    cta: 'Request an intro call',
    second: 'See the questions',
  },
  questions: {
    figure: 'The questions',
    h2: 'Before you talk about tools, settle what you want.',
    lead: 'AI often arrives through licences and training sessions. The real questions are easily left aside.',
    items: [
      { q: 'Where do we use AI, and where not?', s: 'If you do not settle that yourselves, the tools settle it for you.' },
      { q: 'How should our people use it?', s: 'As a shortcut that replaces thinking, or as a tool that takes the routine work and makes time to think?' },
      { q: 'What makes us who we are as a company?', s: 'Those skills have to stay in-house and stay in practice, even where AI would be faster.' },
      { q: 'What do we hand over, and what do we keep?', s: 'Not every skill is worth maintaining. But handing one over should be a decision, not an accident.' },
      { q: 'Who approves what AI delivered?', s: 'Agents deliver more than a person can read. Who checks, who decides, and who answers for it in the end?' },
      { q: 'How do newcomers learn?', s: 'When AI takes the entry-level tasks: what do the people grow on who are meant to judge later?' },
    ],
  },
  quote: {
    before: 'Companies keep making the same mistake: they try to hand AI the work ',
    em: 'that defines them',
    after: ', instead of the routine work they could hand over.',
    gloss: '',
    role: 'Founder of Slow Intelligence',
  },
  drift: {
    eyebrow: 'Drift in a company',
    h2: 'What happens to individuals happens to organisations.',
    p: 'Drift is the gradual loss of skill when thinking is handed over piece by piece. In a company it shows later: approvals nobody really reads any more. Knowledge that only lives in the tool. Teams that deliver faster and understand less.',
    blog: 'What the research shows',
    check: 'Take the Drift Check yourself',
  },
  value: {
    figure: 'More value',
    eyebrow: 'And the time you gain?',
    h2: 'Anyone can cut costs. What counts is what you do with the time.',
    vs: 'vs.',
    left: {
      word: 'Cutting',
      tag: 'What everyone talks about',
      line: 'Strike the time you gained.',
      p: 'That pays off once. But every competitor has the same tools, so it creates no lead. And go too far and you cut the judgment that makes the company what it is.',
    },
    right: {
      word: 'Investing',
      tag: 'What it is about',
      line: 'Put the time you gained into better work.',
      points: ['Decisions that are thought through more thoroughly', 'Work there was never time for', 'Skill that cannot be copied'],
    },
    examplesTag: 'For example',
    examples: [
      { who: 'Sales', t: 'More time with customers, and better prepared.', b: 'AI does the preparation. Your sales people go into the conversation knowing more and have more time for it.' },
      { who: 'Reporting', t: 'Understanding what the numbers mean.', b: 'Instead of spending most of their time building slides, your people think about what follows from the numbers.' },
      { who: 'Engineering', t: 'Deciding what gets built.', b: 'Agents write the code. Your engineers work out what the product needs and understand what they approve.' },
      { who: 'Customer service', t: 'Time for the hard cases.', b: 'AI answers the standard requests. Your people take the cases that need judgment and tact.' },
    ],
  },
  inversion: {
    h2: 'More time for the work that creates value.',
    before: 'A large share of your people’s working time is ',
    mid: ': processing, drafting, formatting. For ',
    after: ', the work that creates value for your company, too little time is left. Used well, AI takes the hard work off them and gives that time back.',
    todayTitle: 'Working time today',
    legend: [
      { label: 'Deep work', desc: 'Judging, deciding, shaping. Where the value is made.' },
      { label: 'Hard work', desc: 'Routine cognition. Necessary, but well suited to AI.' },
      { label: 'Drift', desc: 'What moves to AI unnoticed. Spotted and taken back on purpose.' },
    ],
  },
  flywheel: {
    h2: 'Used this way, the value grows with every turn.',
    steps: [
      { n: '01', t: 'Better context', b: 'Your people record what matters: goals, decisions, knowledge. In one place AI can use too.' },
      { n: '02', t: 'Better automation', b: 'With that context, AI takes on more of the hard work and does it well.' },
      { n: '03', t: 'More time for what creates value', b: 'The time gained goes into the work you have your people for: judging, deciding, shaping.' },
      { n: '04', t: 'Better outcomes', b: 'Better work yields better insight, which becomes better context. The wheel turns faster each time.' },
    ],
  },
  laws: {
    figure: 'Three rules',
    eyebrow: 'Three rules for your company',
    h2: 'Three rules that hold for organisations too.',
    items: [
      { rule: 'Decide which capabilities stay in-house.', org: 'Name what makes your company what it is. There, people keep doing the work themselves, even where AI would be faster.' },
      { rule: 'Your own judgment first, then the machine.', org: 'Teams commit to a view before they ask AI. That way they compare two assessments instead of adopting one.' },
      { rule: 'No approval without understanding.', org: 'Settle who approves what and who answers for it. And make sure results arrive short enough to be checked.' },
    ],
  },
  read: {
    eyebrow: 'Further reading',
    h2: 'What is at stake.',
    all: 'All articles',
    tag: 'Article',
    more: 'Read the article',
  },
  teams: {
    eyebrow: 'Arvemo for teams',
    h2: 'One context for the whole team.',
    p: 'Everyone works with their own agent. All agents read the same goals, decisions and risks. What an agent proposes is checked against them and goes to the person in charge. The timeline shows how a decision came about.',
    points: ['Goals and decisions in one place', 'Every agent works on them', 'Approvals with the right person'],
    agents: 'With the agents you already use',
    agentsOwn: 'and your own',
    cta: 'See Arvemo',
    alt: 'Arvemo on an iPad and an iPhone: an approval with the key claim, figures and sources.',
  },
  offer: {
    figure: 'How we help',
    eyebrow: 'The offer',
    h2: 'A talk, consulting, a tool.',
    items: [
      { t: 'Talk', b: 'A keynote for a leadership team, an offsite or a conference: what drift is, what the research shows, and what Slow Intelligence looks like in daily work.' },
      { t: 'Consulting', b: 'We work out with you how you use AI: which skills you keep, what you hand over, who approves, and how it lands in the company.' },
      { t: 'Arvemo for teams', b: 'The tool for it: a shared context, checked results, and approvals with the person in charge.' },
    ],
  },
  route: {
    eyebrow: 'The process',
    h2: 'What working together can look like.',
    note: 'A typical course. What fits you, we settle in the intro call.',
    steps: [
      { t: 'Intro call', b: 'Where do you stand, what is on your mind, where can we help?' },
      { t: 'Keynote', b: 'For the board or the leadership team: what drift is and what is at stake.' },
      { t: 'Guidelines', b: 'What do you keep, what do you automate? Settled together.' },
      { t: 'Training', b: 'Your people learn to spot drift and to apply the three rules.' },
      { t: 'Approvals', b: 'Who checks, who approves, who answers for it? Clear responsibilities.' },
      { t: 'Arvemo', b: 'The shared context for the team, with checks and approvals.' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'What companies ask us.',
    items: [
      { q: 'Who is this for?', a: 'For companies and teams that already use AI or are introducing it, and want to settle how they work with it.' },
      { q: 'Are you against AI?', a: 'No. Slow Intelligence is not against AI. It is for people. We build with agents ourselves. The question is how you use them and what that does to the people in the company over time.' },
      { q: 'Does “slow” make us slower?', a: 'No. “Slow” means here what it means in Slow Food: care and quality, not dawdling. Get clear about goals and priorities first and you get better results with less rework.' },
      { q: 'What is drift in a company?', a: 'The gradual loss of skill when thinking is handed to AI piece by piece. In a company it shows in approvals nobody really reads any more and in knowledge that only lives in the tool.' },
      { q: 'Do we have to use Arvemo for this?', a: 'No. The three rules hold with any tool. Arvemo is our product for it: a shared context for the team, checked results, and approvals with the person in charge.' },
      { q: 'What happens in the intro call?', a: 'We talk about where you stand, what is on your mind, and whether and how we can help. Afterwards you know what a sensible next step would be.' },
    ],
  },
  contact: {
    eyebrow: 'Intro call',
    h2: 'Let’s talk.',
    p: 'It starts with an intro call: where you stand, what is on your mind, and how we can help.',
    cta: 'Ask for an appointment',
    subject: 'Intro call Slow Intelligence',
    phone: 'Or call:',
  },
};

export function getCompaniesCopy(locale: Locale): CompaniesCopy {
  return locale === 'de' ? de : en;
}

export function companiesPath(locale: Locale): string {
  return locale === 'de' ? '/de/unternehmen/' : '/companies/';
}
