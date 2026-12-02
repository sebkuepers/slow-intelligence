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
    'An AI studio in Berlin. We build products that let people work with AI and stay in charge. Arvemo is the first.',
  email: 'hello@slow-intelligence.com',
  telephone: '+49 30 76955211',
  telephoneE164: '+493076955211',
  product: 'Arvemo',
  productUrl: 'https://arvemo.ai',
  /** Empty while Arvemo is in beta: the Drift Check then asks for a beta sign-up on productUrl. Set the App Store link once the app is live and the button points there instead. */
  appStoreUrl: '',
  address: {
    street: 'Kollwitzstraße 76',
    postalCode: '10435',
    locality: 'Berlin',
    country: 'DE',
    countryName: 'Germany',
  },
  /**
   * Things that exist in the code but are not shown yet.
   * unsourcedFigures: the three headline numbers under the inversion (10–15 h, 10×, 1 day)
   * have no source yet; they stay hidden until they do.
   */
  show: {
    unsourcedFigures: false,
    /** Podcast, articles and newsletter sign-up: section, links and the privacy paragraph. Switch on at launch. */
    follow: false,
  },
  year: 2026,
  locale: 'en',
  ogImage: '/og.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Slow Intelligence, AI Studio, Berlin. The folded mark in front of a dark faceted room.',
  logo: '/logo.png',
} as const;
