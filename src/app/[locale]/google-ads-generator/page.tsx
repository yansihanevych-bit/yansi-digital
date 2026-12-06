import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { bt } from "@/content/detail-types";
import { googleAdsGeneratorContent } from "@/content/google-ads-generator";
import { GoogleAdsGeneratorApp } from "@/components/GoogleAdsGeneratorApp";
import { Footer } from "@/components/layout/Footer";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const title = `${bt(googleAdsGeneratorContent.heroHl1, loc)} ${bt(googleAdsGeneratorContent.heroHl2, loc)}`;
  const description = bt(googleAdsGeneratorContent.lead, loc);
  const path = loc === "uk" ? "/uk/google-ads-generator" : "/google-ads-generator";
  return buildPageMetadata({ path, title, description, entity: { type: "tool", id: "google-ads-generator" } });
}

export default async function GoogleAdsGeneratorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;

  return (
    <>
      <section className="tool-hero">
        <div className="hero-flame" />
        <div className="wrap">
          <div className="eyebrow mono">
            <span className="line" />
            <span>{bt(googleAdsGeneratorContent.eyebrow, loc)}</span>
          </div>
          <h1>
            {bt(googleAdsGeneratorContent.heroHl1, loc)} <span className="hl-2">{bt(googleAdsGeneratorContent.heroHl2, loc)}</span>
          </h1>
          <p className="hero-sub">{bt(googleAdsGeneratorContent.lead, loc)}</p>
        </div>
      </section>

      <GoogleAdsGeneratorApp locale={loc} />

      <Footer locale={loc} source="google-ads-generator" />
    </>
  );
}
