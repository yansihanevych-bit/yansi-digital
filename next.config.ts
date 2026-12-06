import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Next.js 16 removed `next lint` and the `eslint` config option — lint
  // runs via the ESLint CLI directly (see eslint.config.mjs + package.json
  // "lint" script) instead of being wired into the build.
  images: {
    // No external image hosts are used — all imagery is either inline SVG
    // or served from /public.
  },
  async headers() {
    // Content-Security-Policy — added as part of the production-readiness
    // security audit. Deliberately NOT nonce-based: per Next's own docs
    // (node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md,
    // "How nonces work in Next.js"), a nonce is only injected during
    // server-side rendering, which means EVERY page must be dynamically
    // rendered — no static generation, no ISR, no CDN caching. This site
    // is intentionally statically generated/ISR'd for performance and SEO
    // (generateStaticParams on every route), and forcing full dynamic
    // rendering site-wide to get nonces is exactly the kind of blanket
    // architecture change this audit was told NOT to make ("no full SSR
    // for all pages without a real reason").
    //
    // So this is the "Without Nonces" pattern from the same doc: a static
    // policy set once here, no per-request computation. The one real
    // trade-off is script-src/style-src 'unsafe-inline' — required
    // because a handful of pages render inline `<script type=
    // "application/ld+json">` JSON-LD (some of it DB-backed via Site
    // Settings, see src/lib/json-ld.ts's safeJsonLd()) and inline
    // `style={{...}}` (DetailPageTemplate, the blog article page).
    // The actual XSS risk that 'unsafe-inline' would otherwise make
    // exploitable is closed at the source instead: JSON-LD is serialized
    // through safeJsonLd() (escapes `<`, so a settings value can never
    // break out of the script tag), every CMS link field is scheme
    // -restricted (src/lib/blocks/schema.ts's safeHref), and React
    // auto-escapes every other piece of rendered text by default — so
    // 'unsafe-inline' here is closing off third-party/injected *script
    // sources*, not standing in as the only defense against first-party
    // injection. No third-party script/analytics domains are allowlisted
    // because none are currently wired into the app (no GA4/GTM/Meta
    // Pixel exist in this codebase yet, per the audit) — add them to
    // script-src/connect-src/img-src here if that changes.
    // React's dev-mode debugging (reconstructing server error stacks in
    // the browser) uses eval(), which a strict script-src blocks — this
    // only ever affects `next dev`, never a production build (React
    // doesn't use eval() in production), per Next's own CSP guide.
    const isDev = process.env.NODE_ENV === "development";
    // frame-ancestors is pulled out as a parameter (rather than hardcoded
    // into the array below) so the visual page builder's embeddable-preview
    // rule further down can reuse the exact same policy with only that one
    // directive changed — no risk of the two variants drifting apart on
    // everything else.
    const buildCsp = (frameAncestors: string) =>
      [
        "default-src 'self'",
        `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com",
        "font-src 'self'",
        "connect-src 'self' https://*.public.blob.vercel-storage.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        `frame-ancestors ${frameAncestors}`,
        "upgrade-insecure-requests",
      ].join("; ");

    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Content-Security-Policy", value: buildCsp("'none'") },
        ],
      },
      // Visual page builder: the admin page editor embeds the site's own
      // preview in an iframe for a live canvas (src/app/api/preview/
      // route.ts). That route is the ONLY place that can set the
      // "builder_preview_embed" cookie, and only after re-checking a real
      // view_pages session server-side — so a request carrying it is
      // already exactly as trusted as Draft Mode itself. This second rule
      // relaxes framing to same-origin ONLY for such requests; per Next's
      // own documented header-overriding behavior (last matching rule
      // wins per key) this rule being listed after the strict one above
      // is what lets it override X-Frame-Options/CSP for them, while a
      // request without the cookie never matches `has` at all and gets
      // only the strict rule above, unchanged.
      {
        source: "/:path*",
        has: [{ type: "cookie", key: "builder_preview_embed", value: "1" }],
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: buildCsp("'self'") },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
