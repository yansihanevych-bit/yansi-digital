import { bi } from "./detail-pages/bi";
import { industryPages } from "./detail-pages/industries";
import { getDetailHref } from "./detail-pages";
import type { BiString } from "./detail-types";

// Content for the /industries hub page. Unlike /services, the original
// pre-migration site never shipped a general industries.html — only the
// individual industry pages existed as flat files. This hub was added
// during the routing/breadcrumbs bug-fix pass because every individual
// industry page's breadcrumb already links its middle segment to
// "/industries" (see DetailPageTemplate.tsx), and that link was 404ing
// with no page behind it. Rather than removing the link (which would
// mean industry pages have no way back to a shared listing, unlike every
// other detail-page category), a minimal hub was built here, reusing the
// same design system and copy voice as services-hub.ts.
export interface IndustryTile {
  slug: string;
  href: string;
  title: BiString;
  body: BiString;
}

export const industriesHub = {
  eyebrow: bi("Industries", "Галузі"),
  heroHl1: bi("Growth playbooks built", "Плейбуки зростання, побудовані"),
  heroHl2: bi("for your industry, not a template", "під вашу галузь, а не за шаблоном"),
  lead: bi(
    "Marketing and development that account for your vertical's real constraints — compliance, sales cycle, seasonality — instead of a one-size-fits-all funnel.",
    "Маркетинг і розробка, що враховують реальні обмеження вашої вертикалі — комплаєнс, цикл продажів, сезонність — замість універсальної воронки на всі випадки.",
  ),
  learnMore: bi("Learn more", "Дізнатися більше"),
  tiles: industryPages.map((page) => ({
    slug: page.slug,
    href: getDetailHref(page),
    title: page.svcTitle,
    body: page.heroLead,
  })) satisfies IndustryTile[],
};
