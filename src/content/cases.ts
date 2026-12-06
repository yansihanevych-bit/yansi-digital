import { bi } from "./detail-pages/bi";
import type { BiString } from "./detail-types";

// Content for the /cases page, ported verbatim (EN) from cases.html.
// Ukrainian is a genuine new translation.
export interface CaseMetric {
  value: string;
  label: BiString;
  wide?: boolean;
}

export interface CaseStudy {
  idx: string;
  /** URL slug for this case's own page (/cases/[slug]) — SEO admin
   * module, Phase 1. Distinct from `idx` ("CASE /01"), which is just a
   * display label. */
  slug: string;
  title: BiString;
  desc: BiString;
  tags: BiString[];
  link?: { label: string; href: string };
  ndaLabel?: BiString;
  metrics: CaseMetric[];
}

export const casesContent = {
  eyebrow: bi("Cases", "Кейси"),
  heroHl1: bi("Numbers I'm not", "Цифри, яких я"),
  heroHl2: bi("afraid to show", "не боюсь показувати"),
  lead: bi(
    "No “brand awareness grew”. Requests, cost per lead and conversion rates from live Google Ads campaigns — the metrics clients actually pay for.",
    "Жодних «впізнаваність бренду зросла». Заявки, вартість ліда та конверсія з реальних кампаній Google Ads — метрики, за які клієнти справді платять.",
  ),
  note: bi(
    "Data from client ad accounts. More cases available on a call — some numbers live under NDA.",
    "Дані з рекламних акаунтів клієнтів. Більше кейсів — на дзвінку, частина цифр під NDA.",
  ),
  metricLabels: {
    requests: bi("requests", "заявки"),
    cpl: bi("cost per request", "вартість заявки"),
    cr: bi("conversion rate", "конверсія"),
    impr: bi("impression share", "частка показів"),
  },
  cases: [
    {
      idx: "CASE /01",
      slug: "security-systems",
      title: bi(
        "Integrated security systems (AJAX, Smart Security)",
        "Інтегровані системи безпеки (AJAX, Smart Security)",
      ),
      desc: bi(
        "Google Search campaigns for a security-systems integrator: high-intent keywords around AJAX equipment and installation, tight geo-targeting and call tracking. Dominant share of voice in the niche.",
        "Кампанії в Google Пошуку для інтегратора систем безпеки: високоінтентні запити навколо обладнання AJAX та монтажу, точний гео-таргетинг і відстеження дзвінків. Домінуюча частка голосу в ніші.",
      ),
      tags: [bi("Google Ads", "Google Ads"), bi("Search", "Пошук"), bi("Security", "Безпека")],
      link: { label: "kratos-systems.com", href: "https://kratos-systems.com/" },
      metrics: [
        { value: "1 910", label: bi("requests", "заявки") },
        { value: "205 UAH", label: bi("cost per request", "вартість заявки") },
        { value: "5.1%", label: bi("conversion rate", "конверсія") },
        { value: "65.5%", label: bi("impression share", "частка показів") },
      ],
    },
    {
      idx: "CASE /02",
      slug: "law-practice",
      title: bi("Legal services — law practice", "Юридичні послуги — адвокатська практика"),
      desc: bi(
        "Lead generation for a law practice in a market where every click is expensive and trust decides. Search campaigns segmented by practice area, landing pages per service and strict negative-keyword hygiene to filter free-consultation hunters.",
        "Генерація лідів для юридичної практики на ринку, де кожен клік коштує дорого, а рішення ухвалюють на основі довіри. Пошукові кампанії, сегментовані за напрямом практики, лендинги під кожну послугу та строга робота з мінус-словами для відсіювання шукачів безкоштовних консультацій.",
      ),
      tags: [bi("Google Ads", "Google Ads"), bi("Search", "Пошук"), bi("Legal", "Юридична сфера")],
      ndaLabel: bi("Website under NDA", "Сайт під NDA"),
      metrics: [
        { value: "389", label: bi("requests", "заявки") },
        { value: "155 UAH", label: bi("cost per request", "вартість заявки") },
        { value: "2.37%", label: bi("conversion rate", "конверсія"), wide: true },
      ],
    },
    {
      idx: "CASE /03",
      slug: "crazy-box",
      title: bi("CRAZY BOX — e-commerce", "CRAZY BOX — e-commerce"),
      desc: bi(
        "Volume lead generation for an e-commerce brand: Search plus Shopping working as one system, feed optimization and bid strategies tuned for cost per request under 100 hryvnias at four-thousand-plus scale.",
        "Масштабна генерація заявок для e-commerce бренду: Пошук і Shopping працюють як єдина система, оптимізація фіда та стратегії ставок, налаштовані на вартість заявки нижче 100 гривень при масштабі понад чотири тисячі заявок.",
      ),
      tags: [bi("Google Ads", "Google Ads"), bi("Shopping", "Shopping"), bi("E-commerce", "E-commerce")],
      link: { label: "crazybox.com.ua", href: "https://crazybox.com.ua/" },
      metrics: [
        { value: "4 240", label: bi("requests", "заявки") },
        { value: "90.65 UAH", label: bi("cost per request", "вартість заявки") },
        { value: "4.06%", label: bi("conversion rate", "конверсія"), wide: true },
      ],
    },
  ] as CaseStudy[],
};

/** Looks up one case by its page slug — used by /cases/[slug] and by the
 * SEO admin module's "case" entity type (src/lib/seo/entity-registry.ts). */
export function getCase(slug: string): CaseStudy | undefined {
  return casesContent.cases.find((c) => c.slug === slug);
}
