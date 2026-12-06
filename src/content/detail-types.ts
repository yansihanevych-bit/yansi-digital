export interface BiString {
  en: string;
  uk: string;
}

/** Resolves a BiString for the given locale ("en" | "uk"). */
export function bt(s: BiString, locale: string): string {
  return locale === "uk" ? s.uk : s.en;
}

export interface QuickFact {
  k: BiString;
  v: BiString;
}

export type DetailCategory = "marketing" | "development" | "platform" | "industry";

export interface DetailPageContent {
  slug: string;
  category: DetailCategory;
  /** Breadcrumb leaf label + hero eyebrow (identical in the source site). */
  svcTitle: BiString;
  /** Breadcrumb middle segment — only platforms ("Web Development") and industries ("Industries") have one. */
  bcSection?: BiString;
  heroHl1: BiString;
  heroHl2: BiString;
  heroLead: BiString;
  /** Overrides the shared "What you get" heading — industries + SaaS use their own. */
  whatTitle?: BiString;
  whatBody: BiString;
  checklist: BiString[];
  quickFacts: QuickFact[];
  decisionTitle: BiString;
  decisionLead: BiString;
  decisionTags: BiString[];
  /** 3 entries, matching the shared decision_card1/2/3 titles. */
  decisionCardTexts: BiString[];
  /** Tool/platform badge names — proper nouns, not translated. */
  tools: string[];
}
