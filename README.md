# Slow Intelligence — company website

The website of Slow Intelligence, an AI studio in Berlin (slow-intelligence.com).
One scrolling home page in English (`/`) and German (`/de/`), a blog for articles,
a newsletter sign-up, imprint and privacy policy.

## Stack

| Concern    | Choice                                                        |
|------------|--------------------------------------------------------------|
| Framework  | Astro 5, `output: 'static'`                                  |
| Styling    | Plain CSS with design tokens (`src/styles/`), no framework   |
| Icons      | Inline-SVG Lucide set (`src/lib/icons.ts`), self-hosted      |
| Fonts      | Instrument Sans, Instrument Serif, Martian Mono — self-hosted in `public/fonts/` |
| Hosting    | Cloudflare Worker + ASSETS binding (`wrangler.jsonc`)        |
| Newsletter | `POST /api/subscribe` → MailerLite (`worker/index.js`)       |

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
> it 404s, so the newsletter form reports an error locally — test against a deploy or
> `npx wrangler dev` (which runs `worker/index.js` over the built `dist/`).

## Project structure

```
src/i18n/            all copy: en.ts and de.ts, typed by types.ts
src/components/      one component per section; HomePage.astro sets the order
src/pages/           routes: / and /de/, imprint, privacy, blog
src/content/blog/    articles as Markdown: en/<slug>.md and de/<slug>.md
src/styles/          fonts.css, global.css (tokens, base), landing.css (sections)
public/rooms/        the room renderings used as backgrounds
public/arvemo/       product screenshots, one per language
worker/index.js      language redirect, headers, /api/subscribe
```

`Inversion.astro` and `Flywheel.astro` are not on the page at the moment; they are
kept for a later philosophy page.

## Writing an article

Copy the template in `src/content/blog/en/` (or `de/`), name the file after the
address it should get, and remove `draft: true`. As long as a language has no
published article, its blog has no pages and no link in the navigation.

## Design

Dark faceted rooms, slate and ice, orange as the one signal colour. No rounded
corners: surfaces are flat planes with one cut corner. German copy addresses the
reader as "du"; imprint and privacy policy stay formal.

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
   - `MAILERLITE_GROUP_ID` — **Variable**. The group newsletter subscribers join
     (set it in `wrangler.jsonc` `vars` so it survives CI deploys).
5. **Custom domain:** add `slow-intelligence.com` (and `www`) in the dashboard.

**Direct deploy:** `npm run build && npx wrangler deploy`.

`public/_headers` sets long-cache for hashed assets/fonts and basic security
headers. `astro.config.mjs` `site` is the canonical domain — update if it changes.

## Switched off until launch

The section with podcast, articles and newsletter sign-up is built but hidden.
Set `show.follow` to `true` in `src/site.ts` to show it; that also adds the links
and the newsletter paragraph of the privacy policy. Before that:

- Turn on double opt-in in MailerLite; the privacy policy promises it.
- Put the group id into `wrangler.jsonc` (`MAILERLITE_GROUP_ID`).
