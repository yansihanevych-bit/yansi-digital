import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

// We keep all real page copy in our own bilingual content modules
// (src/content/**), not in next-intl message catalogs — the source site's
// content is naturally structured as { en: {...}, uk: {...} } dictionaries,
// so re-modeling it as ICU message files would just be indirection. next-intl
// is used purely for what it's good at: locale negotiation, URL prefixing,
// and locale-aware routing/navigation helpers.
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: {},
  };
});
