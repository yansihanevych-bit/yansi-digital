import type { DetailPageContent } from "../detail-types";
import { marketingPages } from "./marketing";
import { developmentPages } from "./development";
import { platformPages } from "./platforms";
import { industryPages } from "./industries";

export const allDetailPages: DetailPageContent[] = [
  ...marketingPages,
  ...developmentPages,
  ...platformPages,
  ...industryPages,
];

const bySlug = new Map(allDetailPages.map((p) => [p.slug, p]));

export function getDetailPage(slug: string): DetailPageContent | undefined {
  return bySlug.get(slug);
}

/**
 * Builds this page's real URL. The original site's "Other services" links
 * pointed at pages that never existed (analytics-data.html, ai-automation.html,
 * etc. — none of the 26 real pages), so related-service links are computed
 * from real content instead of ported verbatim.
 */
export function getDetailHref(page: Pick<DetailPageContent, "slug" | "category">): string {
  switch (page.category) {
    case "marketing":
      return `/services/${page.slug}`;
    case "development":
      return `/${page.slug}`;
    case "platform":
      return `/web-development-services/${page.slug}`;
    case "industry":
      return `/industries/${page.slug}`;
  }
}

/** Up to 5 other real pages in the same category, for the "Other services" section. */
export function getRelatedPages(current: DetailPageContent, max = 5): DetailPageContent[] {
  return allDetailPages.filter((p) => p.category === current.category && p.slug !== current.slug).slice(0, max);
}

export { marketingPages, developmentPages, platformPages, industryPages };
