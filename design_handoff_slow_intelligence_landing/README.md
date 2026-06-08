# Handoff: Slow Intelligence — Landing Page

## Overview
A single-page, dark-themed marketing landing page that acts as the **teaser for a downloadable whitepaper / field guide**:

> **"Slow Intelligence — How to Use AI to Become More of Who You Are, Not Less"** by **Sebastian Kuepers**.

The positioning: AI can do your thinking *for* you and quietly leave you less capable; **Slow Intelligence** is the deliberate practice of using AI to think *with* you instead. The page is a top-to-bottom narrative ("a story you read") engineered around one conversion goal: **capturing a lead via the guide download** (email submission → PDF).

It is intentionally unconventional: **no traditional navigation bar/menu** — only a minimal fixed brand mark, a scroll-progress line, and a single "Get the guide" button that fades in after the hero. Motion is restrained (gentle scroll-reveals + one interactive figure + one interactive tabbed module).

## Story arc (why the sections are ordered this way)
The page is built as a deliberate persuasion arc — keep this order and intent if you refactor:
1. **Hook** (Hero) — the promise + the author.
2. **Problem** (The Drift) — name the quiet loss the reader already feels.
3. **Reframe** (Premise: *for* vs *with*) — one word changes everything; the interactive figure makes it tangible.
4. **Authority** (Author quote) — credibility beat.
5. **Framework** (Three Laws) — the memorable rules.
6. **Payoff, quantified** (The Great Inversion) — flip hard/deep work; real numbers (10–15 hrs, 10×).
7. **Compounding** (The Flywheel) — the payoff isn't linear.
8. **Method** (The Sparring Partner) — concrete prompts; a taste of the playbook.
9. **Proof** (In your week / Scenarios) — *Without → With → result* on an actual Tuesday.
10. **Stakes/values** (Five things only you can do) — pro-human close.
11. **Offer** (The Guide) — outcome-led lead capture.

Each "reveal a little, withhold the playbook" beat points to the download. Several sections explicitly say the step-by-step version lives *in the guide*.

## About the Design Files
The files in `reference_html/` are **design references created in HTML/React-via-Babel** — a working prototype showing the intended look, copy, and behavior. They are **not production code to ship directly**. The task is to **recreate this design in the target codebase's environment**, using its established framework, component patterns, styling solution, and analytics/forms infrastructure.

- The prototype uses React 18 transpiled in-browser with Babel + plain CSS custom properties. In production, implement with the project's real stack (Next.js/Astro + CSS Modules/Tailwind/etc.). If no codebase exists, **Astro or Next.js (static export)** is recommended — the page is content-first and benefits from fast static delivery (brief targets Lighthouse > 90).
- Icons: **Lucide** (`data-lucide` in the prototype). Use `lucide-react` (or the project icon system) in production.
- Fonts: Fontshare **Satoshi** + Google Fonts **Space Mono**, CDN-loaded. **Self-host in production.**

## Fidelity
**High-fidelity (hifi).** Final colors, typography, spacing, layout, copy, and interactions are all specified and should be reproduced faithfully. Exact values are under **Design Tokens**; all copy lives in the data arrays in `landing.jsx`.

## Brand & Theme
- **Mood:** calm, deliberate, premium, slightly cinematic. Dark, with a single luminous accent.
- **Accent:** luminous **violet** (`#9d7bf0`) on a cool, violet-tinted near-black. (The prototype Tweaks panel can switch the accent between violet/indigo/magenta/royal — ship **violet** as the single brand accent unless told otherwise.)
- **Neutral counterpoint:** muted cool "stone" (`#918a9e`) for the lower-value / "hard work" / AI portions of comparisons.
- Hierarchy comes from **type scale, generous whitespace, and 1px borders** — not heavy shadows. The only strong shadows are the lifted guide-cover mockup. A few soft radial accent glows are intentional.

---

## Page Structure (sections, top → bottom)

One scrolling column. Content max-width **1200px** (`--maxw`), centered; reading column **680px** (`--readw`). Horizontal gutter `clamp(20px, 5vw, 96px)`. Vertical section padding `clamp(80px, 13vw, 190px)` (lg) / `clamp(56px, 8vw, 110px)` (sm). Section components live in `landing.jsx`; all measurements/colors are authoritative in `landing.css`.

