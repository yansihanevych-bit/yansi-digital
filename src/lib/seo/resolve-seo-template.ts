// Read-only SEO template lookup — SEO admin module, Phase 2. Same
// contract and same reason for existing as src/lib/seo/resolve-entity-seo.ts:
// runs on every public request for an entity route, so it's kept separate
// from the permission-gated admin service (src/lib/seo-templates.ts) and
// never throws.
import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { seoTemplates } from "@/db/schema";
import { bilingualText, type BilingualText } from "@/lib/blocks/schema";
import type { EntityType } from "@/lib/seo/entity-registry";

export type SeoTemplate = {
  titleTemplate?: BilingualText;
  descriptionTemplate?: BilingualText;
};

/** Never throws — a DB hiccup, no template row, or a row that fails
 * schema validation are all treated the same: "no template for this
 * type," so buildPageMetadata() just falls through to the content
 * default, same as an absent entity_seo override. */
export async function resolveSeoTemplate(type: EntityType): Promise<SeoTemplate | null> {
  try {
    const row = await db.query.seoTemplates.findFirst({ where: eq(seoTemplates.entityType, type) });
    if (!row) return null;
    const titleTemplate = bilingualText.safeParse(row.titleTemplate);
    const descriptionTemplate = bilingualText.safeParse(row.descriptionTemplate);
    if (!titleTemplate.success && !descriptionTemplate.success) return null;
    return {
      titleTemplate: titleTemplate.success ? titleTemplate.data : undefined,
      descriptionTemplate: descriptionTemplate.success ? descriptionTemplate.data : undefined,
    };
  } catch {
    return null;
  }
}

/** Plain `{token}` substitution — the only two tokens actually available
 * for every entity type today (see the Phase 2 plan for why: these are
 * the only two pieces of data every entity type has). Unknown tokens are
 * left as-is rather than stripped, so a typo'd `{tilte}` is visibly wrong
 * in the preview instead of silently vanishing. */
export function applySeoTemplate(template: string, vars: { title: string; siteName: string }): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    if (key === "title") return vars.title;
    if (key === "siteName") return vars.siteName;
    return match;
  });
}
