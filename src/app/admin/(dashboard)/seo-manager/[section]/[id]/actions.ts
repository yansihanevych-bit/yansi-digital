"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { upsertEntitySeo, removeEntitySeo } from "@/lib/entity-seo";
import { getEntity, sectionByAdminSlug, type EntityType } from "@/lib/seo/entity-registry";
import { ForbiddenError, UnauthorizedError } from "@/lib/rbac";
import type { PageSeo } from "@/lib/seo/schema";

export type ActionResult = { ok: true } | { ok: false; error: string };

// Same describeError shape as every other admin actions.ts in this
// codebase (see src/app/admin/(dashboard)/seo/actions.ts) — a ZodError's
// own .message is the full issue list as JSON, not something to show a
// business user.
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

/** Revalidates both the admin list page and the actual public route this
 * entity renders at, so a save takes effect immediately without a
 * redeploy — same cache-invalidation contract as page publishing. */
function revalidateEntity(adminSlug: string, type: EntityType, id: string) {
  revalidatePath(`/admin/seo-manager/${adminSlug}`);
  revalidatePath(`/admin/seo-manager/${adminSlug}/${id}`);
  const entity = getEntity(type, id);
  if (!entity) return;
  const path = entity.logicalPath;
  revalidatePath(path);
  revalidatePath(`/uk${path === "/" ? "" : path}`);
}

export async function saveEntitySeoAction(adminSlug: string, id: string, seo: PageSeo): Promise<ActionResult> {
  const section = sectionByAdminSlug(adminSlug);
  if (!section) return { ok: false, error: "Unknown section." };
  try {
    await upsertEntitySeo(section.type, id, seo);
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  revalidateEntity(adminSlug, section.type, id);
  return { ok: true };
}

export async function removeEntitySeoAction(adminSlug: string, id: string): Promise<ActionResult> {
  const section = sectionByAdminSlug(adminSlug);
  if (!section) return { ok: false, error: "Unknown section." };
  try {
    await removeEntitySeo(section.type, id);
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  revalidateEntity(adminSlug, section.type, id);
  return { ok: true };
}
