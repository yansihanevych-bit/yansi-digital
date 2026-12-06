// Global Site Settings — spec §18. Stored as a small number of
// feature-namespaced keys in the `settings` key/value table (see
// src/db/schema.ts's own comment: "site.name", "analytics.ga4Id", etc. —
// one key per logical *section*, not per scalar field, so a future
// feature like Analytics & Tracking (spec §19) adds its own "analytics.*"
// keys without ever touching this file). "general" covers site identity
// and contact info; "defaultSeo" covers the site-wide SEO fallback used
// by any page that doesn't set its own (per-page overrides live in
// src/lib/seo/schema.ts and win when present — see resolveDefaultSeo()
// in src/lib/settings.ts).
import { z } from "zod";
import { bilingualText } from "@/lib/blocks/schema";

export const SITE_GENERAL_KEY = "site.general";
export const SITE_DEFAULT_SEO_KEY = "site.defaultSeo";
export const SITE_TRACKING_KEY = "analytics.tracking";
export const SEO_ROBOTS_RULES_KEY = "seo.robotsRules";

// Length caps are defense-in-depth, not the primary fix: these values are
// interpolated into the root layout's Organization JSON-LD via
// safeJsonLd() (src/lib/json-ld.ts), which already escapes `<` so a
// value can never break out of the <script> tag. Capping length here
// just keeps a settings row from growing unboundedly and keeps admin UI
// inputs sane — it is not what makes the JSON-LD injection safe.
export const siteGeneralSchema = z.object({
  name: z.string().max(200),
  logoUrl: z.string().max(2048),
  faviconUrl: z.string().max(2048),
  contactEmail: z.string().max(200),
  contactPhone: z.string().max(40),
  address: z.string().max(500),
  social: z.object({
    linkedin: z.string().max(500),
    telegram: z.string().max(500),
    instagram: z.string().max(500),
  }),
});
export type SiteGeneral = z.infer<typeof siteGeneralSchema>;

export const siteDefaultSeoSchema = z.object({
  title: bilingualText,
  description: bilingualText,
  ogImageUrl: z.string(),
});
export type SiteDefaultSeo = z.infer<typeof siteDefaultSeoSchema>;

// Defaults mirror exactly what's hardcoded today in
// src/app/[locale]/layout.tsx's generateMetadata()/orgJsonLd, so wiring
// this up (task #41) changes nothing visible until someone actually edits
// a value in /admin/seo.
export const defaultSiteGeneral: SiteGeneral = {
  name: "yan-si.io",
  logoUrl: "",
  faviconUrl: "/favicon.svg",
  contactEmail: "hello@yan-si.io",
  contactPhone: "+380682080835",
  address: "",
  social: {
    linkedin: "https://www.linkedin.com/in/yansicmo/",
    telegram: "https://t.me/yan_si_io",
    instagram: "https://www.instagram.com/yansi_carnifex/",
  },
};

export const defaultSiteDefaultSeo: SiteDefaultSeo = {
  title: {
    en: "yan-si.io — Ignite Demand. Close More Deals.",
    uk: "yan-si.io — Запали попит. Закривай більше угод.",
  },
  description: {
    en: "Performance marketing and AI/web/blockchain development studio: Google Ads, Meta Ads, SEO, and custom development for growth-focused businesses.",
    uk: "Перформанс-маркетинг та AI/веб/блокчейн-розробка: Google Ads, Meta Ads, SEO та кастомна розробка для бізнесів, орієнтованих на зростання.",
  },
  ogImageUrl: "",
};

// Analytics & Tracking — spec §19. Empty string means "not configured";
// the public layout only renders a provider's script tag when its ID is
// non-empty (see AnalyticsScripts in src/components/analytics/
// AnalyticsScripts.tsx), so an admin can fill in one provider without the
// others silently trying to load with an empty/undefined ID. Each ID is
// pattern-checked against its provider's real format — defense in depth,
// since AnalyticsScripts interpolates these into an inline <script> body
// (fbq('init', ...)) rather than only an attribute, so a value that
// somehow bypassed this check could otherwise break out of the string
// literal it's placed in.
export const siteTrackingSchema = z.object({
  ga4Id: z.union([z.literal(""), z.string().trim().regex(/^G-[A-Z0-9]{4,20}$/, 'Must look like "G-XXXXXXXXXX".')]),
  gtmId: z.union([z.literal(""), z.string().trim().regex(/^GTM-[A-Z0-9]{4,20}$/, 'Must look like "GTM-XXXXXXX".')]),
  metaPixelId: z.union([z.literal(""), z.string().trim().regex(/^[0-9]{5,20}$/, "Must be a numeric Pixel ID.")]),
});
export type SiteTracking = z.infer<typeof siteTrackingSchema>;

export const defaultSiteTracking: SiteTracking = {
  ga4Id: "",
  gtmId: "",
  metaPixelId: "",
};

// robots.txt rules — SEO admin module, Phase 2. A simple add/remove list
// of "block this path" rules rather than a raw-text editor, per the site
// owner's own confirmed choice: a typo in free-form robots.txt text could
// deindex the whole site, and a structured list needs no such trade-off
// to stay safe for a non-technical editor. `src/app/robots.ts` merges
// these with a fixed baseline (allow "/", always-disallow "/api/") — see
// that file's own comment.
export const robotsRulesSchema = z.object({
  disallow: z.array(z.string().trim().min(1).max(500).startsWith("/")).max(200),
});
export type RobotsRules = z.infer<typeof robotsRulesSchema>;

export const defaultRobotsRules: RobotsRules = {
  disallow: [],
};
