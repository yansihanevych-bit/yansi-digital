// Generic resolver for a CMS-managed page's blocks — powers the catch-all
// public renderer (src/app/[locale]/[...slug]/page.tsx), which is what
// makes a page created in /admin/pages actually appear on the live site
// for any slug that isn't already one of the site's hardcoded routes.
//
// Mirrors resolve-home-blocks.ts's draft-mode-aware published/draft
// branching (see that file's top comment for why Draft Mode is used for
// previewing rather than a query param) but generalized to an arbitrary
// slug instead of being hardcoded to "/".
import "server-only";
import { draftMode } from "next/headers";
import { getPublishedPage, getPageForPreview } from "@/lib/pages";
import { blocksSchema, type Block } from "@/lib/blocks/schema";
import type { Page } from "@/db/schema";

export type ResolvedCmsPage = {
  page: Page;
  isPreview: boolean;
  blocks: Block[];
};

/** Never throws. Returns null when there's no published page at this slug
 * and no valid preview session either — the caller should render a normal
 * 404 in that case, same as any other unmatched URL. */
export async function resolveCmsPage(slug: string): Promise<ResolvedCmsPage | null> {
  try {
    let page: Page | null = null;
    let isPreview = false;

    const { isEnabled: previewRequested } = await draftMode();
    if (previewRequested) {
      try {
        page = await getPageForPreview(slug);
        isPreview = Boolean(page);
      } catch {
        // Draft-mode cookie outlived the admin's login session (or never
        // had one behind it) — fall through to the public path below
        // instead of failing the request for whoever holds the cookie.
      }
    }

    if (!page) {
      page = await getPublishedPage(slug);
      isPreview = false;
    }
    if (!page) return null;

    const rawBlocks = isPreview ? page.draftBlocks : page.publishedBlocks;
    const parsed = blocksSchema.safeParse(rawBlocks ?? []);
    return { page, isPreview, blocks: parsed.success ? parsed.data : [] };
  } catch {
    return null;
  }
}
