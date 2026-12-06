import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import { detailSharedDict, tierPrices } from "@/content/detail-shared";
import { bt, type DetailPageContent } from "@/content/detail-types";
import { getDetailHref, getRelatedPages } from "@/content/detail-pages";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/layout/Footer";
import { breadcrumbJsonLd, serviceJsonLd, safeJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { detailPageType } from "@/lib/seo/entity-registry";

const arrowIconDark = (
  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#140900" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);
const telegramIcon = (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const badgeClasses = ["badge-1", "badge-2", "badge-3", "badge-4", "badge-5", "badge-6"];

export async function buildDetailMetadata(page: DetailPageContent, locale: Locale): Promise<Metadata> {
  const title = bt(page.svcTitle, locale);
  const description = bt(page.heroLead, locale);
  const href = getDetailHref(page);
  const path = locale === "uk" ? `/uk${href}` : href;
  return buildPageMetadata({
    path,
    title,
    description,
    entity: { type: detailPageType(page.category), id: page.slug },
  });
}

export function DetailPageTemplate({ page, locale }: { page: DetailPageContent; locale: Locale }) {
  const ts = (key: string) => t(detailSharedDict, locale, key);
  const related = getRelatedPages(page);
  const tools = [...page.tools, ...page.tools, ...page.tools, ...page.tools];
  const isIndustry = page.category === "industry";
  const href = getDetailHref(page);
  const svcTitle = bt(page.svcTitle, locale);

  const sectionPath = isIndustry ? "/industries" : "/services";
  // Web Development is currently the only bcSection in use (platforms.ts) and
  // its own hub lives at /web-development-services — a fixed path is fine
  // here since no other category sets bcSection today.
  const bcSectionPath = "/web-development-services";
  const breadcrumbItems = [
    { name: t(siteDict, locale, "bc_home"), path: "/" },
    { name: isIndustry ? t(siteDict, locale, "nav_industries") : t(siteDict, locale, "nav_services"), path: sectionPath },
    ...(page.bcSection ? [{ name: bt(page.bcSection, locale), path: bcSectionPath }] : []),
    { name: svcTitle, path: href },
  ];
  const jsonLd = [
    breadcrumbJsonLd(breadcrumbItems, locale),
    ...(isIndustry
      ? []
      : [serviceJsonLd({ name: svcTitle, description: bt(page.heroLead, locale), path: href, locale })]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{t(siteDict, locale, "bc_home")}</Link>
            {" / "}
            <Link href={sectionPath}>{isIndustry ? t(siteDict, locale, "nav_industries") : t(siteDict, locale, "nav_services")}</Link>
            {page.bcSection && (
              <>
                {" / "}
                <Link href={bcSectionPath}>{bt(page.bcSection, locale)}</Link>
              </>
            )}
            {" / "}
            <span>{bt(page.svcTitle, locale)}</span>
          </div>
          <div className="eyebrow mono">
            <span className="line" />
            <span>{bt(page.svcTitle, locale)}</span>
          </div>
          <h1>
            <span className="hl-1">{bt(page.heroHl1, locale)}</span>
            <br />
            <span className="hl-2">{bt(page.heroHl2, locale)}</span>
          </h1>
          <p className="lead">{bt(page.heroLead, locale)}</p>
          <div className="page-cta">
            <Link href="/contact" className="btn-cta btn-solid">
              <span>{ts("hero_cta_primary")}</span>
              {arrowIconDark}
            </Link>
            <Link href="/services" className="btn-cta">
              <span>{ts("hero_cta_secondary")}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec-tools">
        <div className="wrap">
          <div className="tools-label mono">{ts("tools_label")}</div>
        </div>
        <div className="tools-marquee">
          <div className="tools-track">
            {tools.map((tool, i) => (
              <div className="tool-pill" key={`${tool}-${i}`}>
                <span className={`badge ${badgeClasses[i % badgeClasses.length]}`}>{tool.slice(0, 4)}</span>
                <span className="name">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-content">
        <div className="wrap grid-2">
          <div>
            <h2>{page.whatTitle ? bt(page.whatTitle, locale) : ts("what_title_default")}</h2>
            <p>{bt(page.whatBody, locale)}</p>

            <h3>{ts("included_title")}</h3>
            <ul className="check-list">
              {page.checklist.map((item) => (
                <li key={item.en}>{bt(item, locale)}</li>
              ))}
            </ul>

            <h3>{ts("whofor_title")}</h3>
            <p>{ts("whofor_body")}</p>
          </div>

          <div>
            <div className="side-card">
              <h3>{ts("qf_title")}</h3>
              {page.quickFacts.map((fact) => (
                <div className="fact-row" key={fact.k.en}>
                  <span className="k">{bt(fact.k, locale)}</span>
                  <span className="v">{bt(fact.v, locale)}</span>
                </div>
              ))}
              <Link href="/contact" className="btn-cta btn-solid" style={{ marginTop: 18 }}>
                <span>{ts("qf_cta")}</span>
              </Link>
            </div>
            <div className="side-card">
              <h3>{ts("pf_title")}</h3>
              <ul className="plain">
                <li>{ts("pf1")}</li>
                <li>{ts("pf2")}</li>
                <li>{ts("pf3")}</li>
                <li>{ts("pf4")}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section sec-decision">
        <div className="wrap">
          <div className="decision-grid">
            <div className="decision-left">
              <div className="eyebrow mono">
                <span className="dot" />
                <span>{ts("decision_eyebrow")}</span>
              </div>
              <h2>{bt(page.decisionTitle, locale)}</h2>
              <p className="lead">{bt(page.decisionLead, locale)}</p>
              <div className="decision-tags">
                {page.decisionTags.map((tag) => (
                  <span className="tag" key={tag.en}>
                    {bt(tag, locale)}
                  </span>
                ))}
              </div>
              <div className="decision-cta">
                <Link href="/contact" className="btn-cta btn-solid">
                  <span>{ts("decision_cta_primary")}</span>
                  {arrowIconDark}
                </Link>
                <a href="https://t.me/yan_si_io" target="_blank" rel="noopener noreferrer" className="btn-cta">
                  {telegramIcon}
                  <span>{ts("decision_cta_secondary")}</span>
                </a>
              </div>
            </div>
            <div className="decision-right">
              {page.decisionCardTexts.map((text, i) => (
                <div className="decision-card" key={i}>
                  <div className="process-num mono">{String(i + 1).padStart(2, "0")}</div>
                  <h3>{ts(`decision_card${i + 1}_title`)}</h3>
                  <p>{bt(text, locale)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="budget-tiers">
            <div className="tiers-label mono">{ts("tiers_label")}</div>
            <div className="tiers-grid">
              {[1, 2, 3].map((i) => (
                <div className="tier-card" key={i}>
                  <h4>{ts(`tier${i}_title`)}</h4>
                  <div className="tier-price">{tierPrices[i - 1]}</div>
                  <p>{ts(`tier${i}_text`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section sec-process" id="process">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow mono">
              <span className="line" />
              <span>{ts("process_eyebrow")}</span>
            </div>
            <h2>{ts("process_title")}</h2>
          </div>
          <div className="process-list">
            {[1, 2, 3, 4].map((i) => (
              <div className="process-item" key={i}>
                <div className="process-num">{String(i).padStart(2, "0")}</div>
                <div>
                  <h3>{ts(`proc${i}_title`)}</h3>
                  <p>{ts(`proc${i}_body`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sec-faq" id="faq">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow mono">
              <span className="line" />
              <span>{ts("faq_eyebrow")}</span>
            </div>
            <h2>{ts("faq_title")}</h2>
          </div>
          <FaqAccordion
            items={[1, 2, 3, 4].map((i) => ({ q: ts(`faq${i}_q`), a: ts(`faq${i}_a`) }))}
          />
        </div>
      </section>

      <section className="related-services">
        <div className="wrap">
          <h2>{ts("related_title")}</h2>
          <div className="related-grid">
            {related.map((r) => (
              <Link key={r.slug} href={getDetailHref(r)}>
                {bt(r.svcTitle, locale)}
              </Link>
            ))}
            <Link href="/">{ts("related_home")}</Link>
          </div>
        </div>
      </section>

      <Footer locale={locale} source={page.slug} />
    </>
  );
}
