// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site, served by a thin Cloudflare Worker (worker/index.js) that adds
// one API route — POST /api/subscribe → MailerLite. Same pattern as the
// personal-website project: `output: 'static'`, Worker wraps the ASSETS binding.
export default defineConfig({
  site: 'https://slow-intelligence.com',
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', de: 'de' },
      },
      serialize(item) {
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  build: {
    // Emit clean directory-style URLs (index.html per route).
    format: 'directory',
  },
});
