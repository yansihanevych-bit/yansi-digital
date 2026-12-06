"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { bulkUpdateEntitySeo, type BulkSeoAction } from "@/lib/entity-seo";
import { getEntity, sectionByAdminSlug } from "@/lib/seo/entity-registry";
import { ForbiddenError, UnauthorizedError } from "@/lib/rbac";

export type ActionResult = { ok: true } | { ok: false; error: string };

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

export async function bulkUpdateEntitySeoAction(
  adminSlug: string,
  ids: string[],
  action: BulkSeoAction,
): Promise<ActionResult> {
  const section = sectionByAdminSlug(adminSlug);
  if (!section) return { ok: false, error: "Unknown section." };

  try {
    await bulkUpdateEntitySeo(section.type, ids, action);
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }

  revalidatePath(`/admin/seo-manager/${adminSlug}`);
  for (const id of ids) {
    revalidatePath(`/admin/seo-manager/${adminSlug}/${id}`);
    const entity = getEntity(section.type, id);
    if (!entity) continue;
    const path = entity.logicalPath;
    revalidatePath(path);
    revalidatePath(`/uk${path === "/" ? "" : path}`);
  }
  return { ok: true };
}
