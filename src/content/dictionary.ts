import type { Locale } from "@/i18n/routing";

/**
 * A bilingual string map, mirroring the { en: {...}, uk: {...} } shape the
 * original site's JS i18n dictionaries used per page. Keeping this shape
 * (rather than flattening into ICU message catalogs) makes it trivial to
 * cross-check content against the original HTML during review.
 */
export type Dict = Record<string, string>;
export type BiDict = { en: Dict; uk: Dict };

export function t(dict: BiDict, locale: Locale, key: string): string {
  return dict[locale]?.[key] ?? dict.en[key] ?? key;
}
