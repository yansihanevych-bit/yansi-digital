import type { MetadataRoute } from "next";
import { getRobotsRules } from "@/lib/settings";

// SEO admin module, Phase 2: the `disallow` list below merges the fixed
// baseline (always-blocked "/api/") with whatever an editor has added
// through /admin/seo-manager/robots — see src/lib/settings/schema.ts's
// robotsRulesSchema for why that screen is a structured add/remove list
// rather than free text.
export default async function robots(): Promise<MetadataRoute.Robots> {
  const { disallow } = await getRobotsRules();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", ...disallow],
    },
    sitemap: "https://yan-si.io/sitemap.xml",
  };
}
