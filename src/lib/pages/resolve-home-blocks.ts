import "server-only";
import { draftMode } from "next/headers";
import { getPublishedPage, getPageForPreview } from "@/lib/pages";
import {
  blocksSchema,
  type HeroBlock,
  type CtaBlock,
  type FaqBlock,
  type TestimonialsBlock,
  type ServicesTabsBlock,
} from "@/lib/blocks/schema";
import type { PageSeo } from "@/lib/seo/schema";
import { resolvePageSeo } from "@/lib/pages/resolve-page-seo";

export type HomeCmsContent = {
  isPreview: boolean;
  hero: HeroBlock["data"] | null;
  cta: CtaBlock["data"] | null;
  faq: FaqBlock["data"] | null;
  testimonials: TestimonialsBlock["data"] | null;
  servicesTabs: ServicesTabsBlock["data"] | null;
};

const EMPTY: HomeCmsContent = {
  isPreview: false,
  hero: null,
  cta: null,
  faq: null,
  testimonials: null,
  servicesTabs: null,
};

export async function resolveHomeBlocks(): Promise<HomeCmsContent> {
  try {
    return await resolveHomeBlocksUnsafe();
  } catch {
    return EMPTY;
  }
}

async function resolveHomeBlocksUnsafe(): Promise<HomeCmsContent> {
  const { isEnabled: previewRequested } = await draftMode();

  let rawBlocks: unknown = null;
  let isPreview = false;

  if (previewRequested) {
    try {
      const page = await getPageForPreview("/");
      if (page) {
        rawBlocks = page.draftBlocks;
        isPreview = true;
      }
    } catch {
      // ignore
    }
  }

  if (!isPreview) {
    const page = await getPublishedPage("/");
    rawBlocks = page?.publishedBlocks ?? null;
  }

  const parsed = blocksSchema.safeParse(rawBlocks ?? []);
  const blocks = parsed.success ? parsed.data : [];

  const hero = blocks.find((b): b is HeroBlock => b.type === "hero" && b.visible);
  const cta = blocks.find((b): b is CtaBlock => b.type === "cta" && b.visible);
  const faq = blocks.find((b): b is FaqBlock => b.type === "faq" && b.visible);
  const testimonials = blocks.find((b): b is TestimonialsBlock => b.type === "testimonials" && b.visible);
  const servicesTabs = blocks.find((b): b is ServicesTabsBlock => b.type === "servicesTabs" && b.visible);

  return {
    isPreview,
    hero: hero?.data ?? null,
    cta: cta?.data ?? null,
    faq: faq?.data ?? null,
    testimonials: testimonials?.data ?? null,
    servicesTabs: servicesTabs?.data ?? null,
  };
}

export async function resolveHomeSeo(): Promise<PageSeo | null> {
  return resolvePageSeo("/");
}
