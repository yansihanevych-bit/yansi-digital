"use server";

// Server action backing /admin/seo — see src/lib/settings.ts for the
// actual permission check, Zod validation, and audit logging; this file
// just translates between the form's client state and that service.
import { updateSiteSettings } from "@/lib/settings";
import { ForbiddenError, UnauthorizedError } from "@/lib/rbac";
import type { SiteGeneral, SiteDefaultSeo } from "@/lib/settings/schema";

export type ActionResult = { ok: true } | { ok: false; error: string };

function describeError(err: unknown): string {
  if (err instanceof UnauthorizedError) return "Your session has expired — please sign in again.";
  if (err instanceof ForbiddenError) return "You don't have permission to do that.";
  if (err instanceof Error) return err.message;
  return "Something went wrong.";
}

export async function saveSiteSettingsAction(
  general: SiteGeneral,
  defaultSeo: SiteDefaultSeo,
): Promise<ActionResult> {
  try {
    await updateSiteSettings({ general, defaultSeo });
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  return { ok: true };
}
