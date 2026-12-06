"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { createRedirect, updateRedirect, deleteRedirect } from "@/lib/redirects";
import { ForbiddenError, UnauthorizedError } from "@/lib/rbac";
import type { RedirectRow } from "@/db/schema";

export type ActionResult = { ok: true } | { ok: false; error: string };
export type RedirectActionResult = { ok: true; redirect: RedirectRow } | { ok: false; error: string };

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

export type RedirectFormInput = {
  source: string;
  target: string;
  statusCode: number;
  enabled: boolean;
};

export async function createRedirectAction(input: RedirectFormInput): Promise<RedirectActionResult> {
  try {
    const redirect = await createRedirect(input);
    revalidatePath("/admin/seo-manager/redirects");
    return { ok: true, redirect };
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
}

export async function updateRedirectAction(id: string, input: RedirectFormInput): Promise<RedirectActionResult> {
  try {
    const redirect = await updateRedirect(id, input);
    revalidatePath("/admin/seo-manager/redirects");
    return { ok: true, redirect };
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
}

export async function deleteRedirectAction(id: string): Promise<ActionResult> {
  try {
    await deleteRedirect(id);
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  revalidatePath("/admin/seo-manager/redirects");
  return { ok: true };
}
