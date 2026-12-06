// Enables Draft Mode for the "Preview" links in the admin page editor
// (src/app/admin/(dashboard)/pages/[id]/page.tsx) — see
// src/lib/pages/resolve-home-blocks.ts's top comment for why Draft Mode
// rather than a query param.
//
// Unlike the generic Next.js draft-mode recipe (a shared secret token,
// since an external headless CMS calls it), this route is always
// same-origin and already sits behind the admin's own authenticated
// session — getPageForPreview() re-checks a real view_pages permission
// server-side, so there's no separate secret to manage or leak.
import { draftMode, cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getPageForPreview } from "@/lib/pages";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const locale = searchParams.get("locale") === "uk" ? "uk" : "en";

  if (!slug) {
    return new Response("Missing slug", { status: 400 });
  }

  let page;
  try {
    page = await getPageForPreview(slug);
  } catch {
    return new Response("Not authorized", { status: 403 });
  }
  if (!page) {
    return new Response("Page not found", { status: 404 });
  }

  const draft = await draftMode();
  draft.enable();

  // Visual page builder (task #82): lets the admin page editor embed this
  // same preview in an iframe for a live, pixel-accurate canvas — the
  // site's own security headers otherwise block ALL iframe embedding
  // (next.config.ts's X-Frame-Options: DENY / frame-ancestors 'none').
  // This cookie is the narrow, opt-in signal that headers() checks to
  // relax those two headers to same-origin-only (never to third parties)
  // for exactly the requests that carry it. It can only ever be obtained
  // through this same already-view_pages-gated route, so it grants no
  // more access than Draft Mode itself already does — only where the
  // resulting page is allowed to be displayed.
  //
  // Attributes deliberately mirror draftMode().enable()'s own cookie
  // exactly (see node_modules/next/dist/server/async-storage/
  // draft-mode-provider.js): httpOnly since nothing needs to read it from
  // JS, sameSite "none" + secure in production (Next's own choice for
  // this same "cookie gates cross-context preview rendering" situation),
  // no explicit maxAge so it behaves as a session cookie like the draft
  // cookie it always travels alongside.
  const isProd = process.env.NODE_ENV === "production";
  (await cookies()).set({
    name: "builder_preview_embed",
    value: "1",
    httpOnly: true,
    sameSite: isProd ? "none" : "lax",
    secure: isProd,
    path: "/",
  });

  // Redirect to the slug we just validated against the DB, never to
  // something echoed back from the request, to avoid an open redirect.
  const path = page.slug === "/" ? "" : page.slug;
  redirect(locale === "uk" ? `/uk${path}` : path || "/");
}
