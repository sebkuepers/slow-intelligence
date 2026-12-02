import type { Copy } from './types';

export const en: Copy = {
  locale: 'en',
  ogLocale: 'en_GB',
  documentTitle: 'Slow Intelligence — Use AI without becoming less capable',
  description:
    'An AI studio in Berlin. We build products that let people work with AI and stay in charge. Arvemo is the first.',
  ogImageAlt: 'Slow Intelligence, AI Studio, Berlin. The folded mark in front of a dark faceted room.',
  jobTitle: 'Managing director',
  countryName: 'Germany',
  nav: {
    philosophy: 'The philosophy',
    work: 'The studio',
    arvemo: 'Arvemo',
    firm: 'The firm',
    faq: 'Questions',
    imprint: 'Imprint',
    privacy: 'Privacy',
    blog: 'Articles',
    follow: 'Newsletter',
    language: 'Language',
    product: 'The product',
    menu: 'Menu',
    main: 'Main navigation',
  },
  hero: {
    eyebrow: 'AI studio · Berlin',
    h1Before: 'Use AI to become ',
    h1Em: 'more',
    h1After: ' of who you are. Not less.',
    leadBefore: 'Slow Intelligence is an AI studio in Berlin with one mission: that people work ',
    leadEm: 'with',
    leadAfter:
      ' AI and stay in charge of it. We make the case for that way of working, and we build the products that make it possible. Arvemo is the first.',
    ctaWork: 'The studio',
    ctaPhilosophy: 'The philosophy',
    ctaProduct: 'Arvemo',
    bylineRole: 'Founder & managing director',
    scroll: 'Scroll',
  },
  drift: {
    eyebrow: 'The Drift',
    h2Before: 'The tools meant to liberate us are quietly making us ',
    h2Em: 'less capable.',
    lead:
      'It happens one convenient hand-off at a time. Each feels harmless. Together, they slowly erode who you are at work. It is rarely laziness. It is overload: the answers get longer, the plans more complex, and at some point you only click accept. Slow Intelligence means deciding what you hand to AI, instead of losing it by degrees.',
    rows: [
      { give: 'The email AI writes for you', lose: 'you lose your voice.' },
      { give: 'The analysis AI performs for you', lose: 'you lose your judgment.' },
      { give: 'The decisions AI recommends to you', lose: 'you lose your agency.' },
      { give: 'The creativity AI generates for you', lose: 'you lose your spark.' },
      { give: 'The learning AI summarizes for you', lose: 'you lose your wisdom.' },
    ],
  },
  premise: {
    eyebrow: 'The premise',
    h2Before: 'One small word changes everything: ',
    h2For: 'for',
    h2Mid: ', or ',
    h2With: 'with',
    lead:
      'Slow Intelligence is not anti-AI. It’s pro-human. Everything turns on how you let the machine work — and which version of yourself that creates.',
    driftTag: 'The Drift',
    driftH: 'AI does your work ',
    driftEm: 'for',
    driftAfter: ' you.',
    driftGloss: 'You move faster today and grow weaker over time. The convenience compounds — against you.',
    siTag: 'Slow Intelligence',
    siH: 'AI does your work ',
    siEm: 'with',
    siAfter: ' you.',
    siGloss: 'It carries the load while you do the thinking only you can do. The capability compounds — for you.',
    fig: 'FIG. 01 — SPEED FINDS NOISE. JUDGMENT FINDS SIGNAL.',
    figH: 'The slower you let the thinking go, the clearer the signal becomes.',
    figBody:
      'Drag the control. Fast, unexamined delegation leaves you with scattered noise; deliberate human judgment resolves it into something you can stand behind.',
  },
  diagram: {
    aria: 'Deliberation time',
    hint: 'Drag to slow down →',
    clarity: 'clarity',
    labels: ['Instant', 'Deliberation', 'Considered'],
    verdicts: [
      { max: 0.22, k: 'Reactive', t: 'Snap judgement. Pattern-matched, fast, and mostly noise.' },
      { max: 0.5, k: 'Searching', t: 'Signal begins to separate from noise as attention holds.' },
      { max: 0.78, k: 'Forming', t: 'Structure emerges. The shape of a considered view appears.' },
      { max: 1.01, k: 'Considered', t: 'A deliberate conclusion: fewer assumptions, more clarity.' },
    ],
  },
  quote: {
    before: 'The slower I became as a human, the ',
    em: 'faster',
    after: ' I got with agents.',
    gloss: 'Taking the time to think about what I want. Staying focused. Not getting pulled into the agent rush.',
    role: 'Founder, Slow Intelligence',
  },
  laws: {
    eyebrow: 'The three laws',
    h2: 'Three rules for using AI without losing the skill.',
    lead: 'Simple enough to remember in the moment you reach for a tool — which is exactly when they matter.',
    items: [
      {
        n: '01',
        t: 'The Law of Capability',
        rule: ['Never outsource a capability you ', 'wish to keep', '.'],
        gloss: 'If a skill matters to who you are, keep your hands on it — even when AI could do it faster.',
      },
      {
        n: '02',
        t: 'The Law of Intent',
        rule: ['Always know ', 'why', ' before you know ', 'how', '.'],
        gloss: 'Purpose comes before tooling. Decide what you’re really trying to achieve, then choose the means.',
      },
      {
        n: '03',
        t: 'The Law of Balance',
        rule: ['For every convenience AI provides, cultivate a corresponding ', 'human strength', '.'],
        gloss: 'Let the machine take a load off — and deliberately build the muscle that load was keeping strong.',
      },
    ],
  },
  inversion: {
    eyebrow: 'The great inversion',
    h2: 'Give AI the hard work. Keep the deep work.',
    before: 'Most knowledge work is ',
    hardWord: 'hard work',
    mid: ' — processing, drafting, formatting — and far too little is ',
    deepWord: 'deep work',
    after:
      ': the strategic, creative thinking only you can do. Slow Intelligence hands the hard work to AI and inverts the day.',
    todayTitle: 'Most knowledge work today',
    todaySub: 'exhausting, low-value',
    siTitle: 'With Slow Intelligence',
    siSub: 'energizing, high-value',
    hardSeg: 'Hard work',
    deepSeg: 'Deep work',
    invert: 'Invert',
    note: 'An illustration of the idea, not a measurement.',
    legend: [
      { label: 'Deep work', desc: 'Creative, strategic, human-only. Where the value is made.' },
      { label: 'Hard work', desc: 'Routine cognition. Necessary, but AI-assistable.' },
      { label: 'Drift', desc: 'Distraction and autopilot. Noticed, and cut back on purpose.' },
    ],
    stats: [
      { num: '10–15', unit: 'hrs', label: 'handed back to deep work every week' },
      { num: '10', unit: '×', label: 'more value per hour of deep work than hard work' },
      { num: '1', unit: 'day', label: 'is all it takes to feel the difference in your calendar' },
    ],
  },
  flywheel: {
    eyebrow: 'The flywheel',
    h2: 'Used this way, the capability compounds.',
    lead: 'Slow Intelligence isn’t a one-time fix — it’s a flywheel. Each turn makes the next one stronger.',
    center1: 'ACCELERATES',
    center2: 'EACH TURN',
    steps: [
      { n: '01', t: 'Better context', b: 'You curate what matters about your work into a living memory AI can use.' },
      { n: '02', t: 'Better automation', b: 'With that context, AI handles more of your hard work — and handles it well.' },
      { n: '03', t: 'More deep work', b: 'The hours you reclaim go to the strategic, creative thinking only you can do.' },
      { n: '04', t: 'Better outcomes', b: 'Deeper work yields sharper insight — which becomes richer context. The loop tightens.' },
    ],
  },
  human: {
    eyebrow: 'Pro-human, not anti-AI',
    h2Before: 'The future belongs to what only ',
    h2Em: 'you',
    h2After: ' can do.',
    lead: 'Choose, understand, create, connect, grow. These don’t get automated away — they get more valuable as everything else does.',
    aiPrefix: 'AI',
    rows: [
      { ai: 'predicts', you: 'Only you can', v: 'choose', s: 'It forecasts what is likely. Which future to pursue — and what it costs — is yours.' },
      { ai: 'processes', you: 'Only you can', v: 'understand', s: 'It maps correlations at scale. Meaning is yours to make.' },
      { ai: 'generates', you: 'Only you can', v: 'create', s: 'It recombines what already exists. The original spark stays human.' },
      { ai: 'links data', you: 'Only you can', v: 'connect', s: 'Trust, empathy and relationship can’t be modelled — only lived.' },
      { ai: 'optimizes', you: 'Only you can', v: 'grow', s: 'It refines toward a fixed goal. Only you can become someone new.' },
    ],
  },
  work: {
    eyebrow: 'The studio',
    h2Before: 'Sovereign, in ',
    h2Em: 'two',
    h2After: ' senses.',
    lead: 'Slow Intelligence is an AI studio with one mission: that people stay in charge of their work as AI takes on more of it. What we build has to be sovereign twice over.',
    senses: [
      {
        t: 'You stay sovereign.',
        b: 'Our products leave the judgment with you. AI does the work and shows what it did; what counts is decided by a person who can stand behind it.',
      },
      {
        t: 'The technology stays sovereign.',
        b: 'Our products are built to be technically independent. Your work should not hang on a single provider, a single model or a single jurisdiction.',
      },
    ],
    principlesEyebrow: 'How we build',
    principles: [
      { t: 'On-device', b: 'What can run on your own device runs there. What stays with you does not have to be trusted to anyone else.' },
      { t: 'Apple ecosystem', b: 'Native apps for the devices people already work on, instead of one more browser tab.' },
      { t: 'EU first', b: 'Built in Berlin, under European law. Where there is a European option, such as Mistral for models, we take it first.' },
      { t: 'Digital sovereignty', b: 'You choose the models and you can change them. Your data and your decisions remain yours.' },
    ],
    devices: 'Arvemo, the first product, runs as six native apps across Apple’s devices.',
  },
  arvemo: {
    eyebrow: 'The product',
    h2Before: 'Your agents work. Arvemo ',
    h2Em: 'checks',
    h2After: '. You decide.',
    lead:
      'Agents produce more than anyone can read. Long answers and long plans wear you down until you only click accept. Arvemo is built against that. Your agents do the work, in their own account. Arvemo condenses the result to what you need to decide: the key claims, the evidence, and where it contradicts your own goals. A second model checks it, so nothing is waved through by the model that wrote it. You approve each part yourself.',
    agentsTag: 'Your agents',
    agentsH: 'They do the work.',
    agents:
      'Claude, ChatGPT, Gemini, Mistral, or an agent of your own. The dossier, the research, the draft. Arvemo does not replace them.',
    checkTag: 'Arvemo',
    checkHBefore: 'It ',
    checkEm: 'checks',
    checkHAfter: ' the work.',
    check:
      'A claim with a source stays. A claim the source contradicts, or that breaks a decision you already made, is marked for you.',
    cta: 'See Arvemo',
    shotAlt: 'Arvemo on an iPad: an agent’s comparison of three packaging offers, condensed to one statement, three figures and its sources, with buttons to check, discard or approve.',
    shotCaption: 'One approval in Arvemo: the claim, what supports it, and where it contradicts a goal.',
  },
  faq: {
    eyebrow: 'Questions',
    h2: 'Using AI without becoming less capable.',
    items: [
      {
        q: 'What is Slow Intelligence?',
        a: 'An AI studio in Berlin, and a way of working with AI. The mission: people work with AI and stay in charge of it. We make the case for that way of working and build products for it. Arvemo is the first.',
      },
      {
        q: 'What does the studio do?',
        a: 'Two things. We push Slow Intelligence as a way of working: the Drift, the three laws, a practice to start with. And we build products that let people hand work to AI and still decide for themselves. Arvemo is the first.',
      },
      {
        q: 'Doesn’t slow mean slower?',
        a: 'No. Slow here means what it means in Slow Food: quality and knowing where things come from, not dawdling. In a rush with agents you end up steering from problem to problem. When you are clear about goals and priorities first, the results get better and there is less to redo. The founder puts it this way: the slower I became as a human, the faster I got with agents.',
      },
      {
        q: 'What is the Drift?',
        a: 'The slow erosion of capability that comes from handing thinking to AI one convenient piece at a time: the email, the analysis, the decision, the creative work, the learning. Each hand-off feels harmless. Together they cost you voice, judgment, agency, spark and wisdom.',
      },
      {
        q: 'Should AI do the work for me, or with me?',
        a: 'With you. When AI works for you, you move faster today and grow weaker over time. When it works with you, it carries the load and you keep the thinking only you can do. Speed finds noise. Judgment finds a signal you can stand behind.',
      },
      {
        q: 'Which skills should I not hand to AI?',
        a: 'Any capability you wish to keep. If a skill matters to who you are, keep your hands on it, even when AI could do it faster. Know why you are doing the work before you choose the tool. For every convenience AI gives you, build the human strength that convenience was carrying.',
      },
      {
        q: 'How do I use AI without losing the skill?',
        a: 'Give AI the hard work: processing, drafting, formatting. Keep your best hours for deep work, the strategic and creative thinking only you can do. Curate the context from that work, and the capability compounds instead of eroding.',
      },
      {
        q: 'Who is accountable for work that AI helped produce?',
        a: 'You are. AI can draft, summarise and recommend. The decision you sign, and the words you send, are yours. If you cannot say what you checked, the judgment was never yours.',
      },
      {
        q: 'Isn’t this old wine in new bottles?',
        a: 'The roots are old, and we say so: thinking slow, deep work, a human in the loop. Slow Food did not invent cooking either. What is new is the setting. You now hand work to systems that sound competent and propose decisions, a hundred times a day. Slow Intelligence answers that with a practice, three laws and a tool, not only a critique.',
      },
      {
        q: 'People said writing, radio, television and the internet would make us stupid. Why is this different?',
        a: 'We do not say AI makes you stupid. We say it is a decision. Earlier media delivered information. AI is the first to take over the reasoning and the wording. And the warnings were not always wrong: look at what social media did to attention.',
      },
      {
        q: 'Aren’t you solving an AI problem with more AI?',
        a: 'Arvemo does not decide. It makes checking possible for a person, by cutting the result down to what you can actually read: claims, evidence, contradictions. The second model is an extra safeguard. The decision stays with you.',
      },
      {
        q: 'Can I book a talk?',
        a: 'Yes. Talks on Slow Intelligence for conferences, leadership offsites and internal events. Write to hello@slow-intelligence.com.',
      },
      {
        q: 'What is Arvemo?',
        a: 'The first product, at arvemo.ai. It does not replace your agents. They do the work, in their own account. A second model checks the result against the sources and against the goals, decisions and risks you already hold. You decide what stands.',
      },
    ],
  },
  firm: {
    eyebrow: 'The firm',
    h2: 'Slow Intelligence, an AI studio in Berlin.',
    lead: 'Slow Intelligence is both the philosophy and the company behind it. The studio builds digital products for working with AI. Arvemo is the first.',
  },
  imprint: {
    eyebrow: 'Legal notice',
    h1: 'Imprint',
    intro:
      'Slow Intelligence UG (haftungsbeschränkt) i.G. operates this website from Berlin. Sebastian Küpers is the managing director. The address, email and telephone number are listed below.',
    statute: 'Information pursuant to § 5 of the German Digital Services Act (DDG).',
    statuteNote: 'The German version is authoritative.',
    other: 'German version',
    provider: 'Provider',
    director: 'Managing director',
    contact: 'Contact',
    email: 'Email',
    phone: 'Phone',
    responsibleTitle: 'Responsible for the content',
    responsible:
      'Responsible within the meaning of § 18 (2) of the German Interstate Media Treaty (MStV): Sebastian Küpers, address as above.',
    disputeTitle: 'Consumer dispute resolution',
    dispute:
      'We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.',
    linksTitle: 'Links',
    links:
      'These pages contain links to third-party websites whose content we do not control; their providers are responsible for it. Should we become aware of an infringement, we will remove the link without delay.',
    back: 'Back to the start',
  },
  follow: {
    eyebrow: 'Podcast · Articles · Letter',
    h2: 'Follow the work.',
    lead: 'Slow Intelligence is being worked out in public. A podcast is in the making, articles will appear on this site, and the letter tells you when there is something worth your time.',
    items: [
      { tag: 'In the making', t: 'The podcast', b: 'Conversations about working with AI without handing over your judgment.' },
      { tag: 'On this site', t: 'Articles', b: 'The thinking behind the practice, written down as it takes shape.' },
      { tag: 'By email', t: 'The letter', b: 'New episodes, new articles and news from the studio. Sent when there is something to say.' },
    ],
    formLabel: 'Your email address',
    placeholder: 'you@example.com',
    submit: 'Subscribe',
    consentBefore: 'We use your address only to send the letter. You can unsubscribe at any time. Details in the ',
    consentLink: 'privacy policy',
    consentAfter: '.',
    done: 'Thank you. Please check your inbox and confirm your address.',
    errInvalid: 'That email address doesn’t look right. Please check it.',
    errGeneric: 'That did not work. Please try again in a moment.',
  },
  blog: {
    eyebrow: 'Articles',
    h1: 'Articles on Slow Intelligence.',
    lead: 'The thinking behind the practice, written down as it takes shape.',
    back: 'All articles',
    published: 'Published',
  },
  privacy: {
    eyebrow: 'Legal notice',
    h1: 'Privacy policy',
    intro: 'This page explains which personal data we process when you visit this website or write to us, and what rights you have. The German version is authoritative.',
    other: 'German version',
    updated: 'Last updated: December 2026',
    back: 'Back to the start',
    sections: [
      {
        h: 'Who is responsible',
        p: [
          'The controller within the meaning of the General Data Protection Regulation (GDPR) is Slow Intelligence UG (haftungsbeschränkt) i.G., Kollwitzstraße 76, 10435 Berlin, Germany. You can reach us at hello@slow-intelligence.com.',
        ],
      },
      {
        h: 'Visiting the website',
        p: [
          'This website is delivered by Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. When you open a page, your browser sends technical data that Cloudflare processes on our behalf in order to deliver the page and to protect it against attacks: your IP address, the date and time of the request, the page requested, and the type and version of your browser and operating system.',
          'The legal basis is Art. 6 (1) (f) GDPR. Our legitimate interest is the secure and stable operation of the website. Cloudflare may also process this data in the United States. Cloudflare is certified under the EU–U.S. Data Privacy Framework, and we have concluded a data processing agreement that includes the EU standard contractual clauses.',
          'We do not use analytics, tracking or advertising services, and we do not create user profiles. The fonts are served from our own server, so no font request goes to a third party.',
        ],
      },
      {
        h: 'Cookies',
        p: [
          'We set one cookie, and only when you switch the language yourself: “si-lang” stores your choice (German or English) for one year so that the site opens in that language next time. It contains no personal identifier. It is technically necessary to provide the function you asked for, so it needs no consent (§ 25 (2) no. 2 TDDDG).',
        ],
      },
      {
        h: 'The letter (newsletter)',
        followOnly: true,
        p: [
          'If you subscribe to our letter, we process the email address you enter. We use it only to send you news from Slow Intelligence: new podcast episodes, new articles and news from the studio. After you subscribe, you receive an email with a link to confirm your address (double opt-in). Without that confirmation you will not receive the letter.',
          'The legal basis is your consent under Art. 6 (1) (a) GDPR. You can withdraw it at any time, for example through the unsubscribe link at the end of every letter or by writing to hello@slow-intelligence.com. We store your address until you unsubscribe.',
          'We send the letter with MailerLite (MailerLite Limited, Dublin, Ireland), which processes your address on our behalf under a data processing agreement. MailerLite may record whether a letter was opened and which links were clicked.',
        ],
      },
      {
        h: 'Contact by email',
        p: [
          'If you write to us, we process your message and your contact details in order to answer you. The legal basis is Art. 6 (1) (b) GDPR where your message relates to a contract, and otherwise Art. 6 (1) (f) GDPR. We delete the correspondence once it is settled, unless the law requires us to keep it longer.',
        ],
      },
      {
        h: 'Links to other websites',
        p: [
          'This website links to other sites, in particular arvemo.ai. Their own privacy policies apply there.',
        ],
      },
      {
        h: 'Your rights',
        p: [
          'You have the right to obtain information about the data we hold on you (Art. 15 GDPR), to have it corrected (Art. 16), erased (Art. 17) or its processing restricted (Art. 18), and to receive it in a portable format (Art. 20). You may object to processing that is based on our legitimate interests (Art. 21), and withdraw any consent you have given with effect for the future (Art. 7 (3)).',
          'You also have the right to lodge a complaint with a supervisory authority. The authority responsible for us is the Berliner Beauftragte für Datenschutz und Informationsfreiheit, Alt-Moabit 59–61, 10555 Berlin.',
        ],
      },
    ],
  },
  notFound: {
    eyebrow: 'Error 404',
    h1: 'This page drifted off. The signal is back home.',
    body: 'The page you were looking for isn’t here. Return to Slow Intelligence and pick up the thread.',
    cta: 'Back to the start',
  },
};
