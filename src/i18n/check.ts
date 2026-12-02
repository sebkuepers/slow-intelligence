/**
 * Copy for the Drift Check (prototype). The questions are a draft and
 * meant to be sharpened with situations from real work with agents.
 * Each question has three answers: index 0 = stays with you, 1 = drifting, 2 = handed over.
 */
import type { Locale } from './types';

export interface CheckCopy {
  title: string;
  description: string;
  /** Share image of the check (public/og-check-*.png) and its alt text. */
  ogImage: string;
  ogImageAlt: string;
  /** h1Hollow: the part of h1 whose letters lose their fill. */
  intro: { eyebrow: string; h1: string; h1Hollow: string; lead: string; by: string; time: string; start: string };
  dims: { key: string; name: string; practice: string }[];
  questions: { dim: number; q: string; a: [string, string, string] }[];
  ui: { back: string; of: string; question: string };
  /** Home page: nav label and the teaser under the drift rows. */
  teaser: { nav: string; h: string; endH: string; p: string; cta: string };
  /** mine: one sentence per overall result, put in front of the share text. */
  share: { button: string; mine: [string, string, string]; text: string; mail: string; copy: string; copied: string; note: string };
  result: {
    eyebrow: string;
    /** Overall reading in three steps, from the sum of all answers: in charge, drifting, handed over. */
    /** hollow: the words of h that lose their fill ('' = none). */
    overall: [{ h: string; hollow: string; p: string }, { h: string; hollow: string; p: string }, { h: string; hollow: string; p: string }];
    scaleLeft: string;
    scaleRight: string;
    whereLabel: string;
    stepLabel: string;
    arvemoEyebrow: string;
    arvemo: string;
    /** Button while Arvemo is in beta, and once it is in the App Store. */
    arvemoCta: string;
    arvemoStoreCta: string;
    privacy: string;
    again: string;
    laws: string;
  };
}

