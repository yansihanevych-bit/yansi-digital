import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import localFont from "next/font/local";
import { setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { BookCallProvider } from "@/components/BookCallProvider";
import { Header } from "@/components/layout/Header";
import { AttributionCapture } from "@/components/AttributionCapture";
import { getSiteGeneral, getSiteDefaultSeo } from "@/lib/settings";
import { resolveBilingual } from "@/lib/blocks/schema";
import "../globals.css";

// Fonts are self-hosted (next/font/local) rather than fetched from Google
// Fonts at build time: no external request on every build/deploy, no
// runtime dependency on Google's CDN, and next/font still handles
// preloading, font-display and zero layout shift the same way it would
// for next/font/google. Files are vendored under src/fonts/ (SIL Open
// Font License, sourced from the same Google Fonts releases) — see
// src/fonts/LICENSE.
const inter = localFont({
  src: [
    { path: "../../fonts/inter/inter-latin-800-normal.woff2", weight: "800", style: "normal" },
    { path: "../../fonts/inter/inter-latin-900-normal.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});
const unbounded = localFont({
  src: [
    { path: "../../fonts/unbounded/unbounded-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/unbounded/unbounded-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/unbounded/unbounded-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/unbounded/unbounded-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../../fonts/unbounded/unbounded-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-unbounded",
  display: "swap",
});
const manrope = localFont({
  src: [
    { path: "../../fonts/manrope/manrope-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/manrope/manrope-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/manrope/manrope-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/manrope/manrope-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-manrope",
  display: "swap",
});
const jetbrainsMono = localFont({
  src: [
    { path: "../../fonts/jetbrains-mono/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/jetbrains-mono/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale === "uk" ? "uk" : "en";
  const siteUrl = "https://yan-si.io";

  // Global Site Settings (spec §18, task #41) — falls back to the exact
  // values that used to be hardcoded here if the DB is unreachable or
  // nothing's been saved yet (see getSiteGeneral/getSiteDefaultSeo's own
  // comments), so this can never break metadata for every page at once.
  const [general, defaultSeo] = await Promise.all([getSiteGeneral(), getSiteDefaultSeo()]);
  const defaultTitle = resolveBilingual(defaultSeo.title, loc);
  const defaultDescription = resolveBilingual(defaultSeo.description, loc);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: defaultTitle,
      template: `%s | ${general.name}`,
    },
    description: defaultDescription,
    alternates: {
      languages: {
        en: "/",
        uk: "/uk",
      },
    },
    icons: {
      icon: general.faviconUrl || "/favicon.svg",
    },
    openGraph: {
      siteName: general.name,
      title: defaultTitle,
      description: defaultDescription,
      images: defaultSeo.ogImageUrl ? [defaultSeo.ogImageUrl] : undefined,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const loc = locale === "uk" ? "uk" : "en";

  const [general, defaultSeo] = await Promise.all([getSiteGeneral(), getSiteDefaultSeo()]);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: general.name,
    url: "https://yan-si.io",
    // Not rendered anywhere visually — the header's logo is styled text
    // (Header.tsx), not an image — but Organization JSON-LD's own `logo`
    // field is exactly this URL's intended, purely-structured-data use.
    ...(general.logoUrl ? { logo: general.logoUrl } : {}),
    description: resolveBilingual(defaultSeo.description, loc),
    sameAs: [general.social.linkedin, general.social.telegram, general.social.instagram].filter(Boolean),
    email: general.contactEmail,
    telephone: general.contactPhone,
  };

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${unbounded.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <NextIntlClientProvider>
          <AttributionCapture />
          <BookCallProvider locale={locale as Locale}>
            <Header locale={locale as Locale} />
            {children}
          </BookCallProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
