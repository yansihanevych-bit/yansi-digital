// Shared metadata builder — closes two gaps found in the technical-SEO
// audit that existed on essentially every page in the app:
//
//  1. hreflang (`alternates.languages`) was set once, at the root
//     [locale] layout, but every single page's own `generateMetadata`
//     returned its own `alternates: { canonical }` object. Per Next's own
//     docs (generate-metadata.md: "metadata objects... are shallowly
//     merged... metadata with nested fields defined in an earlier
//     segment are overwritten by the last segment to define them"), that
//     silently wiped out the layout's `languages` map on every route —
//     the site was emitting zero hreflang tags anywhere.
//  2. `openGraph.siteName` and a fallback OG image, same mechanism: the
//     layout's `openGraph` was fully replaced by each page's own
//     (title/description/url/type only), so sharing any non-home page
//     showed no site name and no preview image.
//
// Every page's generateMetadata should return `buildPageMetadata(...)`
// instead of hand-rolling `{ title, description, alternates, openGraph,
// twitter }` — same inputs each page already computes, correct output.
//
// Per-page CMS SEO overrides (spec §17, /admin/pages → a page's SEO tab)
// used to only take effect for the homepage, via a separate hardcoded
// resolveHomeSeo() call in src/app/[locale]/page.tsx — every other route's
// generateMetadata never looked the DB up at all, so filling in that tab
// for e.g. /services and publishing had zero visible effect (the exact
// "SEO only works for the homepage" gap reported after the CMS shipped).
// Fixed here, once, for every caller: this function now looks up the
// published page at the same slug and layers any non-empty field over the
// caller's own hardcoded defaults, same fallback contract everywhere else
// in this file (DB hiccup or empty override both just mean "use the
// defaults").
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getSiteGeneral, getSiteDefaultSeo } from "@/lib/settings";
import { resolvePageSeo } from "@/lib/pages/resolve-page-seo";
import { resolveEntitySeo } from "@/lib/seo/resolve-entity-seo";
import { resolveSeoTemplate, applySeoTemplate } from "@/lib/seo/resolve-seo-template";
import type { EntityType } from "@/lib/seo/entity-registry";
import type { BilingualText } from "@/lib/blocks/schema";

/** Strips a "/uk" locale prefix to recover the locale-independent
 * logical path, e.g. "/uk/services" -> "/services", "/uk" -> "/". */
function logicalPathOf(prefixedPath: string): string {
  if (prefixedPath === "/uk") return "/";
  if (prefixedPath.startsWith("/uk/")) return prefixedPath.slice(3);
  return prefixedPath;
}

function localeOf(prefixedPath: string): Locale {
  if (prefixedPath === "/uk" || prefixedPath.startsWith("/uk/")) return "uk";
  if (prefixedPath === "/de" || prefixedPath.startsWith("/de/")) return "de";
  if (prefixedPath === "/fr" || prefixedPath.startsWith("/fr/")) return "fr";
  if (prefixedPath === "/pl" || prefixedPath.startsWith("/pl/")) return "pl";
  if (prefixedPath === "/cs" || prefixedPath.startsWith("/cs/")) return "cs";
  return "en";
}

function localeVariant(logicalPath: string, locale: Locale): string {
  if (locale === "en") return logicalPath;
  const prefix = `/${locale}`;
  return logicalPath === "/" ? prefix : `${prefix}${logicalPath}`;
}

/** A bilingual override field only counts if the value for THIS locale is
 * actually filled in — an editor who only translated the English title
 * shouldn't accidentally blank out the Ukrainian one. */
function pick(value: BilingualText | undefined, locale: Locale): string | undefined {
  if (!value) return undefined;
  const localeKey = locale as "en" | "uk";
  const v = value[localeKey]?.trim();
  return v || undefined;
}

/** The SEO tab's "Robots" field is free text (e.g. "noindex, nofollow")
 * rather than a structured toggle — parsed leniently so any of the usual
 * spellings works without the admin needing to match an exact format. */
function robotsOverride(raw: string | undefined): Metadata["robots"] | undefined {
  const value = raw?.trim().toLowerCase();
  if (!value) return undefined;
  return {
    index: !value.includes("noindex"),
    follow: !value.includes("nofollow"),
  };
}

