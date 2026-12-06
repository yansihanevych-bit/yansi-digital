import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import { bt } from "@/content/detail-types";
import { industriesHub } from "@/content/industries-hub";
import { Footer } from "@/components/layout/Footer";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const title = `${bt(industriesHub.heroHl1, loc)} ${bt(industriesHub.heroHl2, loc)}`;
  const description = bt(industriesHub.lead, loc);
  const path = loc === "uk" ? "/uk/industries" : "/industries";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

const arrowIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" width="16" height="16">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export default async function IndustriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;
  const learnMore = bt(industriesHub.learnMore, loc);

  return (
    <>
      <section className="services-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{t(siteDict, loc, "bc_home")}</Link> / <span>{t(siteDict, loc, "nav_industries")}</span>
          </div>
          <div className="eyebrow mono">
            <span className="line" />
            <span>{bt(industriesHub.eyebrow, loc)}</span>
          </div>
          <h1>
            {bt(industriesHub.heroHl1, loc)}
            <br />
            {bt(industriesHub.heroHl2, loc)}
          </h1>
          <p className="lead">{bt(industriesHub.lead, loc)}</p>
        </div>
      </section>

      <section className="page-content" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="svc-grid" style={{ marginTop: 20 }}>
            {industriesHub.tiles.map((tile, i) => (
              <Link key={tile.slug} href={tile.href} className="svc-tile">
                <div className="idx">{String(i + 1).padStart(2, "0")}</div>
                <h3>{bt(tile.title, loc)}</h3>
                <p>{bt(tile.body, loc)}</p>
                <span className="go">
                  <span>{learnMore}</span>
                  {arrowIcon}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer locale={loc} source="industries" />
    </>
  );
}
