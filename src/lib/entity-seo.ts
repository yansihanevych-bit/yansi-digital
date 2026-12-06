// Entity SEO admin service layer — SEO admin module, Phase 1. Same
// pipeline as every other admin mutation in this codebase (requirePermission
// → Zod → DB write → logAudit, see src/lib/media.ts for the file this one
// is patterned after): reuses the existing `manage_settings` permission
// rather than adding new `seo.*` permissions this phase (Settings/
// Analytics already gate on it the same way).
import "server-only";
import { headers } from "next/headers";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db/client";
import { entitySeo } from "@/db/schema";
import { requirePermission } from "@/lib/rbac";
import { logAudit } from "@/lib/audit";
import { checkRateLimit } from "@/lib/rate-limit";
import { pageSeoSchema, emptyPageSeo, type PageSeo } from "@/lib/seo/schema";
import {
  listEntities,
  getEntity,
  entityUrl,
  entityTitle,
  ENTITY_SECTIONS,
  type EntityType,
  type EntitySummary,
} from "@/lib/seo/entity-registry";
import { resolveSeoTemplate, applySeoTemplate } from "@/lib/seo/resolve-seo-template";
import { computeSeoScore } from "@/lib/seo/score";
import { getSiteGeneral, getSiteDefaultSeo } from "@/lib/settings";

function enforceAdminMutationRateLimit(userId: string) {
  const rl = checkRateLimit(`admin-mutation:${userId}`, { limit: 60, windowMs: 60 * 1000 });
  if (!rl.ok) {
    throw new Error("Too many changes in a short time — please wait a moment and try again.");
  }
}

async function getRequestIp(): Promise<string | null> {
  const h = await headers();
  const forwardedFor = h.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return h.get("x-real-ip");
}

export type EntitySeoStatus = EntitySummary & {
  hasOverride: boolean;
  sitemapEnabled: boolean;
  noindex: boolean;
  /** 0–100, src/lib/seo/score.ts — SEO admin module, Phase 2. */
  score: number;
};

/** Every entity of one type, joined with whether it has an SEO override —
 * backs each admin section's list page (Services, Platforms, Industries,
 * Cases, Blog, Tools). */
export async function listEntitySeoStatus(type: EntityType): Promise<EntitySeoStatus[]> {
  await requirePermission("manage_settings");
  const entities = listEntities(type);
  if (entities.length === 0) return [];
  const [rows, template, general, defaultSeo] = await Promise.all([
    db.query.entitySeo.findMany({ where: eq(entitySeo.entityType, type) }),
    resolveSeoTemplate(type),
    getSiteGeneral(),
    getSiteDefaultSeo(),
  ]);
  const byId = new Map(rows.map((r) => [r.entityId, r]));
  return entities.map((e) => {
    const row = byId.get(e.id);
    const parsed = row ? pageSeoSchema.safeParse(row.seo) : undefined;
    const seo = parsed?.success ? parsed.data : undefined;
    const sitemapEnabled = seo?.sitemapEnabled ?? true;
    const noindex = Boolean(seo?.robots?.toLowerCase().includes("noindex"));

    const registryTitle = entityTitle(e, "en");
    const templateTitle = template?.titleTemplate?.en?.trim();
    const templateDescription = template?.descriptionTemplate?.en?.trim();
    const effectiveTitle =
      seo?.title?.en?.trim() ||
      (templateTitle ? applySeoTemplate(templateTitle, { title: registryTitle, siteName: general.name }) : "") ||
      registryTitle;
    const effectiveDescription =
      seo?.description?.en?.trim() ||
      (templateDescription
        ? applySeoTemplate(templateDescription, { title: registryTitle, siteName: general.name })
        : undefined) ||
      null;

    const { total: score } = computeSeoScore({
      title: effectiveTitle,
      description: effectiveDescription,
      hasH1Override: Boolean(seo?.h1 && (seo.h1.en.trim() || seo.h1.uk.trim())),
      h1Bilingual: seo?.h1,
      canonicalOverride: seo?.canonical?.trim() || undefined,
      robots: seo?.robots,
      sitemapEnabled,
      hasOgImage: Boolean(seo?.ogImageUrl?.trim() || defaultSeo.ogImageUrl?.trim()),
      url: e.logicalPath,
    });

    return {
      ...e,
      hasOverride: Boolean(row),
      sitemapEnabled,
      noindex,
      score,
    };
  });
}

/** Every entity across every type with its SEO Score — backs the SEO
 * Dashboard's "Average score" stat and its "below 70" drill-down link.
 * Just fans out to listEntitySeoStatus per type rather than duplicating
 * its scoring logic. */
export async function listAllEntityScores(): Promise<EntitySeoStatus[]> {
  const results = await Promise.all(ENTITY_SECTIONS.map((s) => listEntitySeoStatus(s.type)));
  return results.flat();
}

/** All entity_seo rows across every type, for the SEO Dashboard's
 * site-wide health checks. */
export async function listAllEntitySeoRows() {
  await requirePermission("manage_settings");
  return db.query.entitySeo.findMany();
}

