// Read-only redirects lookup for src/proxy.ts — SEO admin module, Phase 2.
// Runs on every public request (after next-intl's own routing decides this
// isn't a static asset/API/admin request — see proxy.ts's matcher), so a
// DB round-trip per request would be wasteful and a single DB hiccup
// could otherwise take the whole site down. A 30-second in-memory TTL
// cache is the simplest fix that's actually honest about its own limits:
// it's per server instance (Vercel serverless instances don't share
// memory, so a freshly spun-up instance always starts with an empty
// cache and just fetches once), it needs no manual invalidation from the
// admin UI, and a saved change is live everywhere within 30 seconds
// without any cross-instance signaling.
import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { redirects } from "@/db/schema";

export type ActiveRedirect = { source: string; target: string; statusCode: number };

const TTL_MS = 30_000;

let cached: { expiresAt: number; rows: ActiveRedirect[] } | null = null;

/** Never throws — a DB hiccup falls back to the last known-good list (or
 * an empty one, on a cold start), same "degrade gracefully" contract as
 * resolveEntitySeo/resolvePageSeo. A stale redirect list for up to 30
 * seconds is a much smaller problem than every page request failing. */
export async function getActiveRedirects(): Promise<ActiveRedirect[]> {
  const now = Date.now();
  if (cached && cached.expiresAt > now) return cached.rows;

  try {
    const rows = await db.query.redirects.findMany({ where: eq(redirects.enabled, true) });
    const active = rows.map((r) => ({ source: r.source, target: r.target, statusCode: r.statusCode }));
    cached = { expiresAt: now + TTL_MS, rows: active };
    return active;
  } catch {
    return cached?.rows ?? [];
  }
}
