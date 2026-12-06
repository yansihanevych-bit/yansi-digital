import { defineRouting } from 'next-intl/routing';

// Site is bilingual: English (default, unprefixed URLs — matches the
// original site's primary market) and Ukrainian (prefixed with /uk).
export const routing = defineRouting({
  locales: ['en', 'uk'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];
