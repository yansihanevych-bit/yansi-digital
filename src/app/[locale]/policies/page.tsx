import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { bt } from "@/content/detail-types";
import { policiesContent, type PolicySubsection } from "@/content/policies";
import { Footer } from "@/components/layout/Footer";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const title = bt(policiesContent.pageTitle, loc);
  const description = bt(policiesContent.pageLead, loc);
  const path = loc === "uk" ? "/uk/policies" : "/policies";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

function Subsection({ sub, locale }: { sub: PolicySubsection; locale: Locale }) {
  return (
    <>
      <h3>{bt(sub.heading, locale)}</h3>
      {sub.paragraphs?.map((p) => <p key={p.en}>{bt(p, locale)}</p>)}
      {sub.list && (
        <ul>
          {sub.list.map((item) => (
            <li key={item.text.en}>
              {item.label && <strong>{bt(item.label, locale)}</strong>}
              {item.label && ": "}
              {bt(item.text, locale)}
            </li>
          ))}
        </ul>
      )}
      {sub.emailContact && (
        <p>
          {bt(sub.emailContact.before, locale)} <a href={`mailto:${sub.emailContact.email}`}>{sub.emailContact.email}</a>.
        </p>
      )}
    </>
  );
}

export default async function PoliciesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;

  return (
    <>
      <section className="policies-page">
        <div className="wrap">
          <div className="page-header">
            <h1>{bt(policiesContent.pageTitle, loc)}</h1>
            <p>{bt(policiesContent.pageLead, loc)}</p>
          </div>

          <div className="policies-content">
            {policiesContent.sections.map((section) => (
              <div className="policy-section" key={section.title.en}>
                <h2>{bt(section.title, loc)}</h2>
                <p>
                  <strong>{bt(section.lastUpdated, loc)}</strong>
                </p>
                {section.subsections.map((sub) => (
                  <Subsection sub={sub} locale={loc} key={sub.heading.en} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer locale={loc} source="policies" />
    </>
  );
}
