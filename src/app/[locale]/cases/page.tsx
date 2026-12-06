import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import { bt } from "@/content/detail-types";
import { casesContent } from "@/content/cases";
import { Footer } from "@/components/layout/Footer";
import { CaseCard } from "@/components/CaseCard";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const title = `${bt(casesContent.heroHl1, loc)} ${bt(casesContent.heroHl2, loc)}`;
  const description = bt(casesContent.lead, loc);
  const path = loc === "uk" ? "/uk/cases" : "/cases";
  return buildPageMetadata({ path, title, description });
}

export default async function CasesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;

  return (
    <>
      <section className="cases-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{t(siteDict, loc, "bc_home")}</Link> / <span>{t(siteDict, loc, "nav_cases")}</span>
          </div>
          <div className="eyebrow mono">
            <span className="line" />
            <span>{bt(casesContent.eyebrow, loc)}</span>
          </div>
          <h1>
            {bt(casesContent.heroHl1, loc)}
            <br />
            {bt(casesContent.heroHl2, loc)}
          </h1>
          <p className="lead">{bt(casesContent.lead, loc)}</p>
        </div>
      </section>

      <section className="page-content" style={{ paddingTop: 10 }}>
        <div className="wrap">
          {casesContent.cases.map((c) => (
            <CaseCard c={c} loc={loc} key={c.idx} linkToDetail />
          ))}
          <p className="cases-note">{bt(casesContent.note, loc)}</p>
        </div>
      </section>

      <Footer locale={loc} source="cases" />
    </>
  );
}
