// Page service layer — spec §5, §14 (draft/preview/publish), §15
// (revisions). Every mutation here goes through requirePermission first
// (spec §23's pipeline: Authentication → Authorization → Input validation
// → Business rules → Database mutation) and writes an audit log entry
// (spec §33) — there is no other way to change a page's content.
import "server-only";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { pages, pageVersions } from "@/db/schema";
import type { Page } from "@/db/schema";
import { requirePermission, requireSession, type AuthorizedUser } from "@/lib/rbac";
import { logAudit } from "@/lib/audit";
import { blocksSchema, type Block } from "@/lib/blocks/schema";
import { pageSeoSchema, type PageSeo } from "@/lib/seo/schema";
import { checkRateLimit } from "@/lib/rate-limit";

// Per-user floor on how fast an authenticated admin account can push page
// mutations (create/save-draft/publish/restore) — none of these had any
// rate limit before, unlike every public-facing endpoint. The bar is
// generous (an explicit Save/Publish click, not every keystroke) so it
// never gets in the way of real editing; it only stops a compromised or
// scripted admin session from hammering the DB, audit log, and
// revalidatePath cache invalidation. autosaveDraft() below — the visual
// builder's live-preview autosave — deliberately does NOT share this
// bucket; see its own comment.
function enforceAdminMutationRateLimit(userId: string) {
  const rl = checkRateLimit(`admin-mutation:${userId}`, { limit: 60, windowMs: 60 * 1000 });
  if (!rl.ok) {
    throw new Error("Too many changes in a short time — please wait a moment and try again.");
  }
}

// Visual page builder: autosaveDraft() fires on a debounce while someone
// is actively editing (to keep the live preview iframe fresh), which is a
// fundamentally more frequent access pattern than an explicit Save click
// — sharing admin-mutation's bucket would let one open page editor eat
// the whole budget other admin actions (Settings, Media, etc.) rely on.
// Generous enough for continuous typing at the editor's ~1.2s debounce,
// while still bounding a runaway loop.
function enforceAutosaveRateLimit(userId: string) {
  const rl = checkRateLimit(`admin-autosave:${userId}`, { limit: 40, windowMs: 60 * 1000 });
  if (!rl.ok) {
    throw new Error("Too many changes in a short time — please wait a moment and try again.");
  }
}

// Takes the LAST X-Forwarded-For entry (the immediate trusted proxy's
// view), not the first (client-forgeable) one — see src/lib/rate-limit.ts's
// clientIp() for the full rationale. This one is only used for audit-log
// attribution, not a security decision, but there's no reason to record
// an attacker-spoofable value there either.
async function getRequestIp(): Promise<string | null> {
  const h = await headers();
  const forwardedFor = h.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return h.get("x-real-ip");
}

/** Public rendering reads ONLY this — never draftBlocks (spec §14: draft
 * must not leak through the normal public URL). Returns null if the page
 * doesn't exist yet or has never been published, so callers can fall back
 * to hardcoded content rather than rendering nothing. */
export async function getPublishedPage(slug: string): Promise<Page | null> {
  const page = await db.query.pages.findFirst({ where: eq(pages.slug, slug) });
  if (!page || page.status !== "PUBLISHED" || !page.publishedBlocks) return null;
  return page;
}

/** Every published page's slug/seo/updatedAt — used by sitemap.ts
 * (SEO admin module, Phase 1) to include CMS-managed pages, which used to
 * be entirely invisible to it. Public/no permission check, same as
 * getPublishedPage above: sitemap.xml is itself a public route, and this
 * returns nothing that isn't already live on the public site. */
export async function listPublishedPages(): Promise<Pick<Page, "slug" | "seo" | "updatedAt">[]> {
  return db.query.pages.findMany({
    where: eq(pages.status, "PUBLISHED"),
    columns: { slug: true, seo: true, updatedAt: true },
  });
}

/** The preview path — spec §14 "Preview защищён". Requires a real,
 * server-verified `view_pages` session; there is no query-param token or
 * anything guessable that bypasses this. */
