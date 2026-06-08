/* landing.jsx — Slow Intelligence: single-page narrative teaser for the
   whitepaper "How to Use AI to Become More of Who You Are, Not Less"
   by Sebastian Kuepers. Dark, scroll-told, lead-gen → guide download. */

const { useState: useS, useEffect: useE, useRef: useR } = React;

/* local helpers (diagram internals are module-scoped) */
const _easeOut = (t) => 1 - Math.pow(1 - t, 3);
function _rng(seed) { return function () { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ── Scroll progress + read affordance ───────────────────────────────────── */
function TopChrome({ scrollTo }) {
  const [p, setP] = useS(0);
  const [solid, setSolid] = useS(false);
  useE(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? (h.scrollTop || window.scrollY) / max : 0);
      setSolid((h.scrollTop || window.scrollY) > window.innerHeight * 0.7);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <React.Fragment>
      <div className="progress" style={{ width: `${(p * 100).toFixed(2)}%` }}></div>
      <div className={`topbar ${solid ? "solid" : ""}`}>
        <a href="#top" className="topbrand" onClick={(e) => { e.preventDefault(); scrollTo("top"); }}>
          <BrandMark color="var(--accent)" size={26} />
          <span className="name">Slow Intelligence</span>
        </a>
        <a href="#guide" className="topcta" onClick={(e) => { e.preventDefault(); scrollTo("guide"); }}>
          Get the guide<i className="ico" data-lucide="arrow-down"></i>
        </a>
      </div>
    </React.Fragment>
  );
}

/* ── Ambient hero field (decorative, static, robust) ─────────────────────── */
function HeroField() {
  const N = 60, W = 1200, H = 560;
  const rnd = _rng(424242);
  const pts = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    pts.push({ nx: rnd() * W, ny: 60 + rnd() * (H - 120), ox: 60 + t * (W - 120), oy: H - 80 - (H - 200) * _easeOut(t), o: 0.18 + 0.5 * t });
  }
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.ox.toFixed(0)} ${p.oy.toFixed(0)}`).join(" ");
  return (
    <svg className="hero-field" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d={path} fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.32" />
      {pts.map((p, i) => {
        const mix = 0.55 + 0.4 * (i / N);
        const x = p.nx + (p.ox - p.nx) * mix, y = p.ny + (p.oy - p.ny) * mix;
        return <circle key={i} cx={x} cy={y} r={1.6 + p.o * 1.4} fill="var(--accent)" fillOpacity={p.o * 0.5} />;
      })}
    </svg>
  );
}

function Hero({ scrollTo }) {
  return (
    <section className="hero" id="top">
      <div className="hero-bg"><div className="hero-glow"></div><HeroField /></div>
      <div className="wrap hero-inner">
        <Eyebrow>A manifesto &amp; field guide</Eyebrow>
        <h1 style={{ marginTop: 26 }}>Use AI to become <span className="italic fg-accent">more</span> of who you are. Not less.</h1>
        <p className="lead hero-sub">
          AI can do the thinking for you — and quietly leave you less capable. Slow Intelligence is the
          deliberate practice of using AI to think <span className="fg-ink italic">with</span> you instead:
          a framework for thriving in the age of AI without losing what makes you you.
        </p>
        <div className="hero-actions">
          <a href="#guide" className="btn btn-primary btn-lg" onClick={(e) => { e.preventDefault(); scrollTo("guide"); }}>
            Download the field guide<i className="ico" data-lucide="arrow-down"></i>
          </a>
          <a href="#drift" className="btn btn-ghost btn-lg" onClick={(e) => { e.preventDefault(); scrollTo("drift"); }}>
            Read the philosophy
          </a>
        </div>
        <div className="hero-author">
          <span className="hero-author-dot"></span>
          By <strong>Sebastian Kuepers</strong> · 40 years at the intersection of technology and human potential
        </div>
      </div>
      <div className="hero-scroll">
        <span className="meta">SCROLL</span>
        <span className="scroll-dot"></span>
      </div>
    </section>
  );
}

/* ── The Drift — the five quiet losses ───────────────────────────────────── */
const DRIFT = [
  { give: "The email AI writes for you", lose: "voice" },
  { give: "The analysis AI performs for you", lose: "judgment" },
  { give: "The decisions AI recommends to you", lose: "agency" },
  { give: "The creativity AI generates for you", lose: "spark" },
  { give: "The learning AI summarizes for you", lose: "wisdom" },
];

function Drift() {
  return (
    <section className="section-pad drift" id="drift">
      <div className="wrap">
        <div className="reveal maxw-read">
          <Eyebrow>The Drift</Eyebrow>
          <h2 style={{ marginTop: 22 }}>
            The tools meant to liberate us are quietly making us <span className="fg-accent">less capable.</span>
          </h2>
          <p className="body" style={{ marginTop: 22 }}>
            It happens one convenient hand-off at a time. Each feels harmless. Together, they are the slow
            erosion of who you are at work — what the guide calls the Drift.
          </p>
        </div>
        <div className="drift-list">
          {DRIFT.map((d, i) => (
            <Reveal key={i} delay={i * 60} className="drift-row">
              <div className="drift-give">{d.give}</div>
              <div className="drift-arrow"><i data-lucide="arrow-right"></i></div>
              <div className="drift-lose">you lose your <em>{d.lose}</em>.</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Premise: for vs with + the diagram ──────────────────────────────────── */
function Premise({ tweaks }) {
  return (
    <section className="section-pad" id="premise">
      <div className="wrap">
        <div className="reveal maxw-read">
          <Eyebrow>The premise</Eyebrow>
          <h2 style={{ marginTop: 22 }}>One small word changes everything: <span className="fg-accent">for</span>, or <span className="fg-accent">with</span>.</h2>
          <p className="body" style={{ marginTop: 22 }}>
            Slow Intelligence is not anti-AI. It's pro-human. The whole framework turns on how you let the
            machine work — and which version of yourself that creates.
          </p>
        </div>

        <div className="forwith reveal">
          <div className="fw2 drift">
            <span className="tag">The Drift</span>
            <h3 style={{ marginTop: 14 }}>AI does your work <em>for</em> you.</h3>
            <p className="gloss">You move faster today and grow weaker over time. The convenience compounds — against you.</p>
          </div>
          <div className="fw2 si">
            <span className="tag">Slow Intelligence</span>
            <h3 style={{ marginTop: 14 }}>AI does your work <em>with</em> you.</h3>
            <p className="gloss">It carries the load while you do the thinking only you can do. The capability compounds — for you.</p>
          </div>
        </div>

        <div className="premise-diagram">
          <div className="reveal">
            <span className="meta" style={{ color: "var(--accent)" }}>FIG. 01 — SPEED FINDS NOISE. JUDGMENT FINDS SIGNAL.</span>
            <h3 style={{ marginTop: 18, maxWidth: "16ch" }}>The slower you let the thinking go, the clearer the signal becomes.</h3>
            <p className="body" style={{ marginTop: 18, maxWidth: "42ch" }}>
              Drag the control. Fast, unexamined delegation leaves you with scattered noise; deliberate
              human judgment resolves it into something you can stand behind.
            </p>
          </div>
          <div className="reveal">
            <SlowFastDiagram mode={tweaks.slowVisual} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Author pull-quote ───────────────────────────────────────────────────── */
function AuthorQuote() {
  return (
    <section className="section-pad-sm aquote">
      <div className="wrap">
        <div className="aquote-inner reveal">
          <span className="aquote-mark">“</span>
          <p className="aquote-text">
            The most valuable technology you have is your <em>own mind.</em> Everything else should
            serve it — not replace it.
          </p>
          <div className="aquote-by">
            <span className="aquote-portrait"><i data-lucide="user"></i></span>
            <div>
              <div className="aquote-name">Sebastian Kuepers</div>
              <div className="meta">Author, Slow Intelligence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── The Three Laws ──────────────────────────────────────────────────────── */
const LAWS = [
  { icon: "shield", n: "01", t: "The Law of Capability", rule: ["Never outsource a capability you ", "wish to keep", "."], gloss: "If a skill matters to who you are, keep your hands on it — even when AI could do it faster." },
  { icon: "compass", n: "02", t: "The Law of Intent", rule: ["Always know ", "why", " before you know ", "how", "."], gloss: "Purpose comes before tooling. Decide what you're really trying to achieve, then choose the means." },
  { icon: "scale", n: "03", t: "The Law of Balance", rule: ["For every convenience AI provides, cultivate a corresponding ", "human strength", "."], gloss: "Let the machine take a load off — and deliberately build the muscle that load was keeping strong." },
];

function Laws() {
  return (
    <section className="section-pad laws" id="laws">
      <div className="wrap">
        <div className="reveal maxw-read">
          <Eyebrow>The three laws</Eyebrow>
          <h2 style={{ marginTop: 22 }}>Three rules keep you on the right side of the line.</h2>
          <p className="body" style={{ marginTop: 22 }}>
            Simple enough to remember in the moment you reach for a tool — which is exactly when they matter.
          </p>
        </div>
        <div className="laws-grid">
          {LAWS.map((l, i) => (
            <Reveal key={l.n} delay={i * 80} className="law">
              <div className="law-top">
                <div className="law-icon"><i data-lucide={l.icon}></i></div>
                <span className="law-n">{l.n}</span>
              </div>
              <h4 className="meta" style={{ color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{l.t}</h4>
              <div className="law-rule">
                {l.rule.map((part, k) => (k % 2 === 1 ? <em key={k}>{part}</em> : <React.Fragment key={k}>{part}</React.Fragment>))}
              </div>
              <p className="law-gloss">{l.gloss}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── The Great Inversion ─────────────────────────────────────────────────── */
function InvBar({ title, sub, hard, deep, badge }) {
  return (
    <div className="inv-bar reveal">
      <div className="inv-bar-head">
        <span className="inv-bar-title">{title} <span className="meta" style={{ marginLeft: 8 }}>{sub}</span></span>
        {badge && <span className="inv-badge">{badge}</span>}
      </div>
      <div className="inv-track">
        <div className="inv-seg hard" style={{ "--w": `${hard}%` }}><span>{hard}% Hard work</span></div>
        <div className="inv-seg deep" style={{ "--w": `${deep}%` }}><span>{deep}% Deep work</span></div>
      </div>
    </div>
  );
}

function Inversion() {
  return (
    <section className="section-pad inversion" id="inversion">
      <div className="wrap">
        <div className="reveal maxw-read">
          <Eyebrow>The great inversion</Eyebrow>
          <h2 style={{ marginTop: 22 }}>Flip the ratio. Spend your best hours on your best work.</h2>
          <p className="body" style={{ marginTop: 22 }}>
            Most knowledge work is <strong style={{ color: "var(--ink)", fontWeight: 600 }}>hard work</strong> —
            processing, drafting, formatting — and almost none is <strong style={{ color: "var(--ink)", fontWeight: 600 }}>deep
            work</strong>: the strategic, creative thinking only you can do. Slow Intelligence hands the hard
            work to AI and inverts the day.
          </p>
        </div>
        <div className="inv-bars">
          <InvBar title="Most knowledge work today" sub="exhausting, low-value" hard={80} deep={20} />
          <div className="inv-flip"><i data-lucide="arrow-down"></i><span className="meta">INVERT</span></div>
          <InvBar title="With Slow Intelligence" sub="energizing, high-value" hard={20} deep={80} badge="Drift: 0%" />
        </div>
        <div className="inv-legend reveal">
          <div className="inv-leg"><span className="sw deep"></span><div><span className="lbl">Deep work</span> <span className="desc">Creative, strategic, human-only — where 10× value is made.</span></div></div>
          <div className="inv-leg"><span className="sw hard"></span><div><span className="lbl">Hard work</span> <span className="desc">Routine cognition. Necessary, but AI-assistable.</span></div></div>
          <div className="inv-leg"><span className="sw drift"></span><div><span className="lbl">Drift</span> <span className="desc">Distraction and autopilot. Eliminated, ruthlessly.</span></div></div>
        </div>
        <div className="inv-payoff reveal">
          <div className="inv-stat"><span className="inv-stat-num">10–15<span className="u">hrs</span></span><span className="inv-stat-lbl">handed back to deep work every week</span></div>
          <div className="inv-stat"><span className="inv-stat-num">10<span className="u">×</span></span><span className="inv-stat-lbl">more value per hour of deep work than hard work</span></div>
          <div className="inv-stat"><span className="inv-stat-num">1<span className="u">day</span></span><span className="inv-stat-lbl">is all it takes to feel the difference in your calendar</span></div>
        </div>
      </div>
    </section>
  );
}

/* ── The Sparring Partner ────────────────────────────────────────────────── */
const ROLES = [
  { icon: "cpu", t: "The Execution Engine", b: "Handles your hard work — research, drafting, data, formatting. It saves you time." },
  { icon: "swords", t: "The Sparring Partner", b: "Elevates your deep work — challenging, expanding, stress-testing your thinking. It makes you sharper." },
];
const PROMPTS = [
  { name: "The Challenge", q: "What's wrong with this approach?" },
  { name: "The Alternative", q: "Give me three completely different ways to think about this." },
  { name: "The Devil's Advocate", q: "Argue against my position." },
  { name: "The Connector", q: "How does this relate to my last decision?" },
  { name: "The Expander", q: "What am I missing?" },
];

function Sparring() {
  return (
    <section className="section-pad sparring" id="method">
      <div className="wrap">
        <div className="reveal maxw-read">
          <Eyebrow>The method</Eyebrow>
          <h2 style={{ marginTop: 22 }}>Stop using AI. Start sparring with it.</h2>
          <p className="body" style={{ marginTop: 22 }}>
            AI plays two roles. Most people only ever use the first. The second is where you actually get better.
          </p>
        </div>
        <div className="spar-roles reveal">
          {ROLES.map((r) => (
            <div className="spar-role" key={r.t}>
              <div className="spar-role-icon"><i data-lucide={r.icon}></i></div>
              <div><h3 className="spar-role-t">{r.t}</h3><p className="body-sm" style={{ marginTop: 8 }}>{r.b}</p></div>
            </div>
          ))}
        </div>
        <div className="spar-head reveal">
          <span className="meta" style={{ color: "var(--accent)" }}>FIVE PROMPTS THAT TURN A GENERATOR INTO A THINKING PARTNER</span>
        </div>
        <div className="spar-grid">
          {PROMPTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 50} className="spar-card">
              <span className="spar-name">{p.name}</span>
              <p className="spar-quote">“{p.q}”</p>
            </Reveal>
          ))}
          <div className="spar-card spar-card-cta">
            <p className="body-sm" style={{ color: "var(--ink-2)" }}>The full sparring playbook — with the back-and-forth loop that gets you to a breakthrough — is in the guide.</p>
            <a href="#guide" className="arrow-link" onClick={(e) => { e.preventDefault(); document.getElementById("guide").scrollIntoView({ behavior: "smooth" }); }}>Get the playbook<i className="ico" data-lucide="arrow-right"></i></a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── The Flywheel ────────────────────────────────────────────────────────── */
const FLYWHEEL = [
  { n: "01", t: "Better context", b: "You curate what matters about your work into a living memory AI can use." },
  { n: "02", t: "Better automation", b: "With that context, AI handles more of your hard work — and handles it well." },
  { n: "03", t: "More deep work", b: "The hours you reclaim go to the strategic, creative thinking only you can do." },
  { n: "04", t: "Better outcomes", b: "Deeper work yields sharper insight — which becomes richer context. The loop tightens." },
];

function FlywheelRing() {
  // 4 nodes at top/right/bottom/left; clockwise arrowed arcs between them
  const cx = 150, cy = 150, r = 110;
  const ang = [-90, 0, 90, 180]; // node angles (deg)
  const pt = (a, rad = r) => [cx + rad * Math.cos(a * Math.PI / 180), cy + rad * Math.sin(a * Math.PI / 180)];
  const arc = (a0, a1) => {
    const g = 22; // gap near nodes
    const s = pt(a0 + g), e = pt(a1 - g);
    return `M ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${r} ${r} 0 0 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
  };
  const seg = [[-90, 0], [0, 90], [90, 180], [180, 270]];
  return (
    <svg viewBox="0 0 300 300" className="fly-svg" aria-hidden="true">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 6" />
      {seg.map(([a0, a1], i) => (
        <g key={i}>
          <path d={arc(a0, a1)} fill="none" stroke="var(--accent)" strokeWidth="2" strokeOpacity="0.55" />
        </g>
      ))}
      {/* arrowheads at end of each arc (clockwise) */}
      {ang.map((a, i) => {
        const [x, y] = pt(a - 24);
        return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a + 66})`}>
          <path d="M -4 -4 L 4 0 L -4 4 Z" fill="var(--accent)" />
        </g>;
      })}
      {ang.map((a, i) => {
        const [x, y] = pt(a);
        return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
          <circle r="17" fill="var(--bg-1)" stroke="var(--accent)" strokeWidth="1.5" />
          <text textAnchor="middle" dy="4.5" fontFamily="var(--mono)" fontSize="12" fill="var(--accent)">{`0${i + 1}`}</text>
        </g>;
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" fontFamily="var(--mono)" fontSize="10" letterSpacing="1.5" fill="var(--ink-3)">ACCELERATES</text>
      <text x={cx} y={cy + 10} textAnchor="middle" fontFamily="var(--mono)" fontSize="10" letterSpacing="1.5" fill="var(--ink-3)">EACH TURN</text>
    </svg>
  );
}

function Flywheel() {
  return (
    <section className="section-pad flywheel" id="flywheel">
      <div className="wrap">
        <div className="flywheel-stage">
          <div className="fly-ring-wrap reveal"><FlywheelRing /></div>
          <div className="reveal">
            <Eyebrow>The flywheel</Eyebrow>
            <h2 style={{ marginTop: 22 }}>The payoff isn't linear. It compounds.</h2>
            <p className="body" style={{ marginTop: 20, maxWidth: "46ch" }}>
              Slow Intelligence isn't a one-time fix — it's a flywheel. Each turn makes the next one faster.
            </p>
            <ol className="fly-steps">
              {FLYWHEEL.map((s) => (
                <li key={s.n} className="fly-step">
                  <span className="fly-step-n">{s.n}</span>
                  <div><span className="fly-step-t">{s.t}</span><p className="body-sm">{s.b}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Five things only you can do ─────────────────────────────────────────── */
const HUMAN = [
  { ai: "predicts", v: "choose", s: "It forecasts what is likely. Which future to pursue — and what it costs — is yours." },
  { ai: "processes", v: "understand", s: "It maps correlations at scale. Meaning is yours to make." },
  { ai: "generates", v: "create", s: "It recombines what already exists. The original spark stays human." },
  { ai: "links data", v: "connect", s: "Trust, empathy and relationship can't be modelled — only lived." },
  { ai: "optimizes", v: "grow", s: "It refines toward a fixed goal. Only you can become someone new." },
];

function Human() {
  return (
    <section className="section-pad cant" id="human">
      <div className="wrap">
        <div className="reveal maxw-read">
          <Eyebrow>Pro-human, not anti-AI</Eyebrow>
          <h2 style={{ marginTop: 22 }}>The future belongs to what only <span className="fg-accent">you</span> can do.</h2>
          <p className="body" style={{ marginTop: 22 }}>
            Choose, understand, create, connect, grow. These don't get automated away — they get more
            valuable as everything else does.
          </p>
        </div>
        <div className="cant-list">
          {HUMAN.map((c, i) => (
            <Reveal key={i} delay={i * 60} className="cant-row">
              <span className="idx">0{i + 1}</span>
              <div>
                <div className="stmt">AI {c.ai}.<br />Only you can <em>{c.v}</em>.</div>
                <div className="sub">{c.s}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── In your week: 5 concrete work scenarios ─────────────────────────────── */
const SCENARIOS = [
  { id: "email", icon: "mail", name: "Email",
    drift: ["You skim meandering threads for the actual ask", "You rebuild context from scattered replies", "You send replies that sound professional but generic"],
    ai: ["Summaries sorted by decision / steering / FYI", "Context pulled from past mail & docs", "First drafts in your voice"],
    you: ["5 min to scan what actually matters", "20 min on the real issue and your angle", "5 min to add nuance and empathy"],
    out: "1 hour → 30 minutes — and far more strategic." },
  { id: "meetings", icon: "users", name: "Meetings",
    drift: ["Note-taking marathons where no one really listens", "Information downloads instead of thinking", "Decisions rushed, then half-remembered"],
    ai: ["Live transcription & real-time summary", "Key points, decisions, open questions", "Draft action items"],
    you: ["10 min setting the intent up front", "Present for the discussion, not the notes", "Own the decision log yourself"],
    out: "Meetings become thinking spaces you actually remember." },
  { id: "content", icon: "pen-line", name: "Content",
    drift: ["AI-generated slop with no originality", "Editing marathons polishing the machine's work", "SEO-shaped pieces with no soul"],
    ai: ["Research and sources", "A rough first structure", "Grammar, formatting, basic SEO"],
    you: ["Human-only idea generation", "The insight only you can see", "Your voice, stories and framing"],
    out: "Your voice intact — faster and better. The 60/40 rule." },
  { id: "data", icon: "bar-chart-3", name: "Data & reporting",
    drift: ["Report factories no one reads", "Numbers crunched without insight", "Dashboards that obscure more than they reveal"],
    ai: ["Collects and cleans the data", "Runs the calculations", "Drafts reports, updates dashboards"],
    you: ["Spot what actually matters", "Tell the story behind the numbers", "Recommend the decision"],
    out: "Save 10–15 hrs/week. Reports that tell a story. The 70/30 rule." },
  { id: "strategy", icon: "compass", name: "Strategy",
    drift: ["Data-rich but insight-poor", "Options generated, but no judgment applied", "Conclusions that are generic and safe"],
    ai: ["Gathers market & competitive data", "Generates possible directions", "Models scenarios and outcomes"],
    you: ["Synthesize what the data is saying", "Decide with data and wisdom", "Weigh 2nd- and 3rd-order effects"],
    out: "Strategy that's uniquely yours. You see around corners." },
];

function Scenarios() {
  const [active, setActive] = useS("email");
  useE(() => { if (window.lucide) window.lucide.createIcons(); }, [active]);
  const s = SCENARIOS.find((x) => x.id === active);
  return (
    <section className="section-pad scenarios" id="scenarios">
      <div className="wrap">
        <div className="reveal maxw-read">
          <Eyebrow>In your week</Eyebrow>
          <h2 style={{ marginTop: 22 }}>What it looks like on an actual Tuesday.</h2>
          <p className="body" style={{ marginTop: 22 }}>
            Same tools everyone already has — a completely different relationship with them. Pick a part
            of your week and see the hand-off.
          </p>
        </div>
        <div className="scn reveal">
          <div className="scn-tabs" role="tablist">
            {SCENARIOS.map((x) => (
              <button key={x.id} role="tab" aria-selected={active === x.id}
                className={`scn-tab ${active === x.id ? "active" : ""}`} onClick={() => setActive(x.id)}>
                <i data-lucide={x.icon}></i><span>{x.name}</span>
              </button>
            ))}
          </div>
          <div className="scn-panel" key={s.id}>
            <div className="scn-compare">
              <div className="scn-side drift">
                <div className="scn-side-head"><i data-lucide="circle-slash"></i><span>Without Slow Intelligence</span></div>
                <p className="scn-side-note">The Drift — you carry the load, or hand it over wholesale.</p>
                <ul className="scn-list bad">
                  {s.drift.map((d) => <li key={d}><i data-lucide="x"></i><span>{d}</span></li>)}
                </ul>
              </div>
              <div className="scn-side si">
                <div className="scn-side-head"><i data-lucide="sparkles"></i><span>With Slow Intelligence</span></div>
                <div className="scn-split">
                  <span className="scn-split-lbl"><i data-lucide="cpu"></i>AI handles the hard work</span>
                  <ul className="scn-list">{s.ai.map((a) => <li key={a}><i data-lucide="check"></i><span>{a}</span></li>)}</ul>
                </div>
                <div className="scn-split">
                  <span className="scn-split-lbl you"><i data-lucide="user"></i>You keep the deep work</span>
                  <ul className="scn-list good">{s.you.map((a) => <li key={a}><i data-lucide="check"></i><span>{a}</span></li>)}</ul>
                </div>
              </div>
            </div>
            <div className="scn-out"><span className="scn-out-lbl">The result</span><i data-lucide="arrow-right"></i><span className="scn-out-txt">{s.out}</span></div>
          </div>
        </div>
        <p className="scn-foot reveal">
          <span className="meta">Step-by-step playbooks for all five scenarios are in the guide.</span>
        </p>
      </div>
    </section>
  );
}

/* ── Guide / lead capture ────────────────────────────────────────────────── */
const GUIDE_INCL = [
  "The Drift & the Three Laws",
  "The Great Inversion, step by step",
  "5 work-scenario playbooks",
  "The Sparring Partner prompt library",
  "Daily, weekly & annual rituals",
  "The 30-Day Challenge & self-audit",
];
const GUIDE_OUTCOMES = [
  { icon: "repeat", t: "Invert your week", s: "toward the deep work only you can do" },
  { icon: "trending-up", t: "Reclaim 10–15 hours", s: "and the judgment you were quietly outsourcing" },
  { icon: "swords", t: "Spar, don't outsource", s: "a daily practice that makes you sharper, not lazier" },
];

function Guide() {
  const [email, setEmail] = useS("");
  const [done, setDone] = useS(false);
  useE(() => { if (window.lucide) window.lucide.createIcons(); }, [done]);
  const submit = (e) => { e.preventDefault(); if (/.+@.+\..+/.test(email)) setDone(true); };
  return (
    <section className="section-pad guide" id="guide">
      <div className="wrap">
        <div className="guide-intro reveal">
          <Eyebrow>Get the guide</Eyebrow>
          <h2 style={{ marginTop: 20, maxWidth: "18ch", marginInline: "auto" }}>In 30 days, rebuild how you work with AI.</h2>
          <p className="meta" style={{ marginTop: 16 }}>By Sebastian Kuepers · 40 years in technology &amp; human potential</p>
          <div className="guide-outcomes">
            {GUIDE_OUTCOMES.map((o) => (
              <div className="g-outcome" key={o.t}>
                <div className="g-outcome-icon"><i data-lucide={o.icon}></i></div>
                <div><strong>{o.t}</strong><span>{o.s}</span></div>
              </div>
            ))}
          </div>
        </div>

        <div className="guide-card reveal">
          <div className="guide-cover-wrap">
            <div className="guide-cover">
              <span className="gc-mark"><BrandMark color="var(--accent)" size={28} /></span>
              <span className="gc-eyebrow">Manifesto &amp; field guide</span>
              <span className="gc-title">Slow Intelligence</span>
              <span className="gc-tagline">How to use AI to become more of who you are, not less.</span>
              <span className="gc-sub">Sebastian Kuepers · June 2026</span>
            </div>
          </div>
          <div className="guide-body">
            <span className="guide-inside-lbl">Inside the guide</span>
            <ul className="guide-incl">
              {GUIDE_INCL.map((g) => (
                <li key={g}><i data-lucide="check"></i><span>{g}</span></li>
              ))}
            </ul>
            <div className="guide-stats">
              <span><strong>9</strong> chapters</span>
              <span><strong>5</strong> playbooks</span>
              <span><strong>6</strong> templates</span>
            </div>
            {!done ? (
              <React.Fragment>
                <form className="guide-form" onSubmit={submit}>
                  <label className="field">
                    <i data-lucide="mail"></i>
                    <input type="email" required placeholder="you@organization.com" value={email}
                      onChange={(e) => setEmail(e.target.value)} aria-label="Work email" />
                  </label>
                  <button type="submit" className="btn btn-primary btn-lg">Download the guide<i className="ico" data-lucide="arrow-down"></i></button>
                </form>
                <div className="guide-note meta"><i data-lucide="lock"></i>Free PDF. The occasional slow letter — unsubscribe anytime.</div>
              </React.Fragment>
            ) : (
              <div className="guide-success">
                <i data-lucide="check-circle"></i>
                <div><strong>Check your inbox.</strong> <span className="body-sm">We've sent the guide to {email}. It may take a slow minute to arrive.</span></div>
              </div>
            )}
          </div>
        </div>
        <div className="manifesto-strip reveal">
          <span>Humanity is not a bug to be fixed by AI — it's a feature to be celebrated.</span>
          <span>Slow Intelligence is not anti-AI. It's pro-human.</span>
        </div>
      </div>
    </section>
  );
}

function FooterMin({ scrollTo }) {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <BrandMark color="var(--accent)" size={24} />
          <span className="name">Slow Intelligence</span>
          <span className="meta" style={{ marginLeft: 8 }}>© 2026 · Sebastian Kuepers</span>
        </div>
        <div className="footer-links">
          <a href="#drift" onClick={(e) => { e.preventDefault(); scrollTo("drift"); }}>Philosophy</a>
          <a href="#method" onClick={(e) => { e.preventDefault(); scrollTo("method"); }}>The method</a>
          <a href="#guide" onClick={(e) => { e.preventDefault(); scrollTo("guide"); }}>The guide</a>
          <a href="mailto:hello@slow-intelligence.com">hello@slow-intelligence.com</a>
        </div>
      </div>
    </footer>
  );
}

/* ── Accent palettes for Tweaks ──────────────────────────────────────────── */
const ACCENTS = {
  violet:  ["#9d7bf0", "#b9a2f5", "#7a57d6"],
  indigo:  ["#7c83f5", "#a3abf8", "#5b63e0"],
  magenta: ["#c56fc8", "#dca0de", "#a850b0"],
  royal:   ["#8a5cf0", "#a886f5", "#6c3fd6"],
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useReveal();

  useE(() => {
    const a = ACCENTS[t.accent] || ACCENTS.violet;
    const r = document.documentElement;
    r.style.setProperty("--accent", a[0]);
    r.style.setProperty("--accent-2", a[1]);
    r.style.setProperty("--accent-deep", a[2]);
    r.style.setProperty("--glow", hexToGlow(a[0]));
  }, [t.accent]);

  useE(() => { if (window.lucide) window.lucide.createIcons(); });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: id === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY - 10, behavior: "smooth" });
  };

  return (
    <React.Fragment>
      <TopChrome scrollTo={scrollTo} />
      <main>
        <Hero scrollTo={scrollTo} />
        <Drift />
        <Premise tweaks={t} />
        <AuthorQuote />
        <Laws />
        <Inversion />
        <Flywheel />
        <Sparring />
        <Scenarios />
        <Human />
        <Guide />
      </main>
      <FooterMin scrollTo={scrollTo} />

      <TweaksPanel>
        <TweakSection label="Accent" />
        <TweakColor label="Colour" value={(ACCENTS[t.accent] || ACCENTS.violet)}
          options={Object.values(ACCENTS)}
          onChange={(arr) => { const k = Object.keys(ACCENTS).find((key) => ACCENTS[key][0] === arr[0]); setTweak("accent", k || "violet"); }} />
        <TweakSection label="Figure 01" />
        <TweakRadio label="Style" value={t.slowVisual}
          options={[{ value: "field", label: "Field" }, { value: "paths", label: "Paths" }, { value: "type", label: "Type" }]}
          onChange={(v) => setTweak("slowVisual", v)} />
        <p style={{ fontSize: 10.5, lineHeight: 1.5, color: "rgba(41,38,27,.55)", margin: "4px 0 0" }}>
          “Field” resolves noise into signal · “Paths” contrasts a fast and slow route · “Type” sharpens a sentence as you deliberate.
        </p>
      </TweaksPanel>
    </React.Fragment>
  );
}

function hexToGlow(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, 0.16)`;
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "violet",
  "slowVisual": "field"
}/*EDITMODE-END*/;

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
