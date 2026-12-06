import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import type { DetailPageContent } from "@/content/detail-types";
import { getDetailPage } from "@/content/detail-pages";
import { DetailPageTemplate, buildDetailMetadata } from "@/components/DetailPageTemplate";

type LocaleParams = { params: Promise<{ locale: string }> };
type SlugParams = { params: Promise<{ locale: string; slug: string }> };

/**
 * Factory for the dynamic detail routes — /services/[slug],
 * /industries/[slug], /web-development-services/[slug] — which all render
 * the same DetailPageTemplate over a different content array. Kept as one
 * shared factory instead of copy-pasting the same
 * params/notFound/setRequestLocale wiring into three route files.
 */
export function createDynamicDetailRoute(pages: DetailPageContent[]) {
  function generateStaticParams() {
    return routing.locales.flatMap((locale) => pages.map((p) => ({ locale, slug: p.slug })));
  }

  async function generateMetadata({ params }: SlugParams): Promise<Metadata> {
    const { locale, slug } = await params;
    const page = pages.find((p) => p.slug === slug);
    if (!page) return {};
    return buildDetailMetadata(page, locale as Locale);
  }

  async function Page({ params }: SlugParams) {
    const { locale, slug } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    const page = pages.find((p) => p.slug === slug);
    if (!page) notFound();
    setRequestLocale(locale);
    return <DetailPageTemplate page={page} locale={locale as Locale} />;
  }

  return { generateStaticParams, generateMetadata, default: Page };
}

/**
 * Factory for the standalone single-slug detail routes at the site root
 * (/blockchain-development, /ai-development-services, /custom-ai-agents,
 * /nft-marketplace-development-services, /web-development-services).
 */
export function createStaticDetailRoute(slug: string) {
  function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
  }

  async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    const page = getDetailPage(slug);
    if (!page) return {};
    return buildDetailMetadata(page, locale as Locale);
  }

  async function Page({ params }: LocaleParams) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    const page = getDetailPage(slug);
    if (!page) notFound();
    setRequestLocale(locale);
    return <DetailPageTemplate page={page} locale={locale as Locale} />;
  }

  return { generateStaticParams, generateMetadata, default: Page };
}
