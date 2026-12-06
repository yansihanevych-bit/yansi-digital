import type { MetadataRoute } from "next";
import { listAllEntities, entityUrl } from "@/lib/seo/entity-registry";
import { resolveEntitySeo } from "@/lib/seo/resolve-entity-seo";
import { listPublishedPages } from "@/lib/pages";
import { pageSeoSchema } from "@/lib/seo/schema";

// SEO admin module, Phase 1, fixed two real gaps in this file:
//  1. It never queried the `pages` table, so any page created/edited
//     through the CMS was invisible to search engines no matter what its
//     SEO tab said.
//  2. Every URL was hardcoded and always included, so there was no way to
//     pull a specific service/case/post out of the sitemap without a code
//     change — entity_seo's `sitemapEnabled` (default true) now does that
//     per spec's "auto-exclude noindex/unpublished, respect a manual
//     toggle" rule.
const siteUrl = "https://yan-si.io";

const staticPaths = [
  "/",
  "/services",
  "/industries",
  "/cases",
  "/contact",
  "/policies",
  "/blog",
];

function entry(path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"], lastModified?: Date): MetadataRoute.Sitemap[number] {
  const en = path === "/" ? siteUrl : `${siteUrl}${path}`;
  const uk = path === "/" ? `${siteUrl}/uk` : `${siteUrl}/uk${path}`;
  return {
    url: en,
    lastModified: lastModified ?? new Date(),
    changeFrequency,
    priority,
    alternates: { languages: { en, uk } },
  };
}

/** True unless a robots override explicitly says noindex — mirrors
 * buildPageMetadata's own lenient parsing of the free-text robots field. */
function isIndexable(robots: string | undefined): boolean {
  return !robots?.toLowerCase().includes("noindex");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entities = listAllEntities();
  const overrides = await Promise.all(entities.map((e) => resolveEntitySeo(e.type, e.id)));

  const entityEntries = entities
    .map((e, i) => ({ entity: e, seo: overrides[i] }))
    .filter(({ seo }) => (seo?.sitemapEnabled ?? true) && isIndexable(seo?.robots))
    .map(({ entity }) => entry(entityUrl(entity, "en"), 0.8, "monthly"));

  // Never let a DB hiccup take the whole sitemap down — same "degrade to
  // just the static/content-derived entries" contract as
  // resolveEntitySeo/resolvePageSeo above, which already swallow their own
  // errors; listPublishedPages() itself doesn't (see its own comment: same
  // as getPublishedPage, callers decide how to handle a DB failure).
  const publishedPages = await listPublishedPages().catch(() => []);
  const pageEntries = publishedPages
    .filter((p) => p.slug !== "/") // the home page is already in staticPaths
    .map((p) => {
      const parsed = pageSeoSchema.safeParse(p.seo);
      const seo = parsed.success ? parsed.data : undefined;
      return { path: p.slug, seo, updatedAt: p.updatedAt };
    })
    .filter(({ seo }) => (seo?.sitemapEnabled ?? true) && isIndexable(seo?.robots))
    .map(({ path, updatedAt }) => entry(path, 0.7, "monthly", updatedAt ?? undefined));

  return [
    ...staticPaths.map((path) => entry(path, path === "/" ? 1 : 0.7, path === "/" ? "weekly" : "monthly")),
    ...pageEntries,
    ...entityEntries,
  ];
}
