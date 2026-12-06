// The "/" page's default block content, sourced from src/content/home.ts —
// shared between src/db/bootstrap.ts (which seeds the page row once, on
// first deploy) and resyncHomeDefaultsAction (src/app/admin/(dashboard)/
// pages/actions.ts), which lets an admin pull the CURRENT copy in
// home.ts back into the draft at any later point.
//
// That second use exists because bootstrap only runs once: once the "/"
// page row exists, nothing ever re-seeds it, so a copy fix made in
// home.ts (a source file, not the database) never reaches the live
// homepage on its own — the CMS row is what public rendering actually
// reads (see resolveHomeBlocksUnsafe). "Reset content to current site
// defaults" in the Page Builder is the one-click way to pull a source-level
// wording fix into the draft for review, without hand-retyping every
// affected field through the block editor.
import { createId } from "@paralleldrive/cuid2";
import type { Block } from "@/lib/blocks/schema";
import { homeDict } from "@/content/home";

function bi(key: string): { en: string; uk: string } {
  return { en: homeDict.en[key], uk: homeDict.uk[key] };
}

// Same 6 service cards/hrefs as src/app/[locale]/page.tsx's serviceCards —
// duplicated rather than imported because that file's array is coupled to
// its own icon map; kept here only long enough to build matching copy.
const SERVICE_TAB_CARDS = [
  { key: "svc1", href: "/services/performance-advertising" },
  { key: "svc2", href: "/services" },
  { key: "svc3", href: "/custom-ai-agents" },
  { key: "svc4", href: "/services" },
  { key: "svc5", href: "/services" },
  { key: "svc6", href: "/services" },
] as const;

/** Builds the "/" page's block tree from home.ts's CURRENT copy. Order
 * follows the sections' actual on-page sequence: hero, testimonials, cta,
 * faq, servicesTabs. */
export function buildHomeBlocks(): Block[] {
  return [
    {
      id: createId(),
      order: 0,
      visible: true,
      type: "hero",
      data: {
        eyebrow: bi("hero_eyebrow"),
        // Hardcoded in JSX (span.hl-1 / span.hl-2), not in homeDict — the
        // uk value reuses the parity translation already shipped for the
        // same phrase on the marketing detail page (src/content/detail-pages/marketing.ts).
        titleLine1: { en: "Ignite Demand.", uk: "Запаліть попит." },
        titleLine2: { en: "Close More Deals.", uk: "Закривайте більше угод." },
        sub: bi("hero_sub"),
        primaryCtaLabel: bi("hero_cta_primary"),
        primaryCtaHref: "/contact",
        secondaryCtaLabel: bi("hero_cta_secondary"),
        secondaryCtaHref: "#services",
      },
    },
    {
      id: createId(),
      order: 1,
      visible: true,
      type: "testimonials",
      data: {
        eyebrow: bi("testimonials_eyebrow"),
        title: bi("testimonials_title"),
        sub: bi("testimonials_sub"),
        // Real count is 3 (test1-3) — repeated once to reach the requested
        // 6-card loop until real testimonials replace them; keep in sync
        // with the fallback list in src/app/[locale]/page.tsx. These are
        // direct client quotes and are NOT rewritten to first-person
        // singular — see home.ts's own comment on test1_text/etc.
        items: ["test1", "test2", "test3", "test1", "test2", "test3"].map((k) => ({
          text: bi(`${k}_text`),
          author: bi(`${k}_author`),
        })),
      },
    },
    {
      id: createId(),
      order: 2,
      visible: true,
      type: "cta",
      data: {
        title: bi("cta_title"),
        body: bi("cta_body"),
        primaryLabel: bi("cta_btn"),
      },
    },
    {
      id: createId(),
      order: 3,
      visible: true,
      type: "faq",
      data: {
        eyebrow: bi("faq_eyebrow"),
        title: bi("faq_title"),
        items: ["faq1", "faq2", "faq3", "faq4"].map((k) => ({
          q: bi(`${k}_q`),
          a: bi(`${k}_a`),
        })),
      },
    },
    {
      id: createId(),
      order: 4,
      visible: true,
      type: "servicesTabs",
      data: {
        label: bi("services_recap_label"),
        items: SERVICE_TAB_CARDS.map(({ key, href }) => ({
          label: bi(`${key}_title`),
          body: bi(`${key}_tab_body`),
          href,
        })),
      },
    },
  ];
}