### 0. Fixed chrome (always visible) — `TopChrome`
- **Scroll-progress bar** `.progress`: 2px, fixed top, width = scroll %, accent color + soft glow, `z-index:100`.
- **Top bar** `.topbar`: fixed, `z-index:90`, space-between, padding `22px gutter`. Transparent over hero; gains `.solid` past ~70% viewport height → translucent bg (`color-mix(in srgb, var(--bg) 80%, transparent)`) + `backdrop-filter: blur(14px)`, reduced padding, 1px bottom border.
  - Left: 26px logomark + "Slow Intelligence" (700, 16px). Scrolls to top.
  - Right: "Get the guide" pill — hidden over hero (`opacity:0; translateY(-6px)`), fades in when `.solid`. Accent bg, dark text, `arrow-down` icon. Scrolls to `#guide`.

### 1. Hero (`#top`, `.hero`) — `Hero`
- `min-height:100svh`, vertically centered, `overflow:hidden`.
- **Decorative bg (`z-index:0`):** radial accent **glow** + ambient **signal field** (`HeroField`) — an SVG (1200×560, slice, opacity 0.5) of 60 dots interpolated ~55–95% from a seeded-random scatter toward an ease-out rising curve, plus a faint accent polyline. Static; purely decorative.
- **Content (`z-index:2`):**
  - Eyebrow: "A manifesto & field guide".
  - H1 (max 16ch): "Use AI to become *more* of who you are. Not less." — "more" italic + accent.
  - Lead (max 580px): "AI can do the thinking for you — and quietly leave you less capable. Slow Intelligence is the deliberate practice of using AI to think *with* you instead: a framework for thriving in the age of AI without losing what makes you you." ("with" emphasized in ink/italic.)
  - Actions: **Primary** "Download the field guide" (→`#guide`); **Ghost** "Read the philosophy" (→`#drift`).
  - **Author byline** `.hero-author`: accent dot + "By **Sebastian Kuepers** · 40 years at the intersection of technology and human potential".
- **Scroll cue** bottom-center: "SCROLL" + animated pill/dot (respect `prefers-reduced-motion`).

### 2. The Drift (`#drift`, `.drift`) — `Drift`
- Intro (max 680px): eyebrow "The Drift"; H2 "The tools meant to liberate us are quietly making us *less capable*." (accent emphasis); body about the loss happening "one convenient hand-off at a time."
- **Drift list** (`DRIFT`, 5 rows): each row a grid — left "give" phrase, center `arrow-right`, right "you lose your *<x>*." with the lost faculty (voice / judgment / agency / spark / wisdom) emphasized in accent. 1px dividers, scroll-reveal stagger.

### 3. The Premise — *for* vs *with* (`#premise`) — `Premise`
- Intro (max 680px): eyebrow "The premise"; H2 "One small word changes everything: *for*, or *with*." (accent on both words); body ("not anti-AI. It's pro-human").
- **`.forwith`** — two contrast cards:
  - `.fw2.drift`: tag "The Drift"; H3 "AI does your work *for* you."; gloss "You move faster today and grow weaker over time…".
  - `.fw2.si`: tag "Slow Intelligence" (accent-tinted); H3 "AI does your work *with* you."; gloss "It carries the load while you do the thinking only you can do…".
- **`.premise-diagram`** — 2-col `0.85fr 1.15fr`: left = FIG. 01 caption + H3 + body ("Drag the control…"); right = **interactive figure** (`SlowFastDiagram`, see Interactions).

### 4. Author pull-quote (`.aquote`) — `AuthorQuote`
- Big quotation-mark glyph; quote "The most valuable technology you have is your *own mind*. Everything else should serve it — not replace it."; byline with portrait placeholder, "Sebastian Kuepers / Author, Slow Intelligence".

### 5. The Three Laws (`#laws`, `.laws`) — `Laws`
- Intro: eyebrow "The three laws"; H2 "Three rules keep you on the right side of the line."; body.
- **3-card grid** (`LAWS`): each card has icon tile (Lucide `shield`/`compass`/`scale`) + step number; an uppercase law name (Capability / Intent / Balance); a **rule** line with key phrases emphasized in accent (rendered by alternating plain/`<em>` segments from an array); and a gloss. Copy verbatim in `LAWS`.

