/* diagram.jsx — the signature interactive "slow vs fast" comparison.
   Three visual modes selectable via Tweaks: "field" | "paths" | "type". */

const { useState: useStateD, useEffect: useEffectD, useRef: useRefD, useMemo: useMemoD } = React;

const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;

/* seeded RNG so the dot field is stable across renders */
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VERDICTS = [
  { max: 0.22, k: "Reactive", t: "Snap judgement. Pattern-matched, fast, and mostly noise." },
  { max: 0.5,  k: "Searching", t: "Signal begins to separate from noise as attention holds." },
  { max: 0.78, k: "Forming", t: "Structure emerges. The shape of a considered view appears." },
  { max: 1.01, k: "Considered", t: "A deliberate conclusion — fewer assumptions, more clarity." },
];
const verdictFor = (d) => VERDICTS.find((v) => d < v.max) || VERDICTS[3];

/* ── shared deliberation controller (intro tween + slider) ───────────────── */
function useDeliberation() {
  const [d, setD] = useStateD(0);
  const [touched, setTouched] = useStateD(false);
  const wrapRef = useRefD(null);
  const raf = useRefD(0);
  const started = useRefD(false);

  useEffectD(() => {
    const el = wrapRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setD(0.85); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now(), dur = 2600, from = 0, to = 0.86;
          let advanced = false;
          const tick = (now) => {
            advanced = true;
            const p = Math.min(1, (now - start) / dur);
            setD(lerp(from, to, easeInOut(p)));
            if (p < 1) raf.current = requestAnimationFrame(tick);
          };
          raf.current = requestAnimationFrame(tick);
          // Fallback for paused/inactive timelines where rAF never fires:
          setTimeout(() => { if (!advanced) setD(to); }, 900);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    // Hard fallback: if neither the observer nor rAF have started the intro
    // shortly after mount (paused timeline / no IO), settle on the resolved state.
    const fb = setTimeout(() => { if (!started.current) { started.current = true; setD(0.86); } }, 1100);
    return () => { io.disconnect(); cancelAnimationFrame(raf.current); clearTimeout(fb); };
  }, []);

  const onSlide = (v) => { cancelAnimationFrame(raf.current); started.current = true; setTouched(true); setD(v / 100); };
  return { d, setVal: onSlide, wrapRef, touched };
}

