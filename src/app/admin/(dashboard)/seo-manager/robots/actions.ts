"use server";

import { ZodError } from "zod";
import { updateRobotsRules } from "@/lib/settings";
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

export async function saveRobotsRulesAction(disallow: string[]): Promise<ActionResult> {
  try {
    await updateRobotsRules({ disallow });
  } catch (err) {
    return { ok: false, error: describeError(err) };
  }
  return { ok: true };
}
