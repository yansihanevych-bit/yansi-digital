"use server";

// Server actions backing the page editor UI. Every one of these is a thin
// wrapper around src/lib/pages.ts — the actual permission checks, Zod
// validation, and audit logging all live there (spec §23's pipeline), so
// this file's only job is translating between form/client state and that
// service layer, and turning thrown errors into a message the UI can show
// instead of a Next.js error boundary.
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { createPage, updatePageDraft, autosaveDraft, publishPage, restorePageVersion, getPageForEdit } from "@/lib/pages";
import { ForbiddenError, UnauthorizedError } from "@/lib/rbac";
import { buildHomeBlocks } from "@/lib/pages/home-defaults";
import type { Block } from "@/lib/blocks/schema";
import type { PageSeo } from "@/lib/seo/schema";

export type ActionResult = { ok: true } | { ok: false; error: string };
export type RestoreResult =
  | { ok: true; blocks: Block[]; seo: PageSeo }
  | { ok: false; error: string };

/** A ZodError's own .message is the full issue list pretty-printed as
 * JSON — technically accurate, useless to a business user filling in a
 * form. Surface just the first issue's human-readable message instead. */
function describeError(err: unknown): string {
  if (err instanceof UnauthorizedError) return "Your session has expired — please sign in again.";
  if (err instanceof ForbiddenError) return "You don't have permission to do that.";
  if (err instanceof ZodError) {
    const issue = err.issues[0];
    if (!issue) return "That data isn't valid.";
    const where = issue.path.length ? ` (${issue.path.join(".")})` : "";
    return `${issue.message}${where}`;
  }
  if (err instanceof Error) return err.message;
  return "Something went wrong.";
}

export type CreatePageState = { error?: string };

export async function createPageAction(
  _prev: CreatePageState,
  formData: FormData,
): Promise<CreatePageState> {
  const slug = String(formData.get("slug") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();

  if (!slug.startsWith("/")) {
    return { error: 'Slug must start with "/" (e.g. /about).' };
  }
  if (slug.length > 1 && slug.endsWith("/")) {
    return { error: "Slug should not end with a trailing slash." };
  }
  if (!title) {
    return { error: "Title is required." };
  }

  let created;
  try {
    created = await createPage({ slug, title });
  } catch (err) {
    return { error: describeError(err) };
  }

  revalidatePath("/admin/pages");
  redirect(`/admin/pages/${created.id}`);
}

export async function saveDraftAction(
  pageId: string,
  blocks: Block[],
  seo: PageSeo,
): Promise<ActionResult> {
  try {
    await updatePageDraft(pageId, { blocks, seo });
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  revalidatePath(`/admin/pages/${pageId}`);
  return { ok: true };
}

/** Visual page builder: the debounced, silent counterpart to
 * saveDraftAction — see autosaveDraft()'s own comment in src/lib/pages.ts
 * for why this skips the audit log. Does NOT revalidatePath the admin
 * list page the way saveDraftAction does: nothing there displays draft
 * content, so there's nothing for a background autosave tick to refresh. */
export async function autosaveDraftAction(
  pageId: string,
  blocks: Block[],
  seo: PageSeo,
): Promise<ActionResult> {
  try {
    await autosaveDraft(pageId, { blocks, seo });
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  return { ok: true };
}

export async function publishAction(pageId: string): Promise<ActionResult> {
  try {
    await publishPage(pageId);
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  revalidatePath(`/admin/pages/${pageId}`);
  revalidatePath("/admin/pages");
  return { ok: true };
}

export async function restoreVersionAction(pageId: string, versionId: string): Promise<RestoreResult> {
  let restored;
  try {
    restored = await restorePageVersion(pageId, versionId);
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  revalidatePath(`/admin/pages/${pageId}`);
  // Return the restored draft content directly rather than relying on the
  // caller's router.refresh() to pick it up: PageEditor is a client
  // component whose `blocks`/`seo` state is seeded from props only once,
  // on mount (React doesn't re-run useState's initializer on a refreshed
  // server render) — so without this, clicking "Restore" updated the
  // database but the editor kept showing the pre-restore content until a
  // full page reload, looking like the restore silently did nothing.
  return { ok: true, blocks: restored.draftBlocks as Block[], seo: restored.seo as PageSeo };
}

/** "/" only. The home page's blocks were seeded once, at bootstrap time,
 * from src/content/home.ts — a later wording fix in that source file
 * (e.g. removing "we"/"our" language for a one-person business) has no
 * effect on the live site by itself, because public rendering reads the
 * database row, not the source file. This pulls the CURRENT home.ts copy
 * into the draft for review, through the exact same validated/audited
 * updatePageDraft() pipeline as a manual edit — it never touches SEO and
 * never publishes on its own, so nothing goes live until the normal
 * Publish button is clicked afterwards. */
export async function resyncHomeDefaultsAction(pageId: string): Promise<RestoreResult> {
  let updated;
  try {
    const existing = await getPageForEdit(pageId);
    if (!existing) throw new Error("Page not found.");
    if (existing.slug !== "/") {
      throw new Error("This only applies to the home page.");
    }
    updated = await updatePageDraft(pageId, { blocks: buildHomeBlocks(), seo: existing.seo });
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  return { ok: true, blocks: updated.draftBlocks as Block[], seo: updated.seo as PageSeo };
}
