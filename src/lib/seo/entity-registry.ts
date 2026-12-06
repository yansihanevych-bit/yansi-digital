// Single source of truth for what a "SEO entity" is — SEO admin module,
// Phase 1. Everything here is read from content that already exists
// (src/content/detail-pages, src/content/cases.ts, src/content/blog-posts,
// the 4 standalone tool pages); this file just gives that content a
// uniform id/type/title/URL shape so:
//  - buildPageMetadata() (src/lib/seo/metadata.ts) knows how to look up an
//    override for any entity by (type, id),
//  - the admin's 6 entity-type list pages can enumerate what they manage,
//  - sitemap.ts can walk every indexable URL on the site in one loop,
//  - the SEO dashboard can scan for problems across all of them.
//
// Deliberately thin: no new business logic, just a map over data that's
// already the source of truth for the public pages themselves.
import type { BiString } from "@/content/detail-types";
import type { Locale } from "@/i18n/routing";
import { bt } from "@/content/detail-types";
import { allDetailPages, getDetailHref } from "@/content/detail-pages";
import type { DetailPageContent } from "@/content/detail-types";
import { blogPosts } from "@/content/blog-posts";
import { casesContent } from "@/content/cases";
import { utmGeneratorContent } from "@/content/utm-generator";
import { googleAdsGeneratorContent } from "@/content/google-ads-generator";
import { aiVideoContent } from "@/content/ai-video";

export type EntityType = "service" | "platform" | "industry" | "blog" | "case" | "tool";

export interface EntitySummary {
  id: string;
  type: EntityType;
  title: BiString;
  /** Locale-independent path, e.g. "/services/foo", "/blog/my-post" —
   * exactly what each route's own generateMetadata already computes as
   * its "logical" (unprefixed) path. */
  logicalPath: string;
}

export interface EntitySection {
  type: EntityType;
  label: string;
  /** Admin route segment: /admin/seo-manager/{adminSlug}. */
  adminSlug: string;
}

export const ENTITY_SECTIONS: EntitySection[] = [
  { type: "service", label: "Services", adminSlug: "services" },
  { type: "platform", label: "Web Dev Platforms", adminSlug: "platforms" },
  { type: "industry", label: "Industries", adminSlug: "industries" },
  { type: "case", label: "Cases", adminSlug: "cases" },
  { type: "blog", label: "Blog", adminSlug: "blog" },
  { type: "tool", label: "Tools", adminSlug: "tools" },
];

/** Which admin section (and entity type) a DetailPageContent belongs to.
 * Exported so buildDetailMetadata (src/components/DetailPageTemplate.tsx)
 * can pass the right `entity.type` without duplicating this mapping. */
export function detailPageType(category: DetailPageContent["category"]): EntityType {
  // Per the site owner's own grouping choice: "services" covers both the
  // marketing pages (/services/[slug]) and the development pages
  // (standalone routes like /custom-ai-agents) as one admin section;
  // platform (/web-development-services/[slug]) is its own section, and
  // industry keeps its existing separate section too.
  if (category === "platform") return "platform";
  if (category === "industry") return "industry";
  return "service";
}

function fromDetailPage(p: DetailPageContent): EntitySummary {
  return {
    id: p.slug,
    type: detailPageType(p.category),
    title: p.svcTitle,
    logicalPath: getDetailHref(p),
  };
}

const TOOL_PAGES: EntitySummary[] = [
  {
    id: "calculator",
    type: "tool",
    title: { en: "Project Cost Calculator", uk: "Калькулятор вартості проєкту" },
    logicalPath: "/calculator",
  },
  {
    id: "utm-generator",
    type: "tool",
    title: {
      en: `${utmGeneratorContent.heroHl1.en} ${utmGeneratorContent.heroHl2.en}`,
      uk: `${utmGeneratorContent.heroHl1.uk} ${utmGeneratorContent.heroHl2.uk}`,
    },
    logicalPath: "/utm-generator",
  },
  {
    id: "google-ads-generator",
    type: "tool",
    title: {
      en: `${googleAdsGeneratorContent.heroHl1.en} ${googleAdsGeneratorContent.heroHl2.en}`,
      uk: `${googleAdsGeneratorContent.heroHl1.uk} ${googleAdsGeneratorContent.heroHl2.uk}`,
    },
    logicalPath: "/google-ads-generator",
  },
  {
    id: "videoproduction",
    type: "tool",
    title: { en: aiVideoContent.seo.title, uk: aiVideoContent.seo.title },
    logicalPath: "/videoproduction",
  },
];

export function listEntities(type: EntityType): EntitySummary[] {
  switch (type) {
    case "service":
    case "platform":
    case "industry":
      return allDetailPages.filter((p) => detailPageType(p.category) === type).map(fromDetailPage);
    case "blog":
      return blogPosts.map((p) => ({ id: p.slug, type: "blog" as const, title: p.title, logicalPath: `/blog/${p.slug}` }));
    case "case":
      return casesContent.cases.map((c) => ({ id: c.slug, type: "case" as const, title: c.title, logicalPath: `/cases/${c.slug}` }));
    case "tool":
      return TOOL_PAGES;
  }
}

export function listAllEntities(): EntitySummary[] {
  return ENTITY_SECTIONS.flatMap((s) => listEntities(s.type));
}

export function getEntity(type: EntityType, id: string): EntitySummary | undefined {
  return listEntities(type).find((e) => e.id === id);
}

/** Maps an admin URL segment ("services", "platforms", ...) back to its
 * EntityType — used by the single dynamic /admin/seo-manager/[section]
 * route so there's one list+editor implementation, not six. */
export function sectionByAdminSlug(adminSlug: string): EntitySection | undefined {
  return ENTITY_SECTIONS.find((s) => s.adminSlug === adminSlug);
}

/** This entity's real, locale-prefixed URL — same "/uk" prefix convention
 * every route in this app already applies to its own `path`. */
export function entityUrl(entity: Pick<EntitySummary, "logicalPath">, locale: Locale): string {
  if (locale === "en") return entity.logicalPath;
  return entity.logicalPath === "/" ? "/uk" : `/uk${entity.logicalPath}`;
}

export function entityTitle(entity: EntitySummary, locale: Locale): string {
  return bt(entity.title, locale);
}
