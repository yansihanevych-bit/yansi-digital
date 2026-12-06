import { defineRouting } from 'next-intl/routing';

// Site supports 6 languages: English (default, unprefixed), Ukrainian, German, French, Polish, Czech
export const routing = defineRouting({
  locales: ['en', 'uk', 'de', 'fr', 'pl', 'cs'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];
