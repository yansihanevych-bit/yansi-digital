import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { getActiveRedirects } from "@/lib/redirects/resolve-redirects";

// Next.js 16 renamed the "Middleware" convention to "Proxy" (same
// functionality, new file name/export) — this replaces the old
// src/middleware.ts. next-intl's createMiddleware() still returns a
// standard (request) => response function, so it plugs in unchanged.
const intlProxy = createMiddleware(routing);

/** Strips a "/uk" locale prefix to recover the locale-independent logical
 * path — same convention as src/lib/seo/metadata.ts's logicalPathOf(),
 * duplicated here rather than imported so this file's own module graph
 * stays small and self-contained (Next's own proxy.js docs warn against
 * leaning on shared modules/globals, since some deployments can run
 * Proxy separately from the rest of the app). */
function logicalPathOf(pathname: string): string {
  if (pathname === "/uk") return "/";
  if (pathname.startsWith("/uk/")) return pathname.slice(3);
  return pathname;
}

function localePrefixOf(pathname: string): "" | "/uk" {
  return pathname === "/uk" || pathname.startsWith("/uk/") ? "/uk" : "";
}

/** Re-applies whatever locale prefix the visitor used to a root-relative
 * redirect target, so a redirect set up once in the admin (e.g.
 * "/old-page" -> "/new-page") works correctly for both "/old-page" and
 * "/uk/old-page" without being configured twice. */
function withLocalePrefix(path: string, prefix: "" | "/uk"): string {
  if (!prefix) return path;
  return path === "/" ? prefix : `${prefix}${path}`;
}

// SEO admin module, Phase 2: Redirects manager. Checked before next-intl's
// own locale routing takes over, so a match short-circuits everything
// else this file does. getActiveRedirects() is a 30-second in-memory
// cache (see its own file for why) — this call is cheap on the vast
// majority of requests it doesn't have to hit the database for.
//
// This function can safely call the database directly: Next.js 16's Proxy
// defaults to the Node.js runtime (not Edge) and doesn't allow the file to
// opt into a different one — confirmed against this exact version's own
// bundled docs (node_modules/next/dist/docs/.../file-conventions/proxy.md)
// before writing this, per this repo's AGENTS.md.
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const logicalPath = logicalPathOf(pathname);

  const activeRedirects = await getActiveRedirects();
  const match = activeRedirects.find((r) => r.source === logicalPath);
  if (match) {
    if (/^https?:\/\//.test(match.target)) {
      return NextResponse.redirect(match.target, match.statusCode);
    }
    const prefix = localePrefixOf(pathname);
    const destination = new URL(withLocalePrefix(match.target, prefix), request.url);
    return NextResponse.redirect(destination, match.statusCode);
  }

  return intlProxy(request);
}

export const config = {
  // Match all paths except static assets, API routes, Next internals, and
  // the admin panel. /admin lives at src/app/admin (not nested under
  // src/app/[locale]) — it isn't localized (spec: no requirement for a
  // bilingual admin), and letting next-intl's locale-prefix rewriting run
  // over it would either redirect it to a nonexistent /en/admin route or
  // otherwise fight with the admin panel's own auth-based redirects in
  // src/app/admin/layout.tsx. Auth/RBAC enforcement for /admin happens
  // there and in every server action, not here.
  matcher: ["/((?!api|admin|_next|.*\\..*).*)"],
};
