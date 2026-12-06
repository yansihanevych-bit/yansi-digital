// Global Site Settings service layer — spec §18. Same pipeline as
// src/lib/pages.ts (Authentication → Authorization → Validation →
// Mutation → Audit, spec §23), but simpler: settings have no draft/
// publish workflow of their own (spec §18 says changes apply "после
// сохранения" — on save, immediately), so there's just one value per key,
// read by everyone and written only by manage_settings.
import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { settings, pages } from "@/db/schema";
import { requirePermission } from "@/lib/rbac";
import { logAudit } from "@/lib/audit";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  SITE_GENERAL_KEY,
  SITE_DEFAULT_SEO_KEY,
  SITE_TRACKING_KEY,
  SEO_ROBOTS_RULES_KEY,
  siteGeneralSchema,
  siteDefaultSeoSchema,
  siteTrackingSchema,
  robotsRulesSchema,
  defaultSiteGeneral,
  defaultSiteDefaultSeo,
  defaultSiteTracking,
  defaultRobotsRules,
  type SiteGeneral,
  type SiteDefaultSeo,
  type SiteTracking,
  type RobotsRules,
} from "@/lib/settings/schema";

// See src/lib/rate-limit.ts's clientIp() — last entry, not first, is the
// one a client can't forge.
async function getRequestIp(): Promise<string | null> {
  const h = await headers();
  const forwardedFor = h.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return h.get("x-real-ip");
}

async function readSetting(key: string): Promise<unknown> {
  const row = await db.query.settings.findFirst({ where: eq(settings.key, key) });
  return row?.value;
}

/** Public, permission-free reads — every page on the site calls these
 * (root layout's metadata + JSON-LD). Never throws: a missing row or a
 * row that fails validation both resolve to the hardcoded defaults above,
 * the same way resolveHomeBlocks() falls back for page content, so a bad
 * settings row can never break every page on the site at once. */
// Wrapped in React's cache() so the root layout's generateMetadata() and
// its page component — both of which need these on every request — only
// hit the DB once per request instead of twice.
export const getSiteGeneral = cache(async (): Promise<SiteGeneral> => {
  try {
    const parsed = siteGeneralSchema.safeParse(await readSetting(SITE_GENERAL_KEY));
    return parsed.success ? parsed.data : defaultSiteGeneral;
  } catch {
    return defaultSiteGeneral;
  }
});

export const getSiteDefaultSeo = cache(async (): Promise<SiteDefaultSeo> => {
  try {
    const parsed = siteDefaultSeoSchema.safeParse(await readSetting(SITE_DEFAULT_SEO_KEY));
    return parsed.success ? parsed.data : defaultSiteDefaultSeo;
  } catch {
    return defaultSiteDefaultSeo;
  }
});

export async function getSiteSettingsForEdit(): Promise<{ general: SiteGeneral; defaultSeo: SiteDefaultSeo }> {
  await requirePermission("manage_settings");
  const [general, defaultSeo] = await Promise.all([getSiteGeneral(), getSiteDefaultSeo()]);
  return { general, defaultSeo };
}

export async function updateSiteSettings(input: {
  general: unknown;
  defaultSeo: unknown;
}): Promise<{ general: SiteGeneral; defaultSeo: SiteDefaultSeo }> {
  const user = await requirePermission("manage_settings");
  // Same floor as page mutations (src/lib/pages.ts) — no admin Server
  // Action had any rate limit before this.
  const rl = checkRateLimit(`admin-mutation:${user.id}`, { limit: 60, windowMs: 60 * 1000 });
  if (!rl.ok) {
    throw new Error("Too many changes in a short time — please wait a moment and try again.");
  }

  const general = siteGeneralSchema.parse(input.general);
  const defaultSeo = siteDefaultSeoSchema.parse(input.defaultSeo);

  const [oldGeneral, oldDefaultSeo] = await Promise.all([getSiteGeneral(), getSiteDefaultSeo()]);

  await db.transaction(async (tx) => {
    await tx
      .insert(settings)
      .values({ key: SITE_GENERAL_KEY, value: general, updatedById: user.id })
      .onConflictDoUpdate({
        target: settings.key,
        set: { value: general, updatedById: user.id, updatedAt: new Date() },
      });
    await tx
      .insert(settings)
      .values({ key: SITE_DEFAULT_SEO_KEY, value: defaultSeo, updatedById: user.id })
      .onConflictDoUpdate({
        target: settings.key,
        set: { value: defaultSeo, updatedById: user.id, updatedAt: new Date() },
      });
  });

  await logAudit({
    actor: user,
    action: "settings.site_updated",
    entity: "settings",
    oldValue: { general: oldGeneral, defaultSeo: oldDefaultSeo },
    newValue: { general, defaultSeo },
    ip: await getRequestIp(),
  });

  // The root [locale] layout reads these settings for EVERY route (title
  // template, JSON-LD, contact/social info) — a "layout" revalidation
  // invalidates it and every page beneath it in one call, matching spec
  // §18's "используются публичным сайтом автоматически после
  // сохранения" with no rebuild.
  revalidatePath("/[locale]", "layout");

  return { general, defaultSeo };
}

