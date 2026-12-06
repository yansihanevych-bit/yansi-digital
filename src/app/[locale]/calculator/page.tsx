import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { CalculatorWizard } from "@/components/CalculatorWizard";
import { Footer } from "@/components/layout/Footer";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isUk = locale === "uk";
  const title = isUk ? "Калькулятор вартості проєкту" : "Project Cost Calculator";
  const description = isUk
    ? "Оберіть послуги та галузь — отримайте орієнтовну вартість проєкту та безкоштовну консультацію."
    : "Select your services and industry to get an approximate project cost and a free consultation.";
  const path = isUk ? "/uk/calculator" : "/calculator";
  return buildPageMetadata({ path, title, description, entity: { type: "tool", id: "calculator" } });
}

export default async function CalculatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;
  const isUk = loc === "uk";

  return (
    <>
      {/* This page had no <h1> at all — CalculatorWizard's step titles start
          at h2. Visually-hidden rather than shown: the wizard's own first
          step already establishes the visible heading, and this page's
          layout wasn't designed to have a second, stacked title above it.
          Matches generateMetadata's own title above. */}
      <h1 className="sr-only">{isUk ? "Калькулятор вартості проєкту" : "Project Cost Calculator"}</h1>
      <CalculatorWizard locale={loc} />
      <Footer locale={loc} source="calculator" />
    </>
  );
}
