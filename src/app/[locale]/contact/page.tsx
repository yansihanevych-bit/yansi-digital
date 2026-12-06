import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import { bt } from "@/content/detail-types";
import { contactContent } from "@/content/contact";
import { Footer } from "@/components/layout/Footer";
import { contactIcons } from "@/components/ContactIcons";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const title = `${bt(contactContent.heroHl1, loc)} ${bt(contactContent.heroHl2, loc)}`;
  const description = bt(contactContent.lead, loc);
  const path = loc === "uk" ? "/uk/contact" : "/contact";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;

  return (
    <>
      <section className="contact-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{t(siteDict, loc, "bc_home")}</Link> / <span>{t(siteDict, loc, "nav_contact_link")}</span>
          </div>
          <div className="eyebrow mono">
            <span className="line" />
            <span>{bt(contactContent.eyebrow, loc)}</span>
          </div>
          <h1>
            {bt(contactContent.heroHl1, loc)}
            <br />
            {bt(contactContent.heroHl2, loc)}
          </h1>
          <p className="lead">{bt(contactContent.lead, loc)}</p>
        </div>
      </section>

      <section className="page-content" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="contact-grid">
            {contactContent.cards.map((card) => (
              <a
                key={card.key}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className="contact-card"
              >
                <div className="cc-icon">{contactIcons[card.key]}</div>
                <div>
                  <div className="cc-label">{bt(card.label, loc)}</div>
                  <div className="cc-value">{card.value}</div>
                  <div className="cc-note">{bt(card.note, loc)}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="contact-extra">
            {contactContent.facts.map((fact) => (
              <span className="tag" key={fact.label.en}>
                <b>{bt(fact.label, loc)}</b> {bt(fact.value, loc)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer locale={loc} source="contact" />
    </>
  );
}
