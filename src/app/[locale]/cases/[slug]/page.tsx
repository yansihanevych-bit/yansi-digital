import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import { bt } from "@/content/detail-types";
import { casesContent, getCase } from "@/content/cases";
import { CaseCard } from "@/components/CaseCard";
import { Footer } from "@/components/layout/Footer";
import { breadcrumbJsonLd, safeJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

// One page per case study — SEO admin module, Phase 1. Previously every
// case lived only as one row on the /cases hub with no URL of its own, so
// it had no title/description/canonical to manage. Renders the exact same
// case content as the hub (via the shared CaseCard) plus its own
// breadcrumb, so the hub and this page never show conflicting copy.

type SlugParams = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => casesContent.cases.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: SlugParams): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  const c = getCase(slug);
  if (!c) return {};
  const title = bt(c.title, loc);
  const description = bt(c.desc, loc);
  const path = loc === "uk" ? `/uk/cases/${slug}` : `/cases/${slug}`;
  return buildPageMetadata({ path, title, description, entity: { type: "case", id: slug } });
}

export default async function CaseDetailPage({ params }: SlugParams) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const c = getCase(slug);
  if (!c) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;
  const path = `/cases/${slug}`;
  const title = bt(c.title, loc);

  const jsonLd = [
    breadcrumbJsonLd(
      [
        { name: t(siteDict, loc, "bc_home"), path: "/" },
        { name: t(siteDict, loc, "nav_cases"), path: "/cases" },
        { name: title, path },
      ],
      loc,
    ),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <section className="cases-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{t(siteDict, loc, "bc_home")}</Link> /{" "}
            <Link href="/cases">{t(siteDict, loc, "nav_cases")}</Link> / <span>{title}</span>
          </div>
        </div>
      </section>

      <section className="page-content" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <CaseCard c={c} loc={loc} headingLevel="h1" />
        </div>
      </section>

      <Footer locale={loc} source={`case-${slug}`} />
    </>
  );
}
