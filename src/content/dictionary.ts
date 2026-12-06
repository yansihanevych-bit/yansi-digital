import type { Locale } from "@/i18n/routing";

/**
 * A multi-language string map supporting 6 languages with English fallback.
 * { en: {...}, uk: {...}, de?: {...}, fr?: {...}, pl?: {...}, cs?: {...} }
 */
export type Dict = Record<string, string>;
export type BiDict = { en: Dict; uk: Dict; de?: Dict; fr?: Dict; pl?: Dict; cs?: Dict };

export function t(dict: BiDict, locale: Locale, key: string): string {
  // Try exact locale match, then fallback to English
  return dict[locale as keyof BiDict]?.[key] ?? dict.en[key] ?? key;
}
