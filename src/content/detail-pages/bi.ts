import type { BiString, QuickFact } from "../detail-types";

/** Shorthand for building a {en, uk} pair inline. */
export function bi(en: string, uk: string): BiString {
  return { en, uk };
}

export function qf(kEn: string, kUk: string, vEn: string, vUk: string): QuickFact {
  return { k: bi(kEn, kUk), v: bi(vEn, vUk) };
}
