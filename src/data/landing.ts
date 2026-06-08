/**
 * All landing-page copy, lifted verbatim from the design hand-off
 * (reference_html/landing.jsx data arrays). Edit copy here, not in the markup.
 *
 * Rule arrays (`LAWS[i].rule`) alternate plain / emphasised segments: even
 * indices render as plain text, odd indices as <em> (accent). Same convention
 * the prototype used.
 */
import type { IconName } from '@/lib/icons';

export const DRIFT: { give: string; lose: string }[] = [
  { give: 'The email AI writes for you', lose: 'voice' },
  { give: 'The analysis AI performs for you', lose: 'judgment' },
  { give: 'The decisions AI recommends to you', lose: 'agency' },
  { give: 'The creativity AI generates for you', lose: 'spark' },
  { give: 'The learning AI summarizes for you', lose: 'wisdom' },
];

export const LAWS: { icon: IconName; n: string; t: string; rule: string[]; gloss: string }[] = [
  {
    icon: 'shield',
    n: '01',
    t: 'The Law of Capability',
    rule: ['Never outsource a capability you ', 'wish to keep', '.'],
    gloss:
      'If a skill matters to who you are, keep your hands on it — even when AI could do it faster.',
  },
  {
    icon: 'compass',
    n: '02',
    t: 'The Law of Intent',
    rule: ['Always know ', 'why', ' before you know ', 'how', '.'],
    gloss:
      'Purpose comes before tooling. Decide what you’re really trying to achieve, then choose the means.',
  },
  {
    icon: 'scale',
    n: '03',
    t: 'The Law of Balance',
    rule: ['For every convenience AI provides, cultivate a corresponding ', 'human strength', '.'],
    gloss:
      'Let the machine take a load off — and deliberately build the muscle that load was keeping strong.',
  },
];

export const ROLES: { icon: IconName; t: string; b: string }[] = [
  {
    icon: 'cpu',
    t: 'The Execution Engine',
    b: 'Handles your hard work — research, drafting, data, formatting. It saves you time.',
  },
  {
    icon: 'swords',
    t: 'The Sparring Partner',
    b: 'Elevates your deep work — challenging, expanding, stress-testing your thinking. It makes you sharper.',
  },
];

export const PROMPTS: { name: string; q: string }[] = [
  { name: 'The Challenge', q: 'What’s wrong with this approach?' },
  { name: 'The Alternative', q: 'Give me three completely different ways to think about this.' },
  { name: 'The Devil’s Advocate', q: 'Argue against my position.' },
  { name: 'The Connector', q: 'How does this relate to my last decision?' },
  { name: 'The Expander', q: 'What am I missing?' },
];

export const FLYWHEEL: { n: string; t: string; b: string }[] = [
  { n: '01', t: 'Better context', b: 'You curate what matters about your work into a living memory AI can use.' },
  { n: '02', t: 'Better automation', b: 'With that context, AI handles more of your hard work — and handles it well.' },
  { n: '03', t: 'More deep work', b: 'The hours you reclaim go to the strategic, creative thinking only you can do.' },
  { n: '04', t: 'Better outcomes', b: 'Deeper work yields sharper insight — which becomes richer context. The loop tightens.' },
];

export const HUMAN: { ai: string; v: string; s: string }[] = [
  { ai: 'predicts', v: 'choose', s: 'It forecasts what is likely. Which future to pursue — and what it costs — is yours.' },
  { ai: 'processes', v: 'understand', s: 'It maps correlations at scale. Meaning is yours to make.' },
  { ai: 'generates', v: 'create', s: 'It recombines what already exists. The original spark stays human.' },
  { ai: 'links data', v: 'connect', s: 'Trust, empathy and relationship can’t be modelled — only lived.' },
  { ai: 'optimizes', v: 'grow', s: 'It refines toward a fixed goal. Only you can become someone new.' },
];

export interface Scenario {
  id: string;
  icon: IconName;
  name: string;
  drift: string[];
  ai: string[];
  you: string[];
  out: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'email',
    icon: 'mail',
    name: 'Email',
    drift: [
      'You skim meandering threads for the actual ask',
      'You rebuild context from scattered replies',
      'You send replies that sound professional but generic',
    ],
    ai: [
      'Summaries sorted by decision / steering / FYI',
      'Context pulled from past mail & docs',
      'First drafts in your voice',
    ],
    you: [
      '5 min to scan what actually matters',
      '20 min on the real issue and your angle',
      '5 min to add nuance and empathy',
    ],
    out: '1 hour → 30 minutes — and far more strategic.',
  },
  {
    id: 'meetings',
    icon: 'users',
    name: 'Meetings',
    drift: [
      'Note-taking marathons where no one really listens',
      'Information downloads instead of thinking',
      'Decisions rushed, then half-remembered',
    ],
    ai: ['Live transcription & real-time summary', 'Key points, decisions, open questions', 'Draft action items'],
    you: [
      '10 min setting the intent up front',
      'Present for the discussion, not the notes',
      'Own the decision log yourself',
    ],
    out: 'Meetings become thinking spaces you actually remember.',
  },
  {
    id: 'content',
    icon: 'pen-line',
    name: 'Content',
    drift: [
      'AI-generated slop with no originality',
      'Editing marathons polishing the machine’s work',
      'SEO-shaped pieces with no soul',
    ],
    ai: ['Research and sources', 'A rough first structure', 'Grammar, formatting, basic SEO'],
    you: ['Human-only idea generation', 'The insight only you can see', 'Your voice, stories and framing'],
    out: 'Your voice intact — faster and better. The 60/40 rule.',
  },
  {
    id: 'data',
    icon: 'bar-chart-3',
    name: 'Data & reporting',
    drift: [
      'Report factories no one reads',
      'Numbers crunched without insight',
      'Dashboards that obscure more than they reveal',
    ],
    ai: ['Collects and cleans the data', 'Runs the calculations', 'Drafts reports, updates dashboards'],
    you: ['Spot what actually matters', 'Tell the story behind the numbers', 'Recommend the decision'],
    out: 'Save 10–15 hrs/week. Reports that tell a story. The 70/30 rule.',
  },
  {
    id: 'strategy',
    icon: 'compass',
    name: 'Strategy',
    drift: [
      'Data-rich but insight-poor',
      'Options generated, but no judgment applied',
      'Conclusions that are generic and safe',
    ],
    ai: ['Gathers market & competitive data', 'Generates possible directions', 'Models scenarios and outcomes'],
    you: [
      'Synthesize what the data is saying',
      'Decide with data and wisdom',
      'Weigh 2nd- and 3rd-order effects',
    ],
    out: 'Strategy that’s uniquely yours. You see around corners.',
  },
];

export const GUIDE_INCL: string[] = [
  'The Drift & the Three Laws',
  'The Great Inversion, step by step',
  '5 work-scenario playbooks',
  'The Sparring Partner prompt library',
  'Daily, weekly & annual rituals',
  'The 30-Day Challenge & self-audit',
];

export const GUIDE_OUTCOMES: { icon: IconName; t: string; s: string }[] = [
  { icon: 'repeat', t: 'Invert your week', s: 'toward the deep work only you can do' },
  { icon: 'trending-up', t: 'Reclaim 10–15 hours', s: 'and the judgment you were quietly outsourcing' },
  { icon: 'swords', t: 'Spar, don’t outsource', s: 'a daily practice that makes you sharper, not lazier' },
];