const de: CheckCopy = {
  title: 'Drift-Check',
  description: 'Sechzehn Fragen dazu, was du an KI abgibst und was bei dir bleibt.',
  ogImage: '/og-check-de.png',
  ogImageAlt: 'Drift-Check von Slow Intelligence: „Was gibst du schon an KI ab, ohne es zu merken?“ vor einem dunklen, facettierten Raum.',
  intro: {
    eyebrow: 'Drift-Check',
    h1: 'Was gibst du schon an KI ab, ohne es zu merken?',
    h1Hollow: 'ohne es zu merken',
    lead: 'Sechzehn Fragen zu deinem Arbeitsalltag mit KI. Am Ende siehst du, wo du das Ruder in der Hand hast und wo du driftest.',
    by: 'Ein Check von Slow Intelligence',
    time: 'Dauert etwa drei Minuten',
    start: 'Los geht’s',
  },
  dims: [
    {
      key: 'voice',
      name: 'Stimme',
      practice: 'Schreib den ersten Entwurf selbst, wenn dein Name darunter steht. Lass die KI danach gegenlesen, nicht vorschreiben.',
    },
    {
      key: 'judgment',
      name: 'Urteil',
      practice: 'Nimm dir aus jeder Zusammenfassung eine Aussage vor und such sie in der Quelle. Eine reicht, aber jedes Mal.',
    },
    {
      key: 'autonomy',
      name: 'Selbstbestimmung',
      practice: 'Leg dich erst selbst fest, bevor du die KI nach ihrer Empfehlung fragst. Dann vergleichst du zwei Meinungen, statt eine zu übernehmen.',
    },
    {
      key: 'imagination',
      name: 'Fantasie',
      practice: 'Schreib erst deine eigenen Ideen auf. Erzähl sie dann der KI und lass dich von ihr herausfordern, statt sie nach Ideen zu fragen.',
    },
    {
      key: 'depth',
      name: 'Tiefe',
      practice: 'Lies jede Woche einen Text, der für deine Arbeit wichtig ist, ganz und ohne Zusammenfassung.',
    },
    {
      key: 'overview',
      name: 'Überblick',
      practice: 'Lass dir nichts liefern, was du nicht lesen kannst. Sag dem Agenten vorher, wie lang das Ergebnis sein darf.',
    },
  ],
  questions: [
    { dim: 0, q: 'Eine wichtige Mail steht an. Wie entsteht sie?', a: ['Ich schreibe sie selbst. Die KI liest höchstens gegen.', 'Die KI entwirft, und ich schreibe um, bis es nach mir klingt.', 'Die KI schreibt, ich überfliege und sende.'] },
    { dim: 1, q: 'Die KI erledigt etwas für dich, von dem du selbst keine Ahnung hast. Du kannst also nicht beurteilen, ob das Ergebnis stimmt. Was tust du?', a: ['Ich übernehme es nicht ungeprüft. Ich hole jemanden dazu, der es beurteilen kann, oder arbeite mich ein.', 'Ich übernehme es, aber nur, wenn ein Fehler wenig kosten würde.', 'Ich übernehme es. Es sieht gut aus, und die KI wird es schon wissen.'] },
    { dim: 5, q: 'Hast du schon einmal etwas durchgewunken, weil es zu lang zum Lesen war?', a: ['Nein. Ist es zu lang, lasse ich es kürzen oder nehme mir die Zeit.', 'Ja, gelegentlich, wenn es nicht so wichtig war.', 'Ja, regelmäßig. Anders schaffe ich die Menge nicht.'] },
    { dim: 3, q: 'Du brauchst Ideen für etwas Neues. Von wem kommen sie?', a: ['Ich entwickle erst eigene Ideen. Dann erzähle ich sie der KI und lasse mich von ihr herausfordern.', 'Die KI schlägt Ideen vor. Ich entwickle sie weiter.', 'Die KI schlägt Ideen vor. Ich wähle eine aus.'] },
    { dim: 1, q: 'In einer Zusammenfassung der KI steht eine Zahl, auf die du dich stützen willst. Wer prüft sie?', a: ['Ich. Ich suche die Stelle in der Quelle.', 'Die KI. Ich frage sie, woher die Zahl stammt, und glaube ihr die Antwort.', 'Niemand. Ich übernehme die Zahl.'] },
    { dim: 2, q: 'Du startest mit einem klaren Ziel in die Arbeit mit der KI. Wo landest du?', a: ['Bei meinem Ziel. Ich hole die KI zurück, wenn sie abschweift.', 'In der Nähe. Unterwegs habe ich einige ihrer Vorschläge mitgenommen.', 'Woanders. Am Ende ist entstanden, was die KI vorgeschlagen hat.'] },
    { dim: 4, q: 'Hast du schon einmal etwas von der KI übernommen, das du selbst nicht mehr richtig verstanden hast?', a: ['Nein. Was ich nicht verstehe, übernehme ich nicht.', 'Ja, aber ich habe es mir danach erklären lassen.', 'Ja. Ich dachte mir: Passt schon.'] },
    { dim: 0, q: 'Du liest einen Text wieder, den die KI vor ein paar Wochen für dich geschrieben hat. Wie geht es dir damit?', a: ['Er klingt nach mir. Ich hatte ihn gründlich überarbeitet.', 'Er ist in Ordnung, aber so würde ich es nicht sagen.', 'Ich erkenne mich darin nicht wieder.'] },
    { dim: 2, q: 'Dein Agent legt dir einen Plan mit zwölf Schritten vor. Wer bestimmt, was passiert?', a: ['Ich gehe den Plan durch und ändere, was nicht zu meinem Ziel passt. Dann arbeitet der Agent.', 'Ich prüfe die ersten Schritte. Den Rest bestimmt der Agent.', 'Der Agent plant und legt los. Ich klicke auf „Akzeptieren“.'] },
    { dim: 5, q: 'Wie viel läuft bei dir gleichzeitig mit KI?', a: ['So viel, wie ich im Blick behalten kann.', 'Mehr, als mir guttut, aber ich komme meistens hinterher.', 'Ich weiß nicht mehr genau, was gerade alles läuft.'] },
    { dim: 1, q: 'Bist du schon einmal in Schwierigkeiten geraten, weil etwas von der KI falsch war?', a: ['Nein. Ich prüfe, bevor etwas rausgeht.', 'Ja, einmal. Seitdem prüfe ich genauer.', 'Ja, mehr als einmal.'] },
    { dim: 3, q: 'Die KI fällt einen Tag lang aus, und du musst heute etwas Neues entwickeln. Was passiert?', a: ['Ich arbeite so, wie ich es früher auch getan habe.', 'Es geht, aber es fällt mir schwerer als früher.', 'Ich warte, bis sie wieder läuft.'] },
    { dim: 4, q: 'Ein langer Text landet bei dir, der für deine Arbeit wichtig ist: ein Vertrag, eine Studie, ein Konzept. Wer liest ihn?', a: ['Ich lese ihn selbst. Die KI beantwortet höchstens Fragen dazu.', 'Die KI fasst ihn zusammen. Ich lese die wichtigen Teile selbst.', 'Die KI fasst ihn zusammen. Ich lese nur die Zusammenfassung.'] },
    { dim: 1, q: 'Die KI widerspricht dir bei etwas, bei dem du dir sicher warst. Was tust du?', a: ['Ich prüfe es selbst nach und bleibe bei meiner Sicht, wenn sie stimmt.', 'Ich werde unsicher und frage die KI noch einmal.', 'Ich gehe davon aus, dass die KI recht hat.'] },
    { dim: 2, q: 'Du musst dich zwischen drei Möglichkeiten entscheiden. Wer entscheidet?', a: ['Ich entscheide. Die KI liefert mir Argumente für und gegen jede Möglichkeit.', 'Die KI empfiehlt eine. Ich prüfe ihre Begründung und folge ihr meistens.', 'Die KI empfiehlt eine. Ich nehme sie.'] },
    { dim: 5, q: 'Wie oft bist du bei der Arbeit mit KI frustriert oder sogar wütend?', a: ['Selten. Wenn etwas nicht klappt, mache ich es anders oder selbst.', 'Immer wieder, vor allem wenn sie nicht versteht, was ich will.', 'Oft. Ich merke, dass ich dabei die Geduld verliere.'] },
  ],
  ui: { back: 'Zurück', of: 'von', question: 'Frage' },
  teaser: {
    nav: 'Drift-Check',
    h: 'Und wo stehst du?',
    endH: 'Was gibst du schon an KI ab, ohne es zu merken?',
    p: 'Der Drift-Check: sechzehn Fragen, etwa drei Minuten.',
    cta: 'Drift-Check starten',
  },
  share: {
    button: 'Teilen',
    mine: ['Ich habe beim Drift-Check das Ruder in der Hand. Und du?', 'Ich drifte. Und du?', 'Ich habe viel an KI abgegeben. Und du?'],
    text: 'Der Drift-Check von Slow Intelligence: Was gibst du schon an KI ab, ohne es zu merken? Sechzehn Fragen, etwa drei Minuten.',
    mail: 'E-Mail',
    copy: 'Link kopieren',
    copied: 'Link kopiert',
    note: 'Geteilt wird ein Satz zu deinem Ergebnis und der Link zum Check. Deine Antworten bleiben bei dir.',
  },
  result: {
    eyebrow: 'Dein Ergebnis',
    overall: [
      { h: 'Du hast das Ruder in der Hand.', hollow: '', p: 'Du nutzt KI, aber Schreiben, Prüfen, Entscheiden und Denken bleiben bei dir. Mach den Check in ein paar Monaten noch einmal, denn die Drift kommt schleichend.' },
      { h: 'Du driftest.', hollow: 'driftest.', p: 'Vieles machst du noch selbst, aber an einigen Stellen hat die KI übernommen, ohne dass du es so entschieden hast.' },
      { h: 'Du hast viel abgegeben.', hollow: 'viel abgegeben.', p: 'Schreiben, Prüfen, Entscheiden und Denken hast du inzwischen oft der KI überlassen. Das liegt nicht an Faulheit, sondern an der Menge.' },
    ],
    scaleLeft: 'bleibt bei dir',
    scaleRight: 'abgegeben',
    whereLabel: 'Am deutlichsten bei',
    stepLabel: 'Ein erster Schritt',
    arvemoEyebrow: 'Unser Werkzeug gegen die Drift',
    arvemo: 'Arvemo verdichtet, was deine Agenten liefern, auf das, was du prüfen und entscheiden musst.',
    arvemoCta: 'Für die Beta eintragen',
    arvemoStoreCta: 'Im App Store laden',
    privacy: 'Deine Antworten bleiben in deinem Browser.',
    again: 'Noch einmal',
    laws: 'Die drei Regeln lesen',
  },
};