// Analytics & Tracking — spec §19. Same public-read/cache()/safe-default
// shape as getSiteGeneral() above; gated behind manage_analytics rather
// than manage_settings for edits, since it's grouped with Leads under
// "Marketing" in the admin nav, not "System".
export const getSiteTracking = cache(async (): Promise<SiteTracking> => {
  try {
    const parsed = siteTrackingSchema.safeParse(await readSetting(SITE_TRACKING_KEY));
    return parsed.success ? parsed.data : defaultSiteTracking;
  } catch {
    return defaultSiteTracking;
  }
});

export async function getTrackingSettingsForEdit(): Promise<SiteTracking> {
  await requirePermission("manage_analytics");
  return getSiteTracking();
}

export async function updateSiteTracking(input: unknown): Promise<SiteTracking> {
  const user = await requirePermission("manage_analytics");
  const rl = checkRateLimit(`admin-mutation:${user.id}`, { limit: 60, windowMs: 60 * 1000 });
  if (!rl.ok) {
    throw new Error("Too many changes in a short time — please wait a moment and try again.");
  }

  const tracking = siteTrackingSchema.parse(input);
  const old = await getSiteTracking();

  await db
    .insert(settings)
    .values({ key: SITE_TRACKING_KEY, value: tracking, updatedById: user.id })
    .onConflictDoUpdate({
      target: settings.key,
      set: { value: tracking, updatedById: user.id, updatedAt: new Date() },
    });

  await logAudit({
    actor: user,
    action: "settings.tracking_updated",
    entity: "settings",
    oldValue: old,
    newValue: tracking,
    ip: await getRequestIp(),
  });

  // Tracking scripts render in the root [locale] layout for every route —
  // same reasoning as updateSiteSettings()'s revalidation above.
  revalidatePath("/[locale]", "layout");

  return tracking;
}

// robots.txt rules — SEO admin module, Phase 2. Same public-read/cache()/
// safe-default shape as getSiteGeneral() above; src/app/robots.ts calls
// this to build the actual served file. Edits gated behind
// manage_settings (grouped with the rest of the SEO module, not
// Analytics) — see src/lib/settings/schema.ts's own comment on why this
// is a structured list, not free text.
export const getRobotsRules = cache(async (): Promise<RobotsRules> => {
  try {
    const parsed = robotsRulesSchema.safeParse(await readSetting(SEO_ROBOTS_RULES_KEY));
    return parsed.success ? parsed.data : defaultRobotsRules;
  } catch {
    return defaultRobotsRules;
  }
});

export async function getRobotsRulesForEdit(): Promise<RobotsRules> {
  await requirePermission("manage_settings");
  return getRobotsRules();
}

export async function updateRobotsRules(input: unknown): Promise<RobotsRules> {
  const user = await requirePermission("manage_settings");
  const rl = checkRateLimit(`admin-mutation:${user.id}`, { limit: 60, windowMs: 60 * 1000 });
  if (!rl.ok) {
    throw new Error("Too many changes in a short time — please wait a moment and try again.");
  }

  const rules = robotsRulesSchema.parse(input);
  const old = await getRobotsRules();

  await db
    .insert(settings)
    .values({ key: SEO_ROBOTS_RULES_KEY, value: rules, updatedById: user.id })
    .onConflictDoUpdate({
      target: settings.key,
      set: { value: rules, updatedById: user.id, updatedAt: new Date() },
    });

  await logAudit({
    actor: user,
    action: "settings.robots_rules_updated",
    entity: "settings",
    oldValue: old,
    newValue: rules,
    ip: await getRequestIp(),
  });

  // robots.txt itself is a top-level route (src/app/robots.ts), not
  // nested under [locale] — revalidate it directly rather than the
  // "/[locale]" layout path the other settings updates use.
  revalidatePath("/robots.txt");

  return rules;
}

// Site Settings' "Protected structure" panel — spec §16. Read-only
// overview of which pages carry the isSystemPage flag (pages migrated
// from Stage 1, whose slug/deletion is locked behind
// manage_protected_structure regardless of ordinary edit_pages/
// delete_pages grants — see assertCanModifyStructure() in
// src/lib/pages.ts). Deliberately its own minimal query rather than
// reusing listPages() (which requires view_pages): a role could plausibly
// have manage_settings without view_pages, and this only ever needs 3
// columns.
export type ProtectedPageOverview = { id: string; slug: string; title: string; status: string };

export async function listProtectedPagesOverview(): Promise<ProtectedPageOverview[]> {
  await requirePermission("manage_settings");
  return db.query.pages.findMany({
    where: eq(pages.isSystemPage, true),
    columns: { id: true, slug: true, title: true, status: true },
    orderBy: (t, { asc }) => [asc(t.slug)],
  });
}

/** Manual "flush the cache" escape hatch for an admin who changed
 * something and doesn't want to wait — every real mutation already calls
 * its own targeted revalidatePath(), so this is a blunt fallback, not
 * something normal editing ever needs. */
export async function revalidateEverything(): Promise<void> {
  const user = await requirePermission("manage_settings");
  const rl = checkRateLimit(`admin-mutation:${user.id}`, { limit: 10, windowMs: 60 * 1000 });
  if (!rl.ok) {
    throw new Error("Too many changes in a short time — please wait a moment and try again.");
  }

  revalidatePath("/[locale]", "layout");
  revalidatePath("/[locale]/[slug]", "layout");

  await logAudit({
    actor: user,
    action: "settings.cache_revalidated",
    entity: "settings",
    ip: await getRequestIp(),
  });
}
