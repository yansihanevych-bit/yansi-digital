import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { homeDict, trustLogos } from "@/content/home";
import { resolveHomeBlocks, resolveHomeSeo } from "@/lib/pages/resolve-home-blocks";
import { resolveBilingual } from "@/lib/blocks/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { EmberField } from "@/components/EmberField";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HomeCtaSection } from "@/components/HomeCtaSection";
import { CountUpValue } from "@/components/CountUpValue";
import { RoiCalculator } from "@/components/RoiCalculator";
import { Footer } from "@/components/layout/Footer";
import { ToolsReveal } from "@/components/ToolsReveal";
import { ServicesTabs } from "@/components/ServicesTabs";
import { faqPageJsonLd, safeJsonLd } from "@/lib/json-ld";
import { BlockClickBridge } from "@/components/admin/block-click-bridge";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isUk = locale === "uk";
  const loc = isUk ? "uk" : "en";
  const defaultTitle = isUk
    ? "yan-si.io — Запали попит. Закривай більше угод."
    : "yan-si.io — Ignite Demand. Close More Deals.";
  const defaultDescription = isUk
    ? "Перформанс-маркетинг та AI-автоматизація в одному контурі зростання: Google Ads, Meta Ads, SEO та кастомна розробка для бізнесів, орієнтованих на зростання."
    : "Performance marketing and AI automation in one growth loop: Google Ads, Meta Ads, SEO, and custom development for growth-focused businesses.";

  // CMS override (spec §17, /admin/pages' SEO tab) — see
  // resolveHomeSeo()'s own comment for why this wiring was missing.
  const seo = await resolveHomeSeo();
  const title = seo?.title?.[loc]?.trim() || defaultTitle;
  const description = seo?.description?.[loc]?.trim() || defaultDescription;
  const ogImage = seo?.ogImageUrl?.trim() || undefined;
  const noindex = seo?.robots?.trim().toLowerCase().includes("noindex") ?? false;

  return buildPageMetadata({ path: isUk ? "/uk" : "/", title, description, ogImage, noindex });
}

const serviceCards = [
  { key: "svc1", href: "/services/performance-advertising" },
  { key: "svc2", href: "/services" },
  { key: "svc3", href: "/custom-ai-agents" },
  { key: "svc4", href: "/services" },
  { key: "svc5", href: "/services" },
  { key: "svc6", href: "/services" },
] as const;

const processSteps = ["proc1", "proc2", "proc3", "proc4", "proc5"] as const;
// Was six generic placeholder verticals with no links at all. Replaced with
// six of the seven real industries also listed in the header's Industries
// mega menu (src/content/site.ts) — "Specialized Industries" (the
// catch-all one) left out to keep this grid at 6 — each heading now links
// to its real /industries/[slug] page instead of dead-ending nowhere.
const industryCells = [
  { key: "ind1", href: "/industries/fintech-blockchain" },
  { key: "ind2", href: "/industries/healthtech-medtech" },
  { key: "ind3", href: "/industries/supply-chain-logistics" },
  { key: "ind4", href: "/industries/retail-ecommerce" },
  { key: "ind5", href: "/industries/travel-education" },
  { key: "ind6", href: "/industries/saas" },
] as const;
const advantageCards = ["adv1", "adv2", "adv3", "adv4", "adv5"] as const;
const caseCards = [
  { key: "case1", number: 1910, suffix: "" },
  { key: "case2", number: 155, suffix: " UAH" },
  { key: "case3", number: 4240, suffix: "" },
] as const;
// Real count is 3 (test1-3, see src/content/home.ts) — repeated once to
// reach the requested 6-card loop until more real testimonials exist.
// Only used when no CMS "testimonials" block is published (see
// resolveHomeBlocks() below); update src/db/bootstrap.ts's seed too if this
// changes, since a published CMS block overrides this fallback entirely.
const testimonialCards = ["test1", "test2", "test3", "test1", "test2", "test3"] as const;

// Same tool list already curated for the /services/performance-advertising
// detail page (src/content/detail-pages/marketing.ts) — reused here rather
// than inventing a separate "tech stack" list, so this only ever shows
// tools the studio genuinely uses.
const stackTools = [
  "Google Ads",
  "Meta Ads",
  "TikTok Ads",
  "Google Analytics 4",
  "Google Tag Manager",
  "HubSpot",
  "Hotjar",
  "Merchant Center",
  "Klaviyo",
  "Semrush",
  "Search Console",
  "Looker Studio",
];
const stackBadgeClasses = ["badge-1", "badge-2", "badge-3", "badge-4", "badge-5", "badge-6"];

