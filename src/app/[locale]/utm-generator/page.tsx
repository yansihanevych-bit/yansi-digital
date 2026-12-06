import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { bt } from "@/content/detail-types";
import { utmGeneratorContent } from "@/content/utm-generator";
import { UtmGeneratorApp } from "@/components/UtmGeneratorApp";
import { Footer } from "@/components/layout/Footer";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const title = `${bt(utmGeneratorContent.heroHl1, loc)} ${bt(utmGeneratorContent.heroHl2, loc)}`;
  const description = bt(utmGeneratorContent.lead, loc);
  const path = loc === "uk" ? "/uk/utm-generator" : "/utm-generator";
  return buildPageMetadata({ path, title, description, entity: { type: "tool", id: "utm-generator" } });
}

export default async function UtmGeneratorPage({ params }: { params: Promise<{ locale: string }> }) {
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
            <span>{bt(utmGeneratorContent.eyebrow, loc)}</span>
          </div>
          <h1>
            {bt(utmGeneratorContent.heroHl1, loc)} <span className="hl-2">{bt(utmGeneratorContent.heroHl2, loc)}</span>
          </h1>
          <p className="hero-sub">{bt(utmGeneratorContent.lead, loc)}</p>
        </div>
      </section>

      <UtmGeneratorApp locale={loc} />

      <Footer locale={loc} source="utm-generator" />
    </>
  );
}