### 6. The Great Inversion (`#inversion`, `.inversion`) — `Inversion` + `InvBar`
- Intro: eyebrow "The great inversion"; H2 "Flip the ratio. Spend your best hours on your best work."; body defining **hard work** vs **deep work**.
- **Two stacked bars** (`InvBar`): a 2-segment track (hard % vs deep %) with inline labels.
  - "Most knowledge work today" — 80% Hard / 20% Deep.
  - An **INVERT** flip affordance (`arrow-down` + "INVERT").
  - "With Slow Intelligence" — 20% Hard / 80% Deep, with a "Drift: 0%" badge.
- **Legend** (`.inv-legend`): Deep work (accent) / Hard work (stone) / Drift (muted) with descriptions.
- **Payoff stats** (`.inv-payoff`): **10–15 hrs** handed back to deep work weekly · **10×** more value per hour of deep vs hard work · **1 day** to feel the difference. (These are the quantified hooks — keep them prominent.)

### 7. The Flywheel (`#flywheel`, `.flywheel`) — `Flywheel` + `FlywheelRing`
- 2-col stage: left = **`FlywheelRing`** SVG (300×300) — a dashed circle with 4 numbered nodes (top/right/bottom/left), clockwise accent arcs + arrowheads between them, center label "ACCELERATES / EACH TURN"; right = eyebrow "The flywheel", H2 "The payoff isn't linear. It compounds.", body, and an ordered list (`FLYWHEEL`): 01 Better context → 02 Better automation → 03 More deep work → 04 Better outcomes (loops back).

### 8. The Sparring Partner / The Method (`#method`, `.sparring`) — `Sparring`
- Intro: eyebrow "The method"; H2 "Stop using AI. Start sparring with it."; body.
- **Two roles** (`ROLES`): "The Execution Engine" (`cpu`) — handles hard work, saves time; "The Sparring Partner" (`swords`) — elevates deep work, makes you sharper.
- **Prompt grid** (`PROMPTS`, 5 cards): named prompts with quoted questions — The Challenge / The Alternative / The Devil's Advocate / The Connector / The Expander — plus a **CTA card** pointing to the full playbook in the guide (→`#guide`).

### 9. In your week — Scenarios (`#scenarios`, `.scenarios`) — `Scenarios` *(interactive)*
- Intro: eyebrow "In your week"; H2 "What it looks like on an actual Tuesday."; body.
- **Tabbed module** (`SCENARIOS`, 5 tabs: Email / Meetings / Content / Data & reporting / Strategy). Each panel is a **Without → With → result** comparison:
  - **Left `.scn-side.drift`** — "Without Slow Intelligence": a note ("The Drift — you carry the load, or hand it over wholesale.") + a list of pain points each with an `x` icon (`.scn-list.bad`).
  - **Right `.scn-side.si`** — "With Slow Intelligence", split into two labelled stacks: "AI handles the hard work" (`cpu`) and "You keep the deep work" (`user`), each a checklist.
  - **`.scn-out`** result strip: "The result" → the payoff line for that scenario.
- Foot note: "Step-by-step playbooks for all five scenarios are in the guide."
- **This section was specifically reworked so a non-expert immediately reads it as a contrast** (problem vs solution). Preserve the explicit Without/With framing and the labels — don't collapse it back into a single column.

### 10. Five things only you can do (`#human`, `.cant`) — `Human`
- Intro: eyebrow "Pro-human, not anti-AI"; H2 "The future belongs to what only *you* can do."; body (choose, understand, create, connect, grow).
- **Statement list** (`HUMAN`, 5 rows): mono index + large statement "AI <verb>. Only you can *<verb>*." (emphasis non-italic accent) + sub-line. Copy verbatim in `HUMAN`.

