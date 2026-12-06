import { z } from "zod";
import type { Locale } from "@/i18n/routing";

export const bilingualText = z.object({
  en: z.string(),
  uk: z.string(),
});
export type BilingualText = z.infer<typeof bilingualText>;

export function resolveBilingual(value: BilingualText, locale: Locale): string {
  return value[locale as keyof typeof value] || value.en;
}

const safeHref = z
  .string()
  .max(2048)
  .refine((value) => {
    if (value === "") return true;
    if (value.startsWith("/") || value.startsWith("#")) return true;
    if (/^(https?|mailto|tel):/i.test(value)) return true;
    return false;
  }, "Link must be a relative path, an in-page anchor (#...), or start with http:, https:, mailto:, or tel:.");

const heroData = z.object({
  eyebrow: bilingualText,
  titleLine1: bilingualText,
  titleLine2: bilingualText,
  sub: bilingualText,
  primaryCtaLabel: bilingualText,
  primaryCtaHref: safeHref,
  secondaryCtaLabel: bilingualText,
  secondaryCtaHref: safeHref,
});

const ctaData = z.object({
  title: bilingualText,
  body: bilingualText,
  primaryLabel: bilingualText,
});

const faqItem = z.object({
  q: bilingualText,
  a: bilingualText,
});
const faqData = z.object({
  eyebrow: bilingualText,
  title: bilingualText,
  items: z.array(faqItem).max(30),
});

const testimonialItem = z.object({
  text: bilingualText,
  author: bilingualText,
});
const testimonialsData = z.object({
  eyebrow: bilingualText,
  title: bilingualText,
  sub: bilingualText,
  items: z.array(testimonialItem).max(30),
});

const servicesTabsItem = z.object({
  label: bilingualText,
  body: bilingualText,
  href: safeHref,
});
const servicesTabsData = z.object({
  label: bilingualText,
  items: z.array(servicesTabsItem).max(12),
});

const blockBase = {
  id: z.string(),
  order: z.number().int(),
  visible: z.boolean(),
};

export const heroBlock = z.object({ ...blockBase, type: z.literal("hero"), data: heroData });
export const ctaBlock = z.object({ ...blockBase, type: z.literal("cta"), data: ctaData });
export const faqBlock = z.object({ ...blockBase, type: z.literal("faq"), data: faqData });
export const testimonialsBlock = z.object({
  ...blockBase,
  type: z.literal("testimonials"),
  data: testimonialsData,
});
export const servicesTabsBlock = z.object({
  ...blockBase,
  type: z.literal("servicesTabs"),
  data: servicesTabsData,
});

export const blockSchema = z.discriminatedUnion("type", [
  heroBlock,
  ctaBlock,
  faqBlock,
  testimonialsBlock,
  servicesTabsBlock,
]);
export const blocksSchema = z.array(blockSchema).max(200);

export type Block = z.infer<typeof blockSchema>;
export type HeroBlock = z.infer<typeof heroBlock>;
export type CtaBlock = z.infer<typeof ctaBlock>;
export type FaqBlock = z.infer<typeof faqBlock>;
export type TestimonialsBlock = z.infer<typeof testimonialsBlock>;
export type ServicesTabsBlock = z.infer<typeof servicesTabsBlock>;

export const BLOCK_TYPES = ["hero", "cta", "faq", "testimonials", "servicesTabs"] as const;
export type BlockType = (typeof BLOCK_TYPES)[number];

export const BLOCK_TYPE_LABELS: Record<BlockType, string> = {
  hero: "Hero",
  cta: "CTA Section",
  faq: "FAQ",
  testimonials: "Testimonials",
  servicesTabs: "Services Tabs",
};

type BlockDataOf<T extends BlockType> = Extract<Block, { type: T }>["data"];

const emptyBlockDataByType: { [K in BlockType]: () => BlockDataOf<K> } = {
  hero: () => ({
    eyebrow: { en: "", uk: "" },
    titleLine1: { en: "", uk: "" },
    titleLine2: { en: "", uk: "" },
    sub: { en: "", uk: "" },
    primaryCtaLabel: { en: "", uk: "" },
    primaryCtaHref: "/contact",
    secondaryCtaLabel: { en: "", uk: "" },
    secondaryCtaHref: "#",
  }),
  cta: () => ({
    title: { en: "", uk: "" },
    body: { en: "", uk: "" },
    primaryLabel: { en: "", uk: "" },
  }),
  faq: () => ({
    eyebrow: { en: "", uk: "" },
    title: { en: "", uk: "" },
    items: [],
  }),
  testimonials: () => ({
    eyebrow: { en: "", uk: "" },
    title: { en: "", uk: "" },
    sub: { en: "", uk: "" },
    items: [],
  }),
  servicesTabs: () => ({
    label: { en: "", uk: "" },
    items: [],
  }),
};

export function emptyBlockData<T extends BlockType>(type: T): BlockDataOf<T> {
  return emptyBlockDataByType[type]();
}
