/**
 * Site-wide configuration. Copy, canonical URL, and structured data
 * all read from here so the public identity stays in one place.
 */
export const SITE = {
  name: 'Slow Intelligence',
  legalName: 'Slow Intelligence UG (haftungsbeschränkt) i.G.',
  author: 'Sebastian Küpers',
  jobTitle: 'Managing director',
  tagline: 'How to use AI to become more of who you are, not less.',
  url: 'https://slow-intelligence.com',
  description:
    'Use AI to become more of who you are, not less. Talks, and digital products like Arvemo, from a studio in Berlin.',
  email: 'hello@arvemo.ai',
  telephone: '+49 30 76955211',
  telephoneE164: '+493076955211',
  product: 'Arvemo',
  productUrl: 'https://arvemo.ai',
  address: {
    street: 'Kollwitzstraße 76',
    postalCode: '10435',
    locality: 'Berlin',
    country: 'DE',
    countryName: 'Germany',
  },
  year: 2026,
  locale: 'en',
  ogImage: '/og.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Slow Intelligence. Use AI to become more of who you are, not less.',
  logo: '/logo.png',
} as const;
