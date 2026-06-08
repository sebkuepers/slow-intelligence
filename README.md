# Slow Intelligence — landing page

A single-page, dark narrative landing page and lead-capture for the field guide
**"Slow Intelligence — How to Use AI to Become More of Who You Are, Not Less"** by
**Sebastian Küpers**. Reimplemented from a Claude Design hand-off (tokens, copy,
layout and interactions lifted verbatim and rebuilt idiomatically).

Built and deployed **the same way** as the `personal-website` project: **Astro**
(static output) served by a thin **Cloudflare Worker** that adds one API route —
`POST /api/subscribe` → **MailerLite**, which also gates the guide PDF. No client
framework — interactivity is a few small vanilla-JS islands (scroll progress,
reveal-on-scroll, the Figure 01 diagram, scenario tabs, the guide form).

## Stack

| Concern    | Choice                                                        |
|------------|--------------------------------------------------------------|
| Framework  | Astro 5, `output: 'static'`                                  |
| Styling    | Plain CSS with design tokens (`src/styles/`), no framework   |
| Icons      | Inline-SVG Lucide set (`src/lib/icons.ts`), self-hosted      |
| Fonts      | Satoshi (Fontshare) + Space Mono (Google) — via `<link>`     |
| Hosting    | Cloudflare Worker + ASSETS binding (`wrangler.jsonc`)        |
| Forms      | `POST /api/subscribe` → MailerLite (`worker/index.js`)       |

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build → dist/
npm run preview  # serve the production build locally
npm run check    # astro check (types + template diagnostics)
```

Requires Node 18+ (see `.nvmrc` → 22).

> The `/api/subscribe` route only exists when the Worker runs. Under `astro dev`
> it 404s, so the guide form reports an error locally — test against a deploy or
> `npx wrangler dev` (which runs `worker/index.js` over the built `dist/`).

## Project structure

```
src/
  layouts/BaseLayout.astro     Head/meta/OG, fonts, TopChrome, reveal island
  components/                  BrandMark, Icon, TopChrome + one per section
                               (Hero, Drift, Premise+Diagram, AuthorQuote, Laws,
                               Inversion, Flywheel, Sparring, Scenarios, Human,
                               Guide, Footer)
  data/landing.ts              All section copy (DRIFT, LAWS, SCENARIOS, …)
  lib/icons.ts                 Inline-SVG Lucide icon set
  site.ts                      Site metadata
  styles/                      global.css (tokens+primitives) · landing.css (sections)
  pages/index.astro            The page (composes all sections)
  pages/404.astro
worker/index.js                Cloudflare Worker — ASSETS + /api/subscribe → MailerLite
public/
  _headers, robots.txt, favicon.svg
  guide/                       drop the field-guide PDF here (see below)
```

## Design system

Tokens (colour, type scale, spacing, motion) are lifted verbatim from the
hand-off and live in `src/styles/global.css` (`:root`). **Dark theme**, one
luminous violet accent (`--accent: #9d7bf0`) on a violet-tinted near-black.
Hierarchy comes from **hairline borders and type scale, not shadows**. The
story arc (Hook → Drift → Premise → Laws → Inversion → Flywheel → Method →
Scenarios → Human → Guide) and the "withhold the playbook → download the guide"
beats are the lead-gen engine — preserve them if you refactor.

## Deploy — Cloudflare Worker

This is a static site wrapped by a Worker (so the `/api/subscribe` route can hold
the MailerLite token server-side). Same setup as `personal-website`.

**One-time setup (Git integration — recommended):**

1. Push this repo to GitHub/GitLab.
2. Cloudflare dashboard → **Workers & Pages → Create → Workers** → connect the repo
   (or use **Pages** with a Worker function — this repo is wired for the Worker
   form via `wrangler.jsonc`).
3. Build command `npm run build`, output dir `dist`, `NODE_VERSION = 22`.
4. **Secrets & vars** (Worker → Settings → Variables and Secrets):
   - `MAILERLITE_API_KEY` — **Secret**. MailerLite → Integrations → API.
   - `MAILERLITE_GROUP_ID` — **Variable**. The group new guide subscribers join
     (set it in `wrangler.jsonc` `vars` so it survives CI deploys).
5. **Custom domain:** add `slow-intelligence.com` (and `www`) in the dashboard.

**Direct deploy:** `npm run build && npx wrangler deploy`.

`public/_headers` sets long-cache for hashed assets/fonts and basic security
headers. `astro.config.mjs` `site` is the canonical domain — update if it changes.

## Still to do (launch assets / integrations)

- **The field-guide PDF.** Drop it at
  `public/guide/slow-intelligence-field-guide.pdf` (the Worker returns this URL on
  a successful signup; until it exists the download link 404s gracefully).
- **MailerLite.** Set `MAILERLITE_API_KEY` (secret) + `MAILERLITE_GROUP_ID`, and
  build the guide-delivery / welcome automation + double-opt-in (see the
  `personal-website/email/` templates for the brand-matched HTML pattern).
- **OG image** at `public/og.png` (referenced by `BaseLayout`; social previews
  only — does not affect the build).
- **Self-host fonts** (Satoshi + Space Mono) into `public/fonts/` for Lighthouse
  (`_headers` already long-caches `/fonts/*`); currently CDN-loaded via `<link>`.
- Confirm the canonical domain and the `hello@` mailbox.
```
