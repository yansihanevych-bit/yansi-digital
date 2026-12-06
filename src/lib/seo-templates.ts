// SEO Templates admin service layer — SEO admin module, Phase 2. Same
// pipeline as src/lib/entity-seo.ts (requirePermission → Zod → DB write →
// logAudit), reusing `manage_settings` per the approved plan. One row per
// entity TYPE (see src/db/schema.ts's own comment on seo_templates), so
// there's no per-id lookup the way entity_seo needs — just 6 rows, at most.
import "server-only";
import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { seoTemplates } from "@/db/schema";
import { requirePermission } from "@/lib/rbac";
import { logAudit } from "@/lib/audit";
import { checkRateLimit } from "@/lib/rate-limit";
import { bilingualText, type BilingualText } from "@/lib/blocks/schema";
import { ENTITY_SECTIONS, listEntities, entityTitle, type EntityType } from "@/lib/seo/entity-registry";

async function getRequestIp(): Promise<string | null> {
  const h = await headers();
  const forwardedFor = h.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return h.get("x-real-ip");
}

const emptyBilingual: BilingualText = { en: "", uk: "" };

export type SeoTemplateForEdit = {
  entityType: EntityType;
  label: string;
  titleTemplate: BilingualText;
  descriptionTemplate: BilingualText;
  /** The first entity of this type, en/uk title — used to render a live
   * "here's what this would look like" example in the admin UI. Undefined
   * only for a type with zero entities (shouldn't happen today, but
   * content is free to shrink to nothing without this screen crashing). */
  exampleTitle?: { en: string; uk: string };
};

export async function getTemplatesForEdit(): Promise<SeoTemplateForEdit[]> {
  await requirePermission("manage_settings");
  const rows = await db.query.seoTemplates.findMany();
  const byType = new Map(rows.map((r) => [r.entityType, r]));

  return ENTITY_SECTIONS.map((section) => {
    const row = byType.get(section.type);
    const title = bilingualText.safeParse(row?.titleTemplate);
    const description = bilingualText.safeParse(row?.descriptionTemplate);
    const example = listEntities(section.type)[0];
    return {
      entityType: section.type,
      label: section.label,
      titleTemplate: title.success ? title.data : emptyBilingual,
      descriptionTemplate: description.success ? description.data : emptyBilingual,
      exampleTitle: example
        ? { en: entityTitle(example, "en"), uk: entityTitle(example, "uk") }
        : undefined,
    };
  });
}

export async function updateSeoTemplate(
  type: EntityType,
  input: { titleTemplate: unknown; descriptionTemplate: unknown },
): Promise<{ titleTemplate: BilingualText; descriptionTemplate: BilingualText }> {
  const user = await requirePermission("manage_settings");
  const rl = checkRateLimit(`admin-mutation:${user.id}`, { limit: 60, windowMs: 60 * 1000 });
  if (!rl.ok) {
    throw new Error("Too many changes in a short time — please wait a moment and try again.");
  }

  const titleTemplate = bilingualText.parse(input.titleTemplate);
  const descriptionTemplate = bilingualText.parse(input.descriptionTemplate);

  const existing = await db.query.seoTemplates.findFirst({ where: eq(seoTemplates.entityType, type) });

  await db
    .insert(seoTemplates)
    .values({ entityType: type, titleTemplate, descriptionTemplate, updatedById: user.id })
    .onConflictDoUpdate({
      target: seoTemplates.entityType,
      set: { titleTemplate, descriptionTemplate, updatedById: user.id, updatedAt: new Date() },
    });

  await logAudit({
    actor: user,
    action: "seo_template.updated",
    entity: "seo_templates",
    entityId: type,
    oldValue: existing ? { titleTemplate: existing.titleTemplate, descriptionTemplate: existing.descriptionTemplate } : null,
    newValue: { titleTemplate, descriptionTemplate },
    ip: await getRequestIp(),
  });

  return { titleTemplate, descriptionTemplate };
}