### 11. The Guide / Lead capture (`#guide`, `.guide`) — `Guide` *(interactive form)*
- **Intro** `.guide-intro` (centered): eyebrow "Get the guide"; H2 "In 30 days, rebuild how you work with AI."; author meta line; **3 outcome chips** (`GUIDE_OUTCOMES`): Invert your week / Reclaim 10–15 hours / Spar, don't outsource — each icon + bold + sub.
- **Card** `.guide-card` (2-col `0.9fr 1.1fr`):
  - **Left — guide "cover" mockup** `.guide-cover`: 3:4 booklet, rotated −2.5° (→0 on hover), dark violet gradient, offset drop-shadow, inner hairline + spine line. Content: top-right logomark; eyebrow "Manifesto & field guide"; title "Slow Intelligence"; tagline "How to use AI to become more of who you are, not less."; sub "Sebastian Kuepers · June 2026".
  - **Right — body**: "Inside the guide" label; **checklist** (`GUIDE_INCL`, 6 items: The Drift & the Three Laws / The Great Inversion, step by step / 5 work-scenario playbooks / The Sparring Partner prompt library / Daily, weekly & annual rituals / The 30-Day Challenge & self-audit); a **stats row** (`.guide-stats`): **9** chapters · **5** playbooks · **6** templates; then the **form**.
  - **Form** `.guide-form`: email field (`mail` icon, border turns accent on focus-within) + primary "Download the guide". Note with `lock`: "Free PDF. The occasional slow letter — unsubscribe anytime."
  - **Success state** (valid email, regex `/.+@.+\..+/`): accent-tinted panel, `check-circle`, "Check your inbox." + confirmation with the entered email.
- **Manifesto strip** `.manifesto-strip` below the card: two lines — "Humanity is not a bug to be fixed by AI — it's a feature to be celebrated." / "Slow Intelligence is not anti-AI. It's pro-human."

