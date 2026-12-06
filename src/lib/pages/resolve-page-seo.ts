// Generic per-slug SEO override lookup, used by buildPageMetadata()
// (src/lib/seo/metadata.ts) so EVERY route on the site — not just the
// homepage — picks up whatever an editor fills in on a page's SEO tab in
// /admin/pages, the moment that page is published. Previously this same
// lookup existed only as resolveHomeSeo() in resolve-home-blocks.ts,
// hardcoded to slug "/" — that's why editing SEO for any page other than
// the homepage had no visible effect on the live site. resolveHomeSeo()
// now just delegates here.
import "server-only";
import { getPublishedPage } from "@/lib/pages";
import { pageSeoSchema, type PageSeo } from "@/lib/seo/schema";

/** Never throws — a DB hiccup, a missing/unpublished page at this slug, or
 * a row that fails schema validation are all treated the same: "no SEO
 * override for this page," so callers just fall back to their own
 * hardcoded title/description. */
export async function resolvePageSeo(slug: string): Promise<PageSeo | null> {
  try {
    const page = await getPublishedPage(slug);
    if (!page?.seo) return null;
    const parsed = pageSeoSchema.safeParse(page.seo);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
