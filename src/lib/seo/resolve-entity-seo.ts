// Generic per-entity SEO override lookup — the entity-type counterpart to
// src/lib/pages/resolve-page-seo.ts, used the same way by
// buildPageMetadata() (src/lib/seo/metadata.ts). Kept as its own read-only,
// no-permission-check module (same split as resolve-page-seo.ts vs the
// permission-gated src/lib/pages.ts) since this one runs on every public
// page request, not just admin requests.
import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { entitySeo } from "@/db/schema";
import { pageSeoSchema, type PageSeo } from "@/lib/seo/schema";
import type { EntityType } from "@/lib/seo/entity-registry";

/** Never throws — a DB hiccup, no override row, or a row that fails schema
 * validation are all treated the same: "no SEO override for this entity,"
 * so callers just fall back to their own hardcoded title/description. */
export async function resolveEntitySeo(type: EntityType, id: string): Promise<PageSeo | null> {
  try {
    const row = await db.query.entitySeo.findFirst({
      where: and(eq(entitySeo.entityType, type), eq(entitySeo.entityId, id)),
    });
    if (!row?.seo) return null;
    const parsed = pageSeoSchema.safeParse(row.seo);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
