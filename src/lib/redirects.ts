// Redirects admin service layer — SEO admin module, Phase 2. Same
// pipeline as every other admin mutation here (requirePermission → Zod →
// DB write → logAudit), reusing `manage_settings`. src/proxy.ts is the
// only public-facing reader, and it goes through the separate cached
// resolver in src/lib/redirects/resolve-redirects.ts instead of this
// file, so a redirect lookup on every request never has to pay this
// module's permission-check overhead.
import "server-only";
import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db/client";
import { redirects } from "@/db/schema";
import { requirePermission } from "@/lib/rbac";
import { logAudit } from "@/lib/audit";
import { checkRateLimit } from "@/lib/rate-limit";
import type { RedirectRow } from "@/db/schema";

async function getRequestIp(): Promise<string | null> {
  const h = await headers();
  const forwardedFor = h.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return h.get("x-real-ip");
}

function enforceAdminMutationRateLimit(userId: string) {
  const rl = checkRateLimit(`admin-mutation:${userId}`, { limit: 60, windowMs: 60 * 1000 });
  if (!rl.ok) {
    throw new Error("Too many changes in a short time — please wait a moment and try again.");
  }
}

/** Postgres unique_violation on `source` — see src/lib/users.ts's
 * identical helper for the same driver-error shape. */
function isUniqueViolation(err: unknown): boolean {
  return typeof err === "object" && err !== null && "code" in err && (err as { code?: string }).code === "23505";
}

const redirectInputSchema = z.object({
  source: z
    .string()
    .trim()
    .min(1)
    .max(500)
    .startsWith("/", 'Source must start with "/".')
    .refine((v) => v !== "/", 'Source can\'t be "/" — that would redirect the whole home page.'),
  target: z
    .string()
    .trim()
    .min(1)
    .max(2048)
    .refine(
      (v) => v.startsWith("/") || /^https?:\/\//.test(v),
      'Target must be a path starting with "/" or a full https:// URL.',
    ),
  statusCode: z.union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)]).default(301),
  enabled: z.boolean().default(true),
});
export type RedirectInput = z.infer<typeof redirectInputSchema>;

export async function listRedirects(): Promise<RedirectRow[]> {
  await requirePermission("manage_settings");
  return db.query.redirects.findMany({ orderBy: (t, { desc }) => [desc(t.createdAt)] });
}

export async function createRedirect(input: unknown): Promise<RedirectRow> {
  const user = await requirePermission("manage_settings");
  enforceAdminMutationRateLimit(user.id);

  const data = redirectInputSchema.parse(input);
  if (data.source === data.target) {
    throw new Error("Source and target can't be the same path — that would redirect a page to itself.");
  }

  let created: RedirectRow;
  try {
    [created] = await db
      .insert(redirects)
      .values({ ...data, updatedById: user.id })
      .returning();
  } catch (err) {
    if (isUniqueViolation(err)) {
      throw new Error("A redirect from that path already exists.");
    }
    throw err;
  }

  await logAudit({
    actor: user,
    action: "redirect.created",
    entity: "redirects",
    entityId: created.id,
    newValue: data,
    ip: await getRequestIp(),
  });

  return created;
}

export async function updateRedirect(id: string, input: unknown): Promise<RedirectRow> {
  const user = await requirePermission("manage_settings");
  enforceAdminMutationRateLimit(user.id);

  const data = redirectInputSchema.parse(input);
  if (data.source === data.target) {
    throw new Error("Source and target can't be the same path — that would redirect a page to itself.");
  }

  const existing = await db.query.redirects.findFirst({ where: eq(redirects.id, id) });
  if (!existing) throw new Error("Not found.");

  let updated: RedirectRow;
  try {
    [updated] = await db
      .update(redirects)
      .set({ ...data, updatedById: user.id, updatedAt: new Date() })
      .where(eq(redirects.id, id))
      .returning();
  } catch (err) {
    if (isUniqueViolation(err)) {
      throw new Error("A redirect from that path already exists.");
    }
    throw err;
  }

  await logAudit({
    actor: user,
    action: "redirect.updated",
    entity: "redirects",
    entityId: id,
    oldValue: existing,
    newValue: data,
    ip: await getRequestIp(),
  });

  return updated;
}

export async function deleteRedirect(id: string): Promise<void> {
  const user = await requirePermission("manage_settings");
  enforceAdminMutationRateLimit(user.id);

  const existing = await db.query.redirects.findFirst({ where: eq(redirects.id, id) });
  if (!existing) return;

  await db.delete(redirects).where(eq(redirects.id, id));

  await logAudit({
    actor: user,
    action: "redirect.deleted",
    entity: "redirects",
    entityId: id,
    oldValue: existing,
    ip: await getRequestIp(),
  });
}