const serviceIcons: Record<string, React.ReactNode> = {
  svc1: (
    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
    </svg>
  ),
  svc2: (
    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="4" height="8" rx="1" />
      <rect x="10" y="6" width="4" height="13" rx="1" />
      <rect x="17" y="3" width="4" height="16" rx="1" />
    </svg>
  ),
  svc3: (
    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="7" width="16" height="11" rx="3" />
      <circle cx="9" cy="12.5" r="1" />
      <circle cx="15" cy="12.5" r="1" />
      <path d="M12 7V4M9 4h6" />
    </svg>
  ),
  svc4: (
    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
    </svg>
  ),
  svc5: (
    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v12H8l-4 4V4z" />
    </svg>
  ),
  svc6: (
    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 17l6-6 4 4 6-8" />
      <path d="M14 7h6v6" />
    </svg>
  ),
};

const arrowIcon = (
  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF8A00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);
const arrowIconDark = (
  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#140900" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;
  const tt = (key: string) => t(homeDict, loc, key);

  // CMS-managed sections (spec §6/§14, task #38) — hero, cta, faq,
  // testimonials only, per src/lib/blocks/schema.ts's deliberate scope.
  // Each falls back to the original hardcoded Stage 1 copy below when
  // there's no published page yet, no block of that type, or the block
  // is hidden — see resolveHomeBlocks()'s own comment.
  const cms = await resolveHomeBlocks();
  const bi = (cmsValue: { en: string; uk: string } | undefined, fallbackKey: string) =>
    cmsValue ? resolveBilingual(cmsValue, loc) : tt(fallbackKey);

  const faqItems = cms.faq
    ? cms.faq.items.map((item) => ({ q: resolveBilingual(item.q, loc), a: resolveBilingual(item.a, loc) }))
    : ["faq1", "faq2", "faq3", "faq4"].map((k) => ({
        q: tt(`${k}_q`),
        a: tt(`${k}_a`),
      }));

  const testimonialItems = cms.testimonials
    ? cms.testimonials.items.map((item) => ({
        text: resolveBilingual(item.text, loc),
        author: resolveBilingual(item.author, loc),
      }))
    : testimonialCards.map((key) => ({ text: tt(`${key}_text`), author: tt(`${key}_author`) }));

  const servicesTabItems =
    cms.servicesTabs && cms.servicesTabs.items.length > 0
      ? cms.servicesTabs.items.map((item, i) => ({
          key: `cms-${i}`,
          label: resolveBilingual(item.label, loc),
          body: resolveBilingual(item.body, loc),
          href: item.href,
        }))
      : serviceCards.map(({ key, href }) => ({
          key,
          label: tt(`${key}_title`),
          body: tt(`${key}_tab_body`),
          href,
        }));

  return (
    <>
      {/* page-shell is the opaque, higher-stacked layer that scrolls up and
          off to uncover the sticky ToolsReveal panel beneath it — see
          home.css's ".page-shell" / ".tools-reveal" comment for how the
          reveal effect works. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqPageJsonLd(faqItems)) }}
      />
      {cms.isPreview && <BlockClickBridge />}
      <div className="page-shell">
      <section className="hero" id="hero" data-cms-block-type="hero">
        <div className="hero-flame" id="heroFlame" />
        <div className="hero-smoke" />
        <EmberField />

        <div className="wrap hero-content">
          <div className="eyebrow mono">
            <span className="line" />
            <span>{bi(cms.hero?.eyebrow, "hero_eyebrow")}</span>
          </div>
          <h1 className="hero-title">
            <span className="hl-1">{cms.hero ? resolveBilingual(cms.hero.titleLine1, loc) : "Ignite Demand."}</span>
            <br />
            <span className="hl-2">
              {cms.hero ? resolveBilingual(cms.hero.titleLine2, loc) : "Close More Deals."}
            </span>
          </h1>
          <p className="hero-sub">{bi(cms.hero?.sub, "hero_sub")}</p>
          <div className="hero-actions">
            <Link href={cms.hero?.primaryCtaHref ?? "/contact"} className="btn-cta btn-solid">
              <span>{bi(cms.hero?.primaryCtaLabel, "hero_cta_primary")}</span>
              {arrowIconDark}
            </Link>
            <a href={cms.hero?.secondaryCtaHref ?? "#services"} className="btn-cta">
              <span>{bi(cms.hero?.secondaryCtaLabel, "hero_cta_secondary")}</span>
            </a>
          </div>
        </div>

        <div className="scroll-cue mono">
          <span className="bar" />
          <span>{tt("scroll_cue")}</span>
        </div>
      </section>

      <section className="trust">
        <div className="wrap">
          <div className="trust-line">{tt("trust_line")}</div>
          <div className="trust-logos">
            {trustLogos.map((logo) => (
              <span key={logo}>{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Restructured to match the "avatar + heading + CTA on one side,
          stat grid on the other" layout the client referenced (feedback
          item #7, Sept 2026) — own colors/type, existing photo kept as
          asked. Facts become a 3+1 grid instead of an inline row; the 4th
          cell is deliberately not a number (there's no 4th real stat to
          report) but a short direct-access line instead. */}
      <section className="section sec-about" id="about">
        <div className="wrap about-grid-v2">
          <div className="about-left">
            <div className="about-avatar">
              {/* eslint-disable-next-line @next/next/no-img-element -- no next/image config in this project (see next.config.ts's images comment); a single static portrait doesn't need it */}
              <img src="/images/founder.jpg" alt={tt("about_photo_alt")} width={200} height={200} />
            </div>
            <div className="eyebrow mono">
              <span className="line" />
              <span>{tt("about_eyebrow")}</span>
            </div>
            <h2>{tt("about_title")}</h2>
            <p>{tt("about_body")}</p>
            <a href="https://www.linkedin.com/in/yansicmo/" target="_blank" rel="noopener noreferrer" className="btn-cta about-linkedin">
              <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF8A00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <line x1="7.5" y1="9.5" x2="7.5" y2="17" />
                <circle cx="7.5" cy="6.5" r="0.8" fill="#FF8A00" stroke="none" />
                <path d="M11.5 17v-4.5c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5V17" />
                <line x1="11.5" y1="9.5" x2="11.5" y2="17" />
              </svg>
              <span>{tt("about_linkedin")}</span>
            </a>
          </div>
          <div className="about-stats-grid">
            <div className="stat-card">
              <div className="num">16+</div>
              <div className="label">{tt("about_fact1")}</div>
            </div>
            <div className="stat-card">
              <div className="num">200+</div>
              <div className="label">{tt("about_fact2")}</div>
            </div>
            <div className="stat-card">
              <div className="num">6</div>
              <div className="label">{tt("about_fact3")}</div>
            </div>
            <div className="stat-card stat-card-cta">
              <svg className="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 12h8M8 8h8M8 16h5" />
                <rect x="3" y="4" width="18" height="16" rx="3" />
              </svg>
              <div className="stat-cta-text">{tt("about_fact4_cta")}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section sec-services" id="services">
        <div className="blob" />
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow mono">
              <span className="line" />
              <span>{tt("services_eyebrow")}</span>
            </div>
            <h2>{tt("services_title")}</h2>
            <p>{tt("services_sub")}</p>
          </div>
          <div className="card-grid">
            {serviceCards.map(({ key, href }) => (
              <Link key={key} href={href} className="card">
                <div className="icon">{serviceIcons[key]}</div>
                <h3>{tt(`${key}_title`)}</h3>
                <p>{tt(`${key}_body`)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-tools sec-stack">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow mono">
              <span className="line" />
              <span>{tt("stack_eyebrow")}</span>
            </div>
            <h2>{tt("stack_title")}</h2>
            <p>{tt("stack_sub")}</p>
          </div>
        </div>
        <div className="tools-marquee">
          <div className="tools-track">
            {[...stackTools, ...stackTools, ...stackTools].map((tool, i) => (
              <div className="tool-pill" key={`${tool}-${i}`}>
                <span className={`badge ${stackBadgeClasses[i % stackBadgeClasses.length]}`}>{tool.slice(0, 4)}</span>
                <span className="name">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sec-process" id="process">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow mono">
              <span className="line" />
              <span>{tt("process_eyebrow")}</span>
            </div>
            <h2>{tt("process_title")}</h2>
            <p>{tt("process_sub")}</p>
          </div>
          <div className="process-list">
            {processSteps.map((key, i) => (
              <div className="process-item" key={key}>
                <div className="process-num">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3>{tt(`${key}_title`)}</h3>
                  <p>{tt(`${key}_body`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sec-industries" id="industries">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow mono">
              <span className="line" />
              <span>{tt("industries_eyebrow")}</span>
            </div>
            <h2>{tt("industries_title")}</h2>
            <p>{tt("industries_sub")}</p>
          </div>
          <div className="industry-grid">
            {industryCells.map(({ key, href }) => (
              <Link href={href} className="industry-cell" key={key}>
                <h3>{tt(`${key}_title`)}</h3>
                <p>{tt(`${key}_body`)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section sec-advantages" id="advantages">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow mono">
              <span className="line" />
              <span>{tt("advantages_eyebrow")}</span>
            </div>
            <h2>{tt("advantages_title")}</h2>
          </div>
          <div className="advantages-grid">
            {advantageCards.map((key, i) => (
              <div className="adv-card" key={key}>
                <div className="adv-number">{String(i + 1).padStart(2, "0")}</div>
                <h3>{tt(`${key}_title`)}</h3>
                <p>{tt(`${key}_body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sec-cases" id="cases">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow mono">
              <span className="line" />
              <span>{tt("cases_eyebrow")}</span>
            </div>
            <h2>{tt("cases_title")}</h2>
            <p>{tt("cases_sub")}</p>
          </div>
          <div className="cases-grid">
            {caseCards.map(({ key, number, suffix }) => (
              <div className="case-card" key={key}>
                <div className="case-top">
                  <span className="mono">
                    <CountUpValue number={number} suffix={suffix} />
                  </span>
                </div>
                <div className="case-body">
                  <div className="tag">{tt(`${key}_tag`)}</div>
                  <h3>{tt(`${key}_title`)}</h3>
                  <p>{tt(`${key}_body`)}</p>
                  <div className="case-metric">{tt(`${key}_metric`)}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 36, position: "relative", zIndex: 2 }}>
            <Link href="/cases" className="btn-cta">
              <span>{tt("cases_all_btn")}</span>
              {arrowIcon}
            </Link>
          </div>
        </div>
      </section>

      <section className="section sec-testimonials" id="testimonials" data-cms-block-type="testimonials">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow mono">
              <span className="line" />
              <span>{bi(cms.testimonials?.eyebrow, "testimonials_eyebrow")}</span>
            </div>
            <h2>{bi(cms.testimonials?.title, "testimonials_title")}</h2>
            <p>{bi(cms.testimonials?.sub, "testimonials_sub")}</p>
          </div>
          {/* Infinite horizontal scroll, same translateX(-50%) marquee
              technique as the footer's "Close More Deals" strip — the item
              list is rendered twice so the loop point is invisible; the
              second copy is aria-hidden so screen readers only see each
              testimonial once. Pauses on hover so it's actually readable. */}
          <div className="testimonials-marquee">
            <div className="testimonials-track">
              {[...testimonialItems, ...testimonialItems].map((item, i) => (
                <div className="testimonial-card" key={i} aria-hidden={i >= testimonialItems.length}>
                  <div className="testimonial-header">
                    <div className="clutch-rating">
                      <span className="stars">★★★★★</span>
                    </div>
                  </div>
                  <p className="testimonial-text">{item.text}</p>
                  <div className="testimonial-author">
                    <div className="author-name">{item.author}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HomeCtaSection
        locale={loc}
        title={bi(cms.cta?.title, "cta_title")}
        body={bi(cms.cta?.body, "cta_body")}
        primaryLabel={bi(cms.cta?.primaryLabel, "cta_btn")}
        builderAttrs={{ "data-cms-block-type": "cta" }}
      />

      <section className="section sec-faq" id="faq" data-cms-block-type="faq">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow mono">
              <span className="line" />
              <span>{bi(cms.faq?.eyebrow, "faq_eyebrow")}</span>
            </div>
            <h2>{bi(cms.faq?.title, "faq_title")}</h2>
          </div>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      <RoiCalculator locale={loc} />

      {/* Recaps the services grid from earlier on the page as clickable
          tabs — each pill reveals its own short blurb instead of every
          pill pointing at the same static SEO paragraph (feedback item
          #2, Sept 2026). CMS-editable via the "servicesTabs" block; see
          ServicesTabs.tsx and resolve-home-blocks.ts. */}
      <ServicesTabs
        label={bi(cms.servicesTabs?.label, "services_recap_label")}
        items={servicesTabItems}
        allLabel={tt("services_recap_all")}
        allHref="/services"
        ctaLabel={tt("services_tab_cta")}
        builderAttrs={{ "data-cms-block-type": "servicesTabs" }}
      />

      <Footer locale={loc} source="home" />
      </div>
      <ToolsReveal locale={loc} />
    </>
  );
}
