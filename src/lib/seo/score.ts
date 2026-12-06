// SEO Score (0–100) — SEO admin module, Phase 2. Pure function, no DB
// access of its own: every caller resolves the "effective" values first
// (src/lib/entity-seo.ts's listEntitySeoStatus, which already has to read
// the override + template + site defaults for other reasons) and hands
// them in here already resolved.
//
// Every entity in this system always has SOME title (its own content, at
// minimum) and SOME canonical/hreflang (Phase 1's fallback chain
// guarantees both) — nothing is ever truly blank the way a "missing
// field" checklist usually assumes for a blank CMS page. So instead of
// "is X set?", these checks ask "is the value that's actually in effect
// any good?": is the title/description a sensible length, is a manual
// override well-formed, is there a noindex/sitemap contradiction, is the
// URL itself clean. `description: null` means "no override or template
// set this field, so we're looking at the page's own hardcoded content
// default" — since that default isn't centrally knowable from here (each
// route file computes its own), it's presumed fine rather than penalized.
export type SeoScoreInput = {
  /** Effective title (override -> template -> content), English. */
  title: string;
  /** Effective description, or null when neither an override nor a
   * template set it (i.e. the page's own content default is in play). */
  description: string | null;
  /** Whether an editor has manually set an H1 override at all. */
  hasH1Override: boolean;
  h1Bilingual?: { en: string; uk: string };
  /** The raw canonical override string, if any editor set one. */
  canonicalOverride?: string;
  /** The raw, free-text Robots override, if any. */
  robots?: string;
  sitemapEnabled: boolean;
  hasOgImage: boolean;
  /** This entity's own logical URL path, e.g. "/services/foo". */
  url: string;
};

export type SeoScoreResult = { total: number; breakdown: Record<string, number> };

const TITLE_MIN = 10;
const TITLE_MAX = 60;
const DESCRIPTION_MIN = 50;
const DESCRIPTION_MAX = 160;
const URL_MAX_LENGTH = 80;

export function computeSeoScore(input: SeoScoreInput): SeoScoreResult {
  const breakdown: Record<string, number> = {};

  const titleLen = input.title.trim().length;
  breakdown.title = titleLen === 0 ? 0 : titleLen >= TITLE_MIN && titleLen <= TITLE_MAX ? 20 : 10;

  if (input.description === null) {
    breakdown.description = 20;
  } else {
    const descLen = input.description.trim().length;
    breakdown.description = descLen === 0 ? 0 : descLen >= DESCRIPTION_MIN && descLen <= DESCRIPTION_MAX ? 20 : 10;
  }

  if (!input.hasH1Override) {
    breakdown.h1 = 15;
  } else {
    const en = input.h1Bilingual?.en.trim() ?? "";
    const uk = input.h1Bilingual?.uk.trim() ?? "";
    // Both filled (a real, complete override) or both empty (the toggle
    // is on but nothing was actually typed — treated as "no override")
    // are fine; exactly one filled means the other locale silently falls
    // back to content while this one shows the override, an easy-to-miss
    // half-finished state worth flagging.
    breakdown.h1 = (en !== "") === (uk !== "") ? 15 : 8;
  }

  if (!input.canonicalOverride) {
    breakdown.canonical = 10;
  } else {
    const wellFormed = input.canonicalOverride.startsWith("/") || /^https?:\/\//.test(input.canonicalOverride);
    breakdown.canonical = wellFormed ? 10 : 0;
  }

  // Same noindex-but-still-in-sitemap conflict the Phase 1 dashboard
  // already flags — a page correctly excluded from search shouldn't also
  // be advertised in sitemap.xml, and vice versa.
  const noindex = Boolean(input.robots?.toLowerCase().includes("noindex"));
  const conflict = noindex && input.sitemapEnabled;
  breakdown.robots = conflict ? 0 : 10;
  breakdown.sitemap = conflict ? 0 : 5;

  breakdown.og = input.hasOgImage ? 10 : 5;

  // Hreflang is unconditionally emitted for every route by
  // buildPageMetadata() today — always full marks, but kept as its own
  // line item since that's exactly the kind of "silently broken
  // everywhere" issue this score exists to catch if it ever regresses.
  breakdown.hreflang = 5;

  const url = input.url;
  const urlOk = url === url.toLowerCase() && !url.includes("_") && url.length <= URL_MAX_LENGTH;
  breakdown.url = urlOk ? 5 : 0;

  const total = Object.values(breakdown).reduce((sum, v) => sum + v, 0);
  return { total, breakdown };
}
