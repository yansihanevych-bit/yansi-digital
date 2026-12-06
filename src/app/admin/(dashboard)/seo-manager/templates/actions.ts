"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { updateSeoTemplate } from "@/lib/seo-templates";
import { ForbiddenError, UnauthorizedError } from "@/lib/rbac";
import type { BilingualText } from "@/lib/blocks/schema";
import type { EntityType } from "@/lib/seo/entity-registry";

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

export async function saveSeoTemplateAction(
  type: EntityType,
  titleTemplate: BilingualText,
  descriptionTemplate: BilingualText,
): Promise<ActionResult> {
  try {
    await updateSeoTemplate(type, { titleTemplate, descriptionTemplate });
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  // A template change can affect every page of this type at once, across
  // both locales — the same "whole site" scope as a Global SEO Settings
  // change, so it gets the same blunt layout-level revalidation rather
  // than trying to enumerate every affected entity URL here.
  revalidatePath("/[locale]", "layout");
  revalidatePath("/admin/seo-manager/templates");
  return { ok: true };
}