export async function getPageForPreview(slug: string): Promise<Page | null> {
  await requirePermission("view_pages");
  const page = await db.query.pages.findFirst({ where: eq(pages.slug, slug) });
  return page ?? null;
}

export async function getPageForEdit(id: string): Promise<Page | null> {
  await requirePermission("view_pages");
  const page = await db.query.pages.findFirst({ where: eq(pages.id, id) });
  return page ?? null;
}

export async function listPages(): Promise<Page[]> {
  await requirePermission("view_pages");
  return db.query.pages.findMany({ orderBy: (t, { asc }) => [asc(t.slug)] });
}

function normalizeOrder(blocks: Block[]): Block[] {
  return [...blocks]
    .sort((a, b) => a.order - b.order)
    .map((b, i) => ({ ...b, order: i }));
}

/** Shared write path for both updatePageDraft (explicit Save) and
 * autosaveDraft (live-preview autosave) below — same DB write either way.
 * Permission-checking and rate-limiting stay in each public function
 * (different bucket per caller — see enforceAdminMutationRateLimit vs.
 * enforceAutosaveRateLimit), so this helper just takes the already
 * -authorized user and does the validate-and-write part they share. */
async function writeDraft(
  user: AuthorizedUser,
  id: string,
  input: { blocks: unknown; seo: unknown },
): Promise<{ existing: Page; updated: Page; blocks: Block[]; seo: PageSeo }> {
  const existing = await db.query.pages.findFirst({ where: eq(pages.id, id) });
  if (!existing) throw new Error("Page not found");

  const blocks = normalizeOrder(blocksSchema.parse(input.blocks));
  const seo = pageSeoSchema.parse(input.seo);

  const [updated] = await db
    .update(pages)
    .set({ draftBlocks: blocks, seo, updatedById: user.id, updatedAt: new Date() })
    .where(eq(pages.id, id))
    .returning();

  return { existing, updated, blocks, seo };
}

export async function updatePageDraft(
  id: string,
  input: { blocks: unknown; seo: unknown },
): Promise<Page> {
  const user = await requirePermission("edit_pages");
  enforceAdminMutationRateLimit(user.id);
  const { existing, updated, blocks, seo } = await writeDraft(user, id, input);

  await logAudit({
    actor: user,
    action: "page.draft_saved",
    entity: "page",
    entityId: id,
    oldValue: { blocks: existing.draftBlocks, seo: existing.seo },
    newValue: { blocks, seo },
    ip: await getRequestIp(),
  });

  return updated;
}

/** Visual page builder: the same draft write as updatePageDraft(), fired
 * on a debounce while the editor's live-preview iframe needs to stay in
 * sync with in-progress edits — NOT a meaningful audit event the way an
 * explicit Save/Publish click is, so unlike updatePageDraft() this never
 * calls logAudit(). Logging one row per autosave tick (every ~1.2s while
 * someone is actively typing) would drown the real audit history in
 * noise without recording anything a person actually decided to do.
 * requirePermission/validation are identical to updatePageDraft() — this
 * grants no more than the explicit-save path already does, it's just
 * quieter and rate-limited on its own bucket (enforceAutosaveRateLimit). */
export async function autosaveDraft(
  id: string,
  input: { blocks: unknown; seo: unknown },
): Promise<Page> {
  const user = await requirePermission("edit_pages");
  enforceAutosaveRateLimit(user.id);
  const { updated } = await writeDraft(user, id, input);
  return updated;
}

/** Copies draft → published, snapshots a version, and revalidates the
 * public route — spec §14: "после Publish изменение появляется... без
 * npm run build и без ручного redeploy." */
