/* shared.jsx — brand mark, nav, footer, scroll-reveal, small atoms */

const { useState, useEffect, useRef, useCallback } = React;

/* ── Brand mark: concentric "ripple" — a slow, deliberate motif ──────────── */
function BrandMark({ size = 30, color = "var(--forest)" }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true"
         style={{ width: size, height: size }}>
      <circle cx="16" cy="16" r="14.5" stroke={color} strokeOpacity="0.28" strokeWidth="1" />
      <circle cx="16" cy="16" r="9.5" stroke={color} strokeOpacity="0.5" strokeWidth="1" />
      <path d="M16 16 m -5 0 a 5 5 0 1 1 10 0" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="16" r="2.4" fill={color} />
    </svg>
  );
}

function Brand({ stacked = false, onClick }) {
  return (
    <a href="#/" className="brand" onClick={onClick} aria-label="Slow Intelligence home">
      <BrandMark />
      <span className="brand-name">Slow Intelligence<small>Mindful cognition</small></span>
    </a>
  );
}

/* ── Scroll reveal ───────────────────────────────────────────────────────── */
let _revealArmed = false;
function armReveal() {
  if (_revealArmed) return;
  _revealArmed = true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return; // leave everything visible
  document.documentElement.classList.add("js");
  // Detect a paused/inactive timeline (e.g. background tab, headless capture):
  // if the timeline doesn't advance, force all reveals visible so nothing stays hidden.
  const t0 = document.timeline ? document.timeline.currentTime : 0;
  setTimeout(() => {
    const t1 = document.timeline ? document.timeline.currentTime : 1;
    if (t1 === t0) document.documentElement.classList.add("no-anim");
  }, 650);
}

function useReveal() {
  useEffect(() => {
    armReveal();
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  });
}

function Reveal({ children, delay = 0, as = "div", className = "", style = {} }) {
  const Tag = as;
  return <Tag className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>{children}</Tag>;
}

/* ── Atoms ───────────────────────────────────────────────────────────────── */
function Eyebrow({ children, plain }) {
  return <span className={`eyebrow ${plain ? "plain" : ""}`}>{children}</span>;
}

function ArrowLink({ children, href = "#", onClick, light }) {
  return (
    <a href={href} onClick={onClick} className="arrow-link" style={light ? { color: "var(--sage)" } : null}>
      {children}<i className="ico" data-lucide="arrow-right"></i>
    </a>
  );
}

function Chip({ children, dot }) {
  return <span className="chip">{dot && <span className="chip-dot" style={{ background: dot }}></span>}{children}</span>;
}

function Stat({ num, unit, label }) {
  return (
    <div className="stack" style={{ gap: 10 }}>
      <div className="stat-num">{num}{unit && <span className="unit">{unit}</span>}</div>
      <div className="meta" style={{ maxWidth: 220, lineHeight: 1.5 }}>{label}</div>
    </div>
  );
}

/* ── Navigation ──────────────────────────────────────────────────────────── */
const NAV = [
  { label: "Home", href: "#/" },
  { label: "About", href: "#/about" },
  { label: "Services", href: "#/services" },
  { label: "Resources", href: "#/resources" },
  { label: "Contact", href: "#/contact" },
];

function Nav({ route, navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [route]);

  const go = (href) => (e) => { e.preventDefault(); navigate(href); };

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-inner">
        <Brand onClick={go("#/")} />
        <div className="nav-links desktop">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={go(n.href)}
               className={`nav-link ${route === n.href ? "active" : ""}`}>{n.label}</a>
          ))}
          <a href="#/contact" onClick={go("#/contact")} className="btn btn-primary nav-cta">Start a conversation</a>
        </div>
        <button className="nav-burger" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          <i data-lucide={open ? "x" : "menu"} style={{ width: 22, height: 22 }}></i>
        </button>
      </div>
      {open && (
        <div className="nav-mobile">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={go(n.href)}
               className={`nav-mobile-link ${route === n.href ? "active" : ""}`}>{n.label}</a>
          ))}
          <a href="#/contact" onClick={go("#/contact")} className="btn btn-primary" style={{ marginTop: 8 }}>Start a conversation</a>
        </div>
      )}
    </nav>
  );
}