const en: CheckCopy = {
  title: 'Drift Check',
  description: 'Sixteen questions about what you hand to AI and what stays with you.',
  ogImage: '/og-check-en.png',
  ogImageAlt: 'Drift Check by Slow Intelligence: “What are you already handing to AI without noticing?” in front of a dark faceted room.',
  intro: {
    eyebrow: 'Drift Check',
    h1: 'What are you already handing to AI without noticing?',
    h1Hollow: 'without noticing',
    lead: 'Sixteen questions about your working day with AI. At the end you see where you are in charge and where you are drifting.',
    by: 'A check by Slow Intelligence',
    time: 'Takes about three minutes',
    start: 'Start',
  },
  dims: [
    {
      key: 'voice',
      name: 'Voice',
      practice: 'Write the first draft yourself whenever your name goes under it. Let AI review it afterwards, not write it for you.',
    },
    {
      key: 'judgment',
      name: 'Judgment',
      practice: 'Take one claim from every summary and find it in the source. One is enough, but every time.',
    },
    {
      key: 'autonomy',
      name: 'Self-determination',
      practice: 'Make up your own mind before you ask AI for its recommendation. Then you compare two opinions instead of adopting one.',
    },
    {
      key: 'imagination',
      name: 'Imagination',
      practice: 'Write down your own ideas first. Then tell AI about them and let it challenge you, instead of asking it for ideas.',
    },
    {
      key: 'depth',
      name: 'Depth',
      practice: 'Every week, read one text that matters for your work in full, without a summary.',
    },
    {
      key: 'overview',
      name: 'Overview',
      practice: 'Do not let anything be delivered that you cannot read. Tell the agent beforehand how long the result may be.',
    },
  ],
  questions: [
    { dim: 0, q: 'An important email is due. How does it get written?', a: ['I write it myself. At most, AI reads it over.', 'AI drafts it and I rewrite until it sounds like me.', 'AI writes it, I skim it and send.'] },
    { dim: 1, q: 'AI does something for you that you know nothing about. So you cannot judge whether the result is right. What do you do?', a: ['I do not accept it unchecked. I bring in someone who can judge it, or I learn enough to do so.', 'I accept it, but only if a mistake would cost little.', 'I accept it. It looks good, and AI will know.'] },
    { dim: 5, q: 'Have you ever waved something through because it was too long to read?', a: ['No. If it is too long, I have it shortened or take the time.', 'Yes, now and then, when it did not matter much.', 'Yes, regularly. I cannot handle the volume any other way.'] },
    { dim: 3, q: 'You need ideas for something new. Where do they come from?', a: ['I develop my own ideas first. Then I tell AI about them and let it challenge me.', 'AI suggests ideas. I develop them further.', 'AI suggests ideas. I pick one.'] },
    { dim: 1, q: 'An AI summary contains a figure you want to rely on. Who checks it?', a: ['I do. I find the passage in the source.', 'AI does. I ask where the figure comes from and trust the answer.', 'Nobody. I use the figure.'] },
    { dim: 2, q: 'You start working with AI with a clear goal. Where do you end up?', a: ['At my goal. I bring AI back when it wanders.', 'Close to it. I picked up some of its suggestions along the way.', 'Somewhere else. In the end, what AI suggested got made.'] },
    { dim: 4, q: 'Have you ever accepted something from AI that you no longer really understood yourself?', a: ['No. I do not accept what I do not understand.', 'Yes, but I had it explained to me afterwards.', 'Yes. I thought: it will be fine.'] },
    { dim: 0, q: 'You reread a text AI wrote for you a few weeks ago. How does it feel?', a: ['It sounds like me. I had reworked it thoroughly.', 'It is fine, but it is not how I would say it.', 'I do not recognise myself in it.'] },
    { dim: 2, q: 'Your agent presents a plan with twelve steps. Who decides what happens?', a: ['I go through the plan and change what does not fit my goal. Then the agent works.', 'I check the first steps. The agent decides the rest.', 'The agent plans and starts. I click accept.'] },
    { dim: 5, q: 'How much do you have running with AI at the same time?', a: ['As much as I can keep track of.', 'More than is good for me, but I mostly keep up.', 'I no longer know exactly what is running.'] },
    { dim: 1, q: 'Have you ever got into trouble because something from AI was wrong?', a: ['No. I check before anything goes out.', 'Yes, once. I have checked more carefully since.', 'Yes, more than once.'] },
    { dim: 3, q: 'AI is down for a day and you have to come up with something new today. What happens?', a: ['I work the way I used to.', 'I manage, but it is harder than it used to be.', 'I wait until it is back.'] },
    { dim: 4, q: 'A long text lands on your desk and it matters for your work: a contract, a study, a concept. Who reads it?', a: ['I read it myself. At most, AI answers my questions about it.', 'AI summarises it. I read the important parts myself.', 'AI summarises it. I read only the summary.'] },
    { dim: 1, q: 'AI contradicts you on something you were sure about. What do you do?', a: ['I check it myself and keep my view if it holds.', 'I become unsure and ask AI again.', 'I assume AI is right.'] },
    { dim: 2, q: 'You have to choose between three options. Who decides?', a: ['I decide. AI gives me arguments for and against each option.', 'AI recommends one. I check its reasoning and usually follow it.', 'AI recommends one. I take it.'] },
    { dim: 5, q: 'How often are you frustrated or even angry when working with AI?', a: ['Rarely. If something does not work, I do it differently or myself.', 'Again and again, mostly when it does not understand what I want.', 'Often. I notice I lose my patience.'] },
  ],
  ui: { back: 'Back', of: 'of', question: 'Question' },
  teaser: {
    nav: 'Drift Check',
    h: 'And where do you stand?',
    endH: 'What are you already handing to AI without noticing?',
    p: 'The Drift Check: sixteen questions, about three minutes.',
    cta: 'Start the Drift Check',
  },
  share: {
    button: 'Share',
    mine: ['I am in charge, says the Drift Check. And you?', 'I am drifting. And you?', 'I have handed a lot over to AI. And you?'],
    text: 'The Drift Check by Slow Intelligence: what are you already handing to AI without noticing? Sixteen questions, about three minutes.',
    mail: 'Email',
    copy: 'Copy link',
    copied: 'Link copied',
    note: 'One sentence about your result and the link to the check are shared. Your answers stay with you.',
  },
  result: {
    eyebrow: 'Your result',
    overall: [
      { h: 'You are in charge.', hollow: '', p: 'You use AI, but writing, checking, deciding and thinking stay with you. Take the check again in a few months, because the drift comes gradually.' },
      { h: 'You are drifting.', hollow: 'drifting.', p: 'You still do a lot yourself, but in some places AI has taken over without you having decided it that way.' },
      { h: 'You have handed over a lot.', hollow: 'handed over a lot.', p: 'Writing, checking, deciding and thinking now often sit with AI. That is not laziness. It is volume.' },
    ],
    scaleLeft: 'stays with you',
    scaleRight: 'handed over',
    whereLabel: 'Most clearly in',
    stepLabel: 'A first step',
    arvemoEyebrow: 'Our tool against the drift',
    arvemo: 'Arvemo condenses what your agents deliver to what you need to check and decide.',
    arvemoCta: 'Sign up for the beta',
    arvemoStoreCta: 'Get it on the App Store',
    privacy: 'Your answers stay in your browser.',
    again: 'Start again',
    laws: 'Read the three rules',
  },
};

export const checkPath = (locale: Locale): string => (locale === 'de' ? '/de/check/' : '/check/');

export const getCheckCopy = (locale: Locale): CheckCopy => (locale === 'de' ? de : en);