export async function buildPageMetadata(opts: {
  /** This page's own already locale-prefixed path, e.g. "/uk/services"
   * or "/" — exactly what every page already computes as `path`. */
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  /** Absolute or root-relative OG image URL override for this specific
   * page. Falls back to the site-wide default (Site Settings ›
   * defaultSeo.ogImageUrl) when omitted. */
  ogImage?: string;
  /** Set to hide a specific page from indexing (e.g. a CMS "noindex"
   * override) without touching robots.ts, which governs the whole site. */
  noindex?: boolean;
  /** SEO admin module, Phase 1 — set on every route backed by an entity
   * in src/lib/seo/entity-registry.ts (services, platforms, industries,
   * cases, blog posts, tool pages) so an override saved in
   * /admin/seo-manager takes effect here, the one place every route's
   * metadata is built. Omit for CMS `pages`-table routes, which already
   * get their own override via `pageSeo` above. */
  entity?: { type: EntityType; id: string };
}): Promise<Metadata> {
  const { path, title, description, type = "website", ogImage, noindex, entity } = opts;
  const logicalPath = logicalPathOf(path);
  const locale = localeOf(path);
  const [general, defaultSeo, pageSeo, entitySeo, template] = await Promise.all([
    getSiteGeneral(),
    getSiteDefaultSeo(),
    resolvePageSeo(logicalPath),
    entity ? resolveEntitySeo(entity.type, entity.id) : Promise.resolve(null),
    entity ? resolveSeoTemplate(entity.type) : Promise.resolve(null),
  ]);

  // Individual override > entity-type template (SEO admin module, Phase
  // 2) > the caller's own content-derived default. `pageSeo` (a CMS
  // pages-table override, essentially never present for an entity route)
  // and `entitySeo` are two possible individual-override sources checked
  // first, same as before; the template only ever applies when neither
  // set this specific field, since it's a pattern for the whole type, not
  // a per-entity value.
  const templateTitle = pick(template?.titleTemplate, locale);
  const templateDescription = pick(template?.descriptionTemplate, locale);
  const effectiveTitle =
    pick(pageSeo?.title, locale) ??
    pick(entitySeo?.title, locale) ??
    (templateTitle ? applySeoTemplate(templateTitle, { title, siteName: general.name }) : undefined) ??
    title;
  const effectiveDescription =
    pick(pageSeo?.description, locale) ??
    pick(entitySeo?.description, locale) ??
    (templateDescription
      ? applySeoTemplate(templateDescription, { title, siteName: general.name })
      : undefined) ??
    description;
  const effectiveOgTitle =
    pick(pageSeo?.ogTitle, locale) ?? pick(entitySeo?.ogTitle, locale) ?? effectiveTitle;
  const effectiveOgDescription =
    pick(pageSeo?.ogDescription, locale) ?? pick(entitySeo?.ogDescription, locale) ?? effectiveDescription;
  const effectiveOgImage = pageSeo?.ogImageUrl?.trim() || entitySeo?.ogImageUrl?.trim() || ogImage;
  const effectiveCanonical = pageSeo?.canonical?.trim() || entitySeo?.canonical?.trim() || path;
  const effectiveRobots =
    robotsOverride(pageSeo?.robots) ??
    robotsOverride(entitySeo?.robots) ??
    (noindex ? { index: false, follow: false } : undefined);
  const images = effectiveOgImage ? [effectiveOgImage] : defaultSeo.ogImageUrl ? [defaultSeo.ogImageUrl] : undefined;

  return {
    title: effectiveTitle,
    description: effectiveDescription,
    ...(effectiveRobots ? { robots: effectiveRobots } : {}),
    alternates: {
      canonical: effectiveCanonical,
      languages: {
        en: localeVariant(logicalPath, "en"),
        uk: localeVariant(logicalPath, "uk"),
        "x-default": localeVariant(logicalPath, "en"),
      },
    },
    openGraph: {
      siteName: general.name,
      title: effectiveOgTitle,
      description: effectiveOgDescription,
      url: path,
      type,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: effectiveOgTitle,
      description: effectiveOgDescription,
      images,
    },
  };
}
