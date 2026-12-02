/**
 * Cloudflare Worker entry point — Slow Intelligence.
 *
 * Serves the static Astro site via the ASSETS binding, and exposes one API
 * route — POST /api/subscribe — that adds an email to MailerLite using a
 * server-side API token (never exposed to the browser) and returns the URL of
 * the field-guide PDF so the client can hand it over only after a valid signup.
 *
 * Configure in the Cloudflare dashboard (Worker → Settings → Variables and Secrets):
 *   MAILERLITE_API_KEY   (Secret)    — MailerLite API token: MailerLite →
 *                                      Integrations → API → generate new token.
 *   MAILERLITE_GROUP_ID  (Variable)  — optional; the group new subscribers join
 *                                      (drives the welcome / guide-delivery automation).
 *
 * The guide PDF lives at /guide/slow-intelligence-field-guide.pdf in public/.
 * Drop the real PDF there before launch; until then GUIDE_URL 404s gracefully.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GUIDE_URL = '/guide/slow-intelligence-field-guide.pdf';
const CANONICAL_HOST = 'slow-intelligence.com';

function chosenLang(cookie) {
  const match = /(?:^|;\s*)si-lang=(en|de)(?:\s*;|$)/.exec(cookie || '');
  return match ? match[1] : '';
}

/** German only when the browser prefers it over English. Missing header stays English. */
function prefersGerman(header) {
  if (!header) return false;
  let de = 0;
  let en = 0;
  for (const part of header.split(',')) {
    const [rawTag, ...params] = part.trim().split(';');
    const tag = rawTag.toLowerCase();
    let q = 1;
    for (const param of params) {
      const [key, value] = param.trim().split('=');
      if (key === 'q') q = Number(value);
    }
    if (!Number.isFinite(q)) q = 0;
    if (tag === 'de' || tag.startsWith('de-')) de = Math.max(de, q);
    else if (tag === 'en' || tag.startsWith('en-')) en = Math.max(en, q);
  }
  return de > en;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    // One indexable host. www is a duplicate of the apex.
    if (request.method === 'GET' || request.method === 'HEAD') {
      const canonicalHost = host === `www.${CANONICAL_HOST}` ? CANONICAL_HOST : host;
      const canonicalPath = url.pathname === '/index.html' ? '/' : url.pathname;
      if (canonicalHost !== host || canonicalPath !== url.pathname) {
        url.protocol = 'https:';
        url.hostname = canonicalHost;
        url.pathname = canonicalPath;
        return Response.redirect(url.toString(), 301);
      }
    }

    // Negotiate language only on the bare homepage. 302, never cached:
    // Googlebot has no Accept-Language and keeps the English URL.
    if ((request.method === 'GET' || request.method === 'HEAD') && (url.pathname === '/' || url.pathname === '')) {
      const chosen = chosenLang(request.headers.get('cookie'));
      const german = chosen ? chosen === 'de' : prefersGerman(request.headers.get('accept-language'));
      if (german) {
        url.pathname = '/de/';
        return new Response(null, {
          status: 302,
          headers: {
            Location: url.toString(),
            'Cache-Control': 'private, no-store',
            Vary: 'Accept-Language, Cookie',
          },
        });
      }
    }

    if (url.pathname === '/api/subscribe') {
      if (request.method !== 'POST') {
        return json({ ok: false, error: 'method-not-allowed' }, 405);
      }
      return handleSubscribe(request, env);
    }

    // Static assets (applies _headers and the 404 fallback).
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    const type = headers.get('content-type') || '';
    if (type.includes('text/html')) {
      const german = url.pathname === '/de' || url.pathname.startsWith('/de/');
      headers.set('Content-Language', german ? 'de' : 'en');
    }
    // The workers.dev hostname and unknown URLs must not compete with the apex.
    if (host.endsWith('.workers.dev') || response.status === 404) {
      headers.set('X-Robots-Tag', 'noindex');
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};

async function handleSubscribe(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'bad-request' }, 400);
  }

  const email = String(body?.email ?? '').trim();
  const honeypot = String(body?.company ?? '').trim();

  // A bot filled the hidden honeypot field → silently accept, do nothing.
  if (honeypot) return json({ ok: true, guide: GUIDE_URL });

  if (!EMAIL_RE.test(email)) {
    return json({ ok: false, error: 'invalid-email' }, 422);
  }

  if (!env.MAILERLITE_API_KEY) {
    // Token not configured yet — fail loudly in logs, gently to the user.
    console.error('MAILERLITE_API_KEY is not set');
    return json({ ok: false, error: 'not-configured' }, 500);
  }

  const payload = { email };
  if (env.MAILERLITE_GROUP_ID) {
    payload.groups = [String(env.MAILERLITE_GROUP_ID)];
  }

  let res;
  try {
    res = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.MAILERLITE_API_KEY}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error('MailerLite request failed', err);
    return json({ ok: false, error: 'upstream' }, 502);
  }

  // 200 = existing subscriber updated, 201 = created. Both are success.
  if (res.ok) return json({ ok: true, guide: GUIDE_URL });

  if (res.status === 422) return json({ ok: false, error: 'invalid-email' }, 422);

  const detail = await res.text().catch(() => '');
  console.error(`MailerLite responded ${res.status}: ${detail}`);
  return json({ ok: false, error: 'upstream' }, 502);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}