/* ── Footer ──────────────────────────────────────────────────────────────── */
function Footer({ navigate }) {
  const go = (href) => (e) => { e.preventDefault(); navigate(href); };
  const year = 2026;
  return (
    <footer className="footer">
      <div className="wrap" style={{ paddingBlock: "80px 40px" }}>
        <div className="footer-grid">
          <div className="footer-col">
            <a href="#/" onClick={go("#/")} className="brand" style={{ color: "var(--ink-on-dark)" }}>
              <BrandMark color="#94c29d" />
              <span className="brand-name">Slow Intelligence</span>
            </a>
            <p className="body-sm" style={{ color: "color-mix(in srgb, var(--ink-on-dark) 66%, transparent)", maxWidth: 320, marginTop: 22, lineHeight: 1.6 }}>
              A practice and consultancy for deliberate thinking. We help people and
              organisations make fewer, better decisions.
            </p>
            <div className="meta" style={{ marginTop: 26, color: "var(--stone)" }}>Berlin · Remote · Worldwide</div>
          </div>
          <div className="footer-col">
            <h5>Explore</h5>
            <ul>
              <li><a href="#/about" onClick={go("#/about")}>About</a></li>
              <li><a href="#/services" onClick={go("#/services")}>Services</a></li>
              <li><a href="#/resources" onClick={go("#/resources")}>Resources</a></li>
              <li><a href="#/contact" onClick={go("#/contact")}>Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Practice</h5>
            <ul>
              <li><a href="#/services" onClick={go("#/services")}>Workshops</a></li>
              <li><a href="#/services" onClick={go("#/services")}>Coaching</a></li>
              <li><a href="#/services" onClick={go("#/services")}>Advisory</a></li>
              <li><a href="#/resources" onClick={go("#/resources")}>Research notes</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>The slow letter</h5>
            <p className="body-sm" style={{ color: "color-mix(in srgb, var(--ink-on-dark) 66%, transparent)", marginBottom: 16, lineHeight: 1.6 }}>
              One considered essay each month. No noise.
            </p>
            <form className="foot-sub" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="you@work.com" aria-label="Email" />
              <button type="submit" aria-label="Subscribe"><i data-lucide="arrow-right" style={{ width: 16, height: 16 }}></i></button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="meta" style={{ color: "var(--stone)" }}>© {year} Slow Intelligence</span>
          <div className="row" style={{ gap: 24 }}>
            <a href="#/" onClick={(e) => e.preventDefault()} className="meta" style={{ color: "var(--stone)" }}>Privacy</a>
            <a href="#/" onClick={(e) => e.preventDefault()} className="meta" style={{ color: "var(--stone)" }}>Terms</a>
            <a href="#/" onClick={(e) => e.preventDefault()} className="meta" style={{ color: "var(--stone)" }}>LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { BrandMark, Brand, useReveal, Reveal, Eyebrow, ArrowLink, Chip, Stat, Nav, Footer, NAV, PageHeader, ClosingCTA, FAQItem });

/* ── Inner-page header ───────────────────────────────────────────────────── */
function PageHeader({ eyebrow, title, lead, meta }) {
  return (
    <header className="page-header">
      <div className="wrap">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="page-header-title">{title}</h1>
        {lead && <p className="lead page-header-lead">{lead}</p>}
        {meta && <div className="page-header-meta meta">{meta}</div>}
      </div>
    </header>
  );
}

/* ── Reusable closing CTA band ───────────────────────────────────────────── */
function ClosingCTA({ navigate, eyebrow = "Start slowly", title, body, cta = "Start a conversation", to = "#/contact" }) {
  const go = (h) => (e) => { e.preventDefault(); navigate(h); };
  return (
    <section className="cta-band">
      <div className="wrap cta-inner">
        <div className="cta-copy">
          <Eyebrow plain>{eyebrow}</Eyebrow>
          <h2 className="on-dark" style={{ marginTop: 18, maxWidth: 640 }}>{title}</h2>
          {body && <p className="lead" style={{ marginTop: 20, maxWidth: 520, color: "color-mix(in srgb, var(--ink-on-dark) 76%, transparent)" }}>{body}</p>}
        </div>
        <div className="cta-actions">
          <a href={to} onClick={go(to)} className="btn btn-on-dark btn-lg">{cta}<i className="ico" data-lucide="arrow-right"></i></a>
          <span className="meta" style={{ color: "var(--stone)" }}>Typically a reply within two days.</span>
        </div>
      </div>
    </section>
  );
}

/* ── FAQ accordion item ──────────────────────────────────────────────────── */
function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button className="faq-q" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>{q}</span>
        <i data-lucide={open ? "minus" : "plus"} className="faq-icon"></i>
      </button>
      <div className="faq-a" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
        <div className="faq-a-inner"><p className="body-sm">{a}</p></div>
      </div>
    </div>
  );
}

Object.assign(window, { PageHeader, ClosingCTA, FAQItem });
