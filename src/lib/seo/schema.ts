// Per-page SEO fields — spec §17. Bilingual for the same reason block
// text is (src/lib/blocks/schema.ts): every editable string on this site
// has an en and a uk value.
import { z } from "zod";
import { bilingualText } from "@/lib/blocks/schema";

export const pageSeoSchema = z.object({
  title: bilingualText.optional(),
  description: bilingualText.optional(),
  /** Visible on-page heading override — SEO admin module, Phase 1. Kept
   * alongside title/description since an editor comparing them side by
   * side (in the SEO editor / SERP preview) is the whole point; whether
   * anything actually renders it is up to the page template. */
  h1: bilingualText.optional(),
  canonical: z.string().optional(),
  ogTitle: bilingualText.optional(),
  ogDescription: bilingualText.optional(),
  ogImageUrl: z.string().optional(),
  robots: z.string().optional(),
  /** Whether this page/entity should be listed in sitemap.xml — SEO admin
   * module, Phase 1. Defaults to true (see resolvePageSeo/resolveEntitySeo
   * callers): only an explicit `false` excludes it. */
  sitemapEnabled: z.boolean().optional(),
});
export type PageSeo = z.infer<typeof pageSeoSchema>;

export const emptyPageSeo: PageSeo = {
  title: { en: "", uk: "" },
  description: { en: "", uk: "" },
  h1: { en: "", uk: "" },
  canonical: "",
  ogTitle: { en: "", uk: "" },
  ogDescription: { en: "", uk: "" },
  ogImageUrl: "",
  robots: "",
  sitemapEnabled: true,
};