### 12. Footer (`.footer`) — `FooterMin`
- 1px top border, space-between, padding-block 44px. Left: 24px logomark + "Slow Intelligence" + "© 2026 · Sebastian Kuepers". Right: links — Philosophy (→#drift), The method (→#method), The guide (→#guide), `mailto:hello@slow-intelligence.com`.

---

## Brand Logomark
Custom geometric "ripple" mark (concentric circles + partial arc + center dot), inline SVG in `shared.jsx` → `BrandMark` (32×32 viewBox, accent stroke). Sizes used: 24 (footer), 26 (top bar / cover), 28 (guide intro), 30 (default).

## Interactions & Behavior

### Interactive A: Figure 01 — the slow-vs-fast diagram — `diagram.jsx`
Small interactive panel in the Premise section. **Three modes** (`field` default, `paths`, `type`); production can ship just `field` unless the variant toggle is wanted.
- Single state `d` (0→1) = "deliberation," driven by a range slider.
- **Intro:** on scroll into view (IntersectionObserver threshold 0.4), `d` eases 0→0.86 over ~2.6s. Fallbacks: ~1.1s timeout sets 0.86 if observer/rAF never fired (paused/background timelines); `prefers-reduced-motion` sets `d=0.85` immediately.
- **field:** 54 dots interpolate from seeded scatter to an ordered rising curve by `easeInOut(d)`; opacity/size grow; color stone→accent past d>0.55; a curve polyline draws in; a "conclusion" marker fades in past d>0.7.
- **paths:** a jagged "FAST · reactive" stone line ending in ✕ vs a smooth "SLOW · deliberate" accent curve that draws in with `d`.
- **type:** a sentence de-blurs / gains opacity / resolves word color stone→ink as `d` rises.
- **Readout + control:** verdict label maps `d`→ Reactive/Searching/Forming/Considered + a line + `NN% clarity`; styled range input (Instant ←→ Considered) with a "Drag to slow down" hint until first interaction.

### Interactive B: Scenarios tabs — `Scenarios` (in `landing.jsx`)
5 tabs swap the Without/With/result panel content via React state (`active`). Re-runs `lucide.createIcons()` on change. Keyboard-operable tablist (`role="tab"`, `aria-selected`).

### Interactive C: Guide form — `Guide`
Client-side only in the prototype (regex validation → success state). **In production, wire to the real email/marketing service** (POST/ESP API), gate the PDF behind success, add real validation + error/loading states, spam protection, and EU/GDPR consent copy (Berlin-based audience). Serve the actual whitepaper PDF on success.

### Scroll reveals — `useReveal` (`shared.jsx`)
`.reveal` elements start `opacity:0; translateY(26px)` → visible (0.8s) on entering viewport (IntersectionObserver threshold 0.12, rootMargin bottom −8%). **Robustness pattern to preserve:** hidden state only applies under `html.js` **and** `@media (prefers-reduced-motion: no-preference)`; a paused/non-advancing document timeline is detected within ~650ms and adds `html.no-anim`, forcing all `.reveal` visible. Net: content is **never permanently hidden** if JS/animation/timeline misbehave (covers SSR, print, reduced-motion, crawlers/Lighthouse). Reproduce equivalent behavior with your framework's in-view utilities, keeping that guarantee.

### Smooth scrolling
In-page anchors smooth-scroll with a ~10px top offset (`scrollTo` helper); `html { scroll-behavior: smooth }` baseline.

## State Management
- `d` (0–1) — diagram deliberation (slider + intro tween).
- `active` (enum) — selected scenario tab.
- `email` (string) + `done` (boolean) — guide form.
- `scrollProgress` (0–1) + `solid` (boolean) — top chrome, derived from scroll.
- `accent` (enum) + `slowVisual` (enum) — **prototype Tweaks only**; production fixes accent=violet and slowVisual=field unless variants are wanted.
- No data fetching beyond the form submission.

## Design Tokens
Defined as CSS custom properties in `reference_html/landing.css` (`:root`).

### Colors
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0c0b11` | page background (violet-tinted near-black) |
| `--bg-1` | `#100e16` | alt section bg |
| `--bg-2` | `#14121c` | guide gradient stop |
| `--surface` | `#16131f` | cards, diagram stage, guide card |
| `--surface-2` | `#1b1726` | raised (slider thumb) |
| `--line` | `rgba(233,229,219,0.11)` | hairline borders/dividers |
| `--line-soft` | `rgba(233,229,219,0.06)` | faint dividers |
| `--line-strong` | `rgba(233,229,219,0.2)` | stronger borders |
| `--ink` | `#efece2` | primary text (warm bone) |
| `--ink-2` | `rgba(239,236,226,0.70)` | secondary text |
| `--ink-3` | `rgba(239,236,226,0.44)` | tertiary / mono labels |
| `--accent` | `#9d7bf0` | **primary accent (violet)** |
| `--accent-2` | `#b9a2f5` | lighter accent / hover |
| `--accent-deep` | `#7a57d6` | deep accent |
| `--stone` | `#918a9e` | muted neutral; AI / hard-work / lower-value |
| `--glow` | `rgba(157,123,240,0.18)` | soft accent glow |

> Heritage note: palette descends from the Plan.net Design System's earthy tertiary scale (forest/sage/stone/bone), re-tinted violet for this campaign. The diagram code still reads `--forest`/`--sage`, **aliased** to `--accent`/`--accent-2` in `:root`. In production, rename to `--accent*` for clarity.

### Typography
- **Sans (everything):** Satoshi — 300/400/500/700/900. Fallback `system-ui, -apple-system, 'Segoe UI', Arial, sans-serif`.
- **Mono (eyebrows, labels, meta, captions):** Space Mono 400/700.
- **Scale (fluid):** eyebrow 12 · meta 13 · body-sm 15 · body 17 · body-lg `clamp(19,1.5vw,22)` · h4 `clamp(20,2vw,24)` · h3 `clamp(23,2.4vw,30)` · h2 `clamp(30,4.4vw,52)` · h1 `clamp(38,6vw,84)` · display `clamp(54,11vw,170)` (px).
- **Weights:** display/h1/h2 700; h3/h4 500; body 400; buttons/labels 500–600.
- **Letter-spacing:** headers −0.018 → −0.04em; eyebrows/labels +0.1–0.2em uppercase.
- **Line-height:** headers 1.04–1.16; body 1.45–1.65.
- **Eyebrow:** mono, 12px, uppercase, letter-spacing 0.2em, accent, with a 24×1px accent rule before the text.

### Spacing / layout / radius / motion
- Max-width 1200px; reading 680px; gutter `clamp(20,5vw,96)`.
- Section padding `clamp(80,13vw,190)` / `clamp(56,8vw,110)`.
- Radii: sm 5 · base 10 · lg 18 · pill 999.
- Buttons: 14/24 padding (lg 17/30), radius 5.
- Easing `cubic-bezier(0.22,0.61,0.36,1)`. Reveals 0.8s; color/bg 0.15–0.2s; diagram dots ~0.85s; intro ~2.6s. No bounce/spring/parallax. Honor `prefers-reduced-motion`.

## Responsive behavior
- Single fluid column; type/spacing scale via `clamp()`.
- ≤920px: premise-diagram, laws grid, flywheel stage, scenarios compare, and guide card collapse to 1 column; guide cover moves above the body; multi-col rows stack.
- ≤600px: diagram controls stack; comparison columns stack; lists/indices tighten.
- Verified clean to ~390px.
- Brief targets: mobile-first, WCAG 2.1 AA, Lighthouse > 90 (self-host fonts, optimize/inline the decorative SVGs, lazy-init IntersectionObservers).

## Assets
- **No raster images.** All visuals are CSS/SVG: brand logomark, hero ambient field, Figure 01 diagram, the inversion bars, and the flywheel ring — all generated SVG/CSS.
- **Icons (Lucide):** `arrow-down`, `arrow-right`, `minus`, `shield`, `compass`, `scale`, `cpu`, `swords`, `mail`, `users`, `pen-line`, `bar-chart-3`, `circle-slash`, `sparkles`, `x`, `check`, `user`, `lock`, `check-circle`, `repeat`, `trending-up`. Use `lucide-react` / project icon system.
- **Fonts:** Satoshi (Fontshare), Space Mono (Google Fonts) — self-host in production.
- **The actual whitepaper/field-guide PDF** is not included — supply the real asset and serve it on form success.

## Files (in this bundle, under `reference_html/`)
- `Slow Intelligence.html` — entry point; loads styles, fonts, Lucide, React/Babel, then the scripts below.
- `landing.css` — design tokens + base + every section's styles (authoritative for measurements/colors).
- `landing.jsx` — page composition + **all section copy** in data arrays: `DRIFT`, `LAWS`, `ROLES`, `PROMPTS`, `FLYWHEEL`, `HUMAN`, `SCENARIOS`, `GUIDE_INCL`, `GUIDE_OUTCOMES`, plus components `App`, `TopChrome`, `HeroField`, `Hero`, `Drift`, `Premise`, `AuthorQuote`, `Laws`, `Inversion`/`InvBar`, `Flywheel`/`FlywheelRing`, `Sparring`, `Scenarios`, `Human`, `Guide`, `FooterMin`; accent palettes in `ACCENTS`.
- `diagram.jsx` — interactive Figure 01 (`SlowFastDiagram` + `FieldViz`/`PathsViz`/`TypeViz` + `useDeliberation`).
- `shared.jsx` — `BrandMark`, `Eyebrow`, `Reveal`/`useReveal` (paused-timeline-safe reveal), small atoms. (Also contains unused leftover multi-page helpers — `Nav`, `Footer`, `PageHeader` — **ignore them**.)
- `tweaks-panel.jsx` — prototype-only design-tweak panel (accent + figure-style). **Exclude from production.**

## Implementation notes / gotchas
1. Ship **violet** as the single brand accent; the runtime accent-switcher is prototype-only.
2. Preserve the **story arc and the "withhold the playbook → download" beats** — the copy repeatedly promises the step-by-step version inside the guide. That's the lead-gen engine.
3. Keep the Scenarios section's explicit **Without → With → result** contrast and labels (it was reworked specifically so non-experts read it as problem vs solution).
4. Recreate the **reveal robustness** (content must render without JS/animation for SSR, print, reduced-motion, crawlers, Lighthouse) with the "never permanently hidden" guarantee.
5. The diagram is the signature moment — keep the IntersectionObserver intro + slider; if dropping variants, keep `field`.
6. Wire the lead form to a real ESP + serve the whitepaper PDF; add error/loading states and EU consent copy.
7. Self-host fonts and inline/optimize the decorative SVGs to protect Lighthouse.
8. Keep copy **verbatim** from the data arrays in `landing.jsx` unless content changes are requested. Author attribution (**Sebastian Kuepers**) appears in the hero, author quote, guide intro/cover, and footer — keep it consistent.