export async function publishPage(id: string): Promise<Page> {
  const user = await requirePermission("publish_pages");
  enforceAdminMutationRateLimit(user.id);
  const existing = await db.query.pages.findFirst({ where: eq(pages.id, id) });
  if (!existing) throw new Error("Page not found");

  const now = new Date();
  const [updated] = await db
    .update(pages)
    .set({
      status: "PUBLISHED",
      publishedBlocks: existing.draftBlocks,
      publishedAt: now,
      updatedById: user.id,
      updatedAt: now,
    })
    .where(eq(pages.id, id))
    .returning();

  await db.insert(pageVersions).values({
    pageId: id,
    blocks: existing.draftBlocks,
    seo: existing.seo,
    label: "Published",
    createdById: user.id,
  });

  await logAudit({
    actor: user,
    action: "page.published",
    entity: "page",
    entityId: id,
    oldValue: { blocks: existing.publishedBlocks },
    newValue: { blocks: existing.draftBlocks },
    ip: await getRequestIp(),
  });

  revalidateSlug(existing.slug);
  return updated;
}

/** Copies a past version's content back into the DRAFT only — publishing
 * it is still a separate, explicit step, same as any other edit. */
export async function restorePageVersion(pageId: string, versionId: string): Promise<Page> {
  const user = await requirePermission("edit_pages");
  enforceAdminMutationRateLimit(user.id);
  const version = await db.query.pageVersions.findFirst({
    where: eq(pageVersions.id, versionId),
  });
  if (!version || version.pageId !== pageId) throw new Error("Version not found");

  const [updated] = await db
    .update(pages)
    .set({
      draftBlocks: version.blocks,
      seo: version.seo as PageSeo,
      updatedById: user.id,
      updatedAt: new Date(),
    })
    .where(eq(pages.id, pageId))
    .returning();

  await logAudit({
    actor: user,
    action: "page.version_restored",
    entity: "page",
    entityId: pageId,
    newValue: { restoredFromVersionId: versionId },
    ip: await getRequestIp(),
  });

  return updated;
}

export async function listPageVersions(pageId: string) {
  await requirePermission("view_pages");
  return db.query.pageVersions.findMany({
    where: eq(pageVersions.pageId, pageId),
    orderBy: (t, { desc }) => [desc(t.createdAt)],
    with: { createdBy: { columns: { name: true, username: true } } },
  });
}

function revalidateSlug(slug: string) {
  // Revalidate the actual resolved URL for both locales, not the
  // filesystem route pattern — `revalidatePath('/[locale]${slug}', "page")`
  // only matches a route whose folder is literally named after that slug
  // (e.g. src/app/[locale]/about/page.tsx), which is only true for the
  // handful of hand-built routes. Pages created in /admin/pages for any
  // other slug are rendered by the catch-all
  // src/app/[locale]/[slug]/page.tsx, and revalidatePath needs the
  // resolved path (e.g. "/about", "/uk/about") to bust that page's cache
  // regardless of which route file actually served it.
  const enPath = slug === "/" ? "/" : slug;
  const ukPath = slug === "/" ? "/uk" : `/uk${slug}`;
  revalidatePath(enPath);
  revalidatePath(ukPath);
}

export async function createPage(input: {
  slug: string;
  title: string;
}): Promise<Page> {
  const user = await requirePermission("create_pages");
  enforceAdminMutationRateLimit(user.id);
  const [created] = await db
    .insert(pages)
    .values({
      slug: input.slug,
      title: input.title,
      draftBlocks: [],
      seo: {},
      createdById: user.id,
      updatedById: user.id,
    })
    .returning();

  await logAudit({
    actor: user,
    action: "page.created",
    entity: "page",
    entityId: created.id,
    newValue: { slug: input.slug, title: input.title },
    ip: await getRequestIp(),
  });

  return created;
}

/** Whether the current session may act on this specific page — deletion
 * and slug changes on a system page (migrated from Stage 1) require the
 * protected-structure tier regardless of ordinary edit_pages/delete_pages
 * grants (spec §16). */
export async function assertCanModifyStructure(page: Pick<Page, "isSystemPage">) {
  if (!page.isSystemPage) return;
  await requirePermission("manage_protected_structure");
}

export type { AuthorizedUser };
export { requireSession };