/* ── Mode: signal-from-noise dot field ───────────────────────────────────── */
function FieldViz({ d }) {
  const N = 54, W = 600, H = 360;
  const pts = useMemoD(() => {
    const rnd = mulberry32(20260606);
    return Array.from({ length: N }, (_, i) => {
      const t = i / (N - 1);
      const ox = 64 + t * 472;
      const oy = 300 - 232 * easeOut(t);
      return { nx: 40 + rnd() * 520, ny: 46 + rnd() * 268, ox, oy, ph: rnd() * 6.28, t };
    });
  }, []);
  const de = easeInOut(d);
  const pathD = useMemoD(() => {
    return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.ox.toFixed(1)} ${p.oy.toFixed(1)}`).join(" ");
  }, [pts]);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="viz-svg" preserveAspectRatio="xMidYMid meet">
      {/* baseline */}
      <line x1="64" y1="300" x2="536" y2="300" stroke="var(--line)" strokeWidth="1" />
      {/* the emerging "considered" path */}
      <path d={pathD} fill="none" stroke="var(--forest)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            pathLength="1" style={{ strokeDasharray: 1, strokeDashoffset: 1 - Math.max(0, d - 0.12) / 0.88, opacity: Math.max(0, d - 0.2) }} />
      {pts.map((p, i) => {
        const x = lerp(p.nx, p.ox, de);
        const y = lerp(p.ny, p.oy, de);
        const op = lerp(0.32, 0.95, de);
        const r = lerp(2.1, 2.9, de);
        const col = d > 0.55 ? "var(--forest)" : "var(--stone)";
        return (
          <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}
             style={{ transition: "transform .85s var(--ease)" }}>
            <circle r={r} fill={col} fillOpacity={op} style={{ transition: "fill .6s var(--ease), fill-opacity .6s var(--ease)" }} />
          </g>
        );
      })}
      {/* conclusion marker */}
      <g transform="translate(536 68)" style={{ opacity: Math.max(0, (d - 0.7) / 0.3), transition: "opacity .5s" }}>
        <circle r="6" fill="none" stroke="var(--forest)" strokeWidth="1.5" />
        <circle r="2.4" fill="var(--forest)" />
      </g>
    </svg>
  );
}

/* ── Mode: two paths comparison ──────────────────────────────────────────── */
function PathsViz({ d }) {
  const W = 600;
  const fast = "M 40 70 L 95 30 L 130 96 L 178 24 L 232 104 L 286 44 L 340 110 L 398 38 L 452 108 L 512 60 L 560 96";
  const slow = "M 40 250 C 150 250 180 245 250 215 S 420 150 560 150";
  const slowLen = 760;
  return (
    <svg viewBox="0 0 600 320" className="viz-svg" preserveAspectRatio="xMidYMid meet">
      <text x="40" y="20" className="viz-lane-label" fill="var(--stone)">FAST · reactive</text>
      <path d={fast} fill="none" stroke="var(--stone)" strokeWidth="1.6" strokeLinejoin="round" opacity="0.8" />
      <g style={{ opacity: 0.7 }}>
        <circle cx="560" cy="96" r="5" fill="none" stroke="var(--stone)" strokeWidth="1.4" />
        <line x1="556" y1="92" x2="564" y2="100" stroke="var(--stone)" strokeWidth="1.4" />
        <line x1="564" y1="92" x2="556" y2="100" stroke="var(--stone)" strokeWidth="1.4" />
      </g>
      <text x="40" y="195" className="viz-lane-label" fill="var(--forest)">SLOW · deliberate</text>
      <path d={slow} fill="none" stroke="var(--forest)" strokeWidth="2.4" strokeLinecap="round"
            pathLength="1" style={{ strokeDasharray: 1, strokeDashoffset: 1 - easeInOut(d) }} />
      <g transform="translate(560 150)" style={{ opacity: Math.max(0, (d - 0.82) / 0.18) }}>
        <circle r="6" fill="none" stroke="var(--forest)" strokeWidth="1.6" />
        <circle r="2.4" fill="var(--forest)" />
      </g>
      <line x1="40" y1="288" x2="560" y2="288" stroke="var(--line)" strokeWidth="1" />
      <text x="40" y="308" className="viz-axis">same question</text>
      <text x="560" y="308" className="viz-axis" textAnchor="end">a conclusion</text>
    </svg>
  );
}

/* ── Mode: typographic resolution ────────────────────────────────────────── */
function TypeViz({ d }) {
  const blur = (1 - d) * 9;
  const op = lerp(0.28, 1, d);
  const ls = (1 - d) * 0.16;
  const words = ["The", "quality", "of", "your", "thinking", "becomes", "the", "quality", "of", "your", "decisions."];
  return (
    <div className="type-viz" aria-label="The quality of your thinking becomes the quality of your decisions.">
      <p style={{ filter: `blur(${blur.toFixed(2)}px)`, opacity: op, letterSpacing: `${ls}em`,
                  transition: "filter .5s var(--ease), opacity .5s var(--ease), letter-spacing .5s var(--ease)" }}>
        {words.map((w, i) => {
          const reveal = d > (i / words.length) * 0.9;
          return <span key={i} style={{ color: reveal ? "var(--ink)" : "var(--stone)", transition: "color .5s var(--ease)" }}>{w} </span>;
        })}
      </p>
    </div>
  );
}

/* ── The full interactive panel ──────────────────────────────────────────── */
function SlowFastDiagram({ mode = "field", compact = false }) {
  const { d, setVal, wrapRef, touched } = useDeliberation();
  const v = verdictFor(d);
  const pct = Math.round(d * 100);
  const Viz = mode === "paths" ? PathsViz : mode === "type" ? TypeViz : FieldViz;

  return (
    <div className={`diagram ${compact ? "compact" : ""}`} ref={wrapRef}>
      <div className="diagram-stage">
        <Viz d={d} />
      </div>
      <div className="diagram-controls">
        <div className="dc-readout">
          <div className="dc-verdict">
            <span className="dc-state" key={v.k}>{v.k}</span>
            <span className="meta dc-pct">{pct}<span style={{ opacity: 0.5 }}>%</span> clarity</span>
          </div>
          <p className="dc-copy" key={v.t}>{v.t}</p>
        </div>
        <div className="dc-slider">
          <div className="dc-slider-labels">
            <span className="meta">Instant</span>
            <span className="meta">Deliberation</span>
            <span className="meta">Considered</span>
          </div>
          <input type="range" min="0" max="100" value={Math.round(d * 100)}
                 onChange={(e) => setVal(Number(e.target.value))}
                 aria-label="Deliberation time" className="dc-range"
                 style={{ "--fill": `${pct}%` }} />
          {!touched && <span className="dc-hint meta">Drag to slow down →</span>}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SlowFastDiagram });
