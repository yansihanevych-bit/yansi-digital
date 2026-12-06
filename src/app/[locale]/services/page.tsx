import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import { bt } from "@/content/detail-types";
import { servicesHub, type HubTile } from "@/content/services-hub";
import { Footer } from "@/components/layout/Footer";
import { HireTile } from "@/components/HireTile";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const title = `${bt(servicesHub.heroHl1, loc)} ${bt(servicesHub.heroHl2, loc)}`;
  const description = bt(servicesHub.lead, loc);
  const path = loc === "uk" ? "/uk/services" : "/services";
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

function ServiceTiles({ tiles, locale, learnMore }: { tiles: HubTile[]; locale: Locale; learnMore: string }) {
  return (
    <>
      {tiles.map((tile, i) => (
        <Link key={tile.slug} href={tile.href} className="svc-tile">
          <div className="idx">{String(i + 1).padStart(2, "0")}</div>
          <h3>{bt(tile.title, locale)}</h3>
          <p>{bt(tile.body, locale)}</p>
          <span className="go">
            <span>{learnMore}</span>
            {arrowIcon}
          </span>
        </Link>
      ))}
    </>
  );
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;
  const learnMore = bt(servicesHub.learnMore, loc);

  return (
    <>
      <section className="services-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{t(siteDict, loc, "bc_home")}</Link> / <span>{t(siteDict, loc, "nav_services")}</span>
          </div>
          <div className="eyebrow mono">
            <span className="line" />
            <span>{bt(servicesHub.eyebrow, loc)}</span>
          </div>
          <h1>
            {bt(servicesHub.heroHl1, loc)}
            <br />
            {bt(servicesHub.heroHl2, loc)}
          </h1>
          <p className="lead">{bt(servicesHub.lead, loc)}</p>
        </div>
      </section>

      <section className="page-content" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <h2 className="cat-title">
            <span className="num">{servicesHub.marketing.num}</span>
            <span>{bt(servicesHub.marketing.catTitle, loc)}</span>
          </h2>
          <p className="cat-sub">{bt(servicesHub.marketing.catSub, loc)}</p>
          <div className="svc-grid">
            <ServiceTiles tiles={servicesHub.marketing.tiles} locale={loc} learnMore={learnMore} />
          </div>

          <h2 className="cat-title">
            <span className="num">{servicesHub.development.num}</span>
            <span>{bt(servicesHub.development.catTitle, loc)}</span>
          </h2>
          <p className="cat-sub">{bt(servicesHub.development.catSub, loc)}</p>
          <div className="svc-grid">
            <ServiceTiles tiles={servicesHub.development.tiles} locale={loc} learnMore={learnMore} />
            <HireTile label={bt(servicesHub.hireUs, loc)} />
          </div>
        </div>
      </section>

      <Footer locale={loc} source="services" />
    </>
  );
}