export async function getEntitySeoForEdit(
  type: EntityType,
  id: string,
): Promise<{ entity: EntitySummary; seo: PageSeo; previewUrl: string }> {
  await requirePermission("manage_settings");
  const entity = getEntity(type, id);
  if (!entity) throw new Error("Not found.");

  const row = await db.query.entitySeo.findFirst({
    where: and(eq(entitySeo.entityType, type), eq(entitySeo.entityId, id)),
  });
  const parsed = row ? pageSeoSchema.safeParse(row.seo) : undefined;
  const seo = parsed?.success ? parsed.data : emptyPageSeo;

  return { entity, seo, previewUrl: `https://yan-si.io${entityUrl(entity, "en")}` };
}

export async function upsertEntitySeo(type: EntityType, id: string, input: unknown): Promise<PageSeo> {
  const user = await requirePermission("manage_settings");
  enforceAdminMutationRateLimit(user.id);

  const entity = getEntity(type, id);
  if (!entity) throw new Error("Not found.");

  const seo = pageSeoSchema.parse(input);

  const existing = await db.query.entitySeo.findFirst({
    where: and(eq(entitySeo.entityType, type), eq(entitySeo.entityId, id)),
  });

  await db
    .insert(entitySeo)
    .values({ entityType: type, entityId: id, seo, updatedById: user.id })
    .onConflictDoUpdate({
      target: [entitySeo.entityType, entitySeo.entityId],
      set: { seo, updatedById: user.id, updatedAt: new Date() },
    });

  await logAudit({
    actor: user,
    action: "entity_seo.updated",
    entity: `entity_seo:${type}`,
    entityId: id,
    oldValue: existing?.seo ?? null,
    newValue: seo,
    ip: await getRequestIp(),
  });

  return seo;
}

// Bulk actions — SEO admin module, Phase 2. Applied from the row
// checkboxes on each /admin/seo-manager/[section] list page. One
// permission check and one audit-log entry per batch (not one per row),
// per the approved plan — an audit log full of 40 identical single-row
// entries from one click would be noise, not a useful history.
export type BulkSeoAction =
  | { action: "setRobotsFlag"; token: "noindex" | "nofollow"; value: boolean }
  | { action: "setSitemapEnabled"; value: boolean }
  | { action: "removeOverride" };

/** Adds/removes one lowercase token (e.g. "noindex") from the free-text
 * Robots field without disturbing anything else an editor typed in there
 * by hand — same lenient, comma-separated parsing buildPageMetadata()
 * already applies when reading this field back. */
function setRobotsToken(existing: string | undefined, token: string, value: boolean): string {
  const parts = (existing ?? "")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  const without = parts.filter((p) => p.toLowerCase() !== token);
  const next = value ? [...without, token] : without;
  return next.join(", ");
}

function applyBulkAction(current: PageSeo, action: Exclude<BulkSeoAction, { action: "removeOverride" }>): PageSeo {
  if (action.action === "setRobotsFlag") {
    return { ...current, robots: setRobotsToken(current.robots, action.token, action.value) };
  }
  return { ...current, sitemapEnabled: action.value };
}

export async function bulkUpdateEntitySeo(type: EntityType, ids: string[], action: BulkSeoAction): Promise<void> {
  const user = await requirePermission("manage_settings");
  enforceAdminMutationRateLimit(user.id);
  if (ids.length === 0) return;

  if (action.action === "removeOverride") {
    await db.delete(entitySeo).where(and(eq(entitySeo.entityType, type), inArray(entitySeo.entityId, ids)));
  } else {
    const rows = await db.query.entitySeo.findMany({
      where: and(eq(entitySeo.entityType, type), inArray(entitySeo.entityId, ids)),
    });
    const byId = new Map(rows.map((r) => [r.entityId, r]));
    for (const id of ids) {
      const row = byId.get(id);
      const parsed = row ? pageSeoSchema.safeParse(row.seo) : undefined;
      const current = parsed?.success ? parsed.data : {};
      const next = applyBulkAction(current, action);
      await db
        .insert(entitySeo)
        .values({ entityType: type, entityId: id, seo: next, updatedById: user.id })
        .onConflictDoUpdate({
          target: [entitySeo.entityType, entitySeo.entityId],
          set: { seo: next, updatedById: user.id, updatedAt: new Date() },
        });
    }
  }

  await logAudit({
    actor: user,
    action: "entity_seo.bulk_updated",
    entity: `entity_seo:${type}`,
    newValue: { ids, action },
    ip: await getRequestIp(),
  });
}

export async function removeEntitySeo(type: EntityType, id: string): Promise<void> {
  const user = await requirePermission("manage_settings");
  enforceAdminMutationRateLimit(user.id);

  const existing = await db.query.entitySeo.findFirst({
    where: and(eq(entitySeo.entityType, type), eq(entitySeo.entityId, id)),
  });
  if (!existing) return;

  await db.delete(entitySeo).where(and(eq(entitySeo.entityType, type), eq(entitySeo.entityId, id)));

  await logAudit({
    actor: user,
    action: "entity_seo.removed",
    entity: `entity_seo:${type}`,
    entityId: id,
    oldValue: existing.seo,
    ip: await getRequestIp(),
  });
}
