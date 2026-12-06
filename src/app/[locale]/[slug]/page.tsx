import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import { homeDict } from "@/content/home";
import { resolveBilingual, type HeroBlock } from "@/lib/blocks/schema";
import { resolveCmsPage } from "@/lib/pages/resolve-cms-page";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Footer } from "@/components/layout/Footer";
import { HomeCtaSection } from "@/components/HomeCtaSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServicesTabs } from "@/components/ServicesTabs";
import { BlockClickBridge } from "@/components/admin/block-click-bridge";

/**
 * Generic public renderer for pages created in /admin/pages.
 *
 * Every other route in this app is a hand-built page.tsx — deliberately
 * (see src/lib/blocks/schema.ts's scope note: bespoke sections aren't
 * worth turning into generic CMS blocks). But that meant a brand-new page
 * created here — any slug that isn't already one of those hardcoded
 * routes — had nowhere to actually render: the admin UI let you create it,
 * fill in blocks, and publish it, and nothing on the public site ever
 * showed it. That's this file's whole job: it only ever matches when no
 * more specific route claims the URL first (Next.js tries static/dynamic
 * siblings — /services, /blog/[slug], etc. — before this one at the same
 * level), and renders whatever blocks a CMS page has using the same 5
 * block types (hero/cta/faq/testimonials/servicesTabs) the homepage
 * already supports.
 *
 * Deliberately a single dynamic segment ([slug]), not a catch-all
 * ([...slug]) — a brand-new page can only live at a one-segment URL, e.g.
 * "/promo", not "/promo/summer". That's a real limitation (multi-segment
 * new pages will just 404), accepted so every part of this feature can be
 * created and edited the exact same way as every other file in this repo:
 * GitHub's own "Add file"/"Upload files" web forms reject creating a
 * folder whose name contains "..." (as in "[...slug]") — they mistake it
 * for a path-traversal attempt — even though git itself has no such
 * restriction. "[slug]" has none of that trouble and already exists
 * elsewhere in this app (blog/[slug], services/[slug]).
 *
 * If an admin instead creates a page at a slug that DOES match an
 * existing hardcoded route (e.g. "/services"), this file is never reached
 * for it — that route's own page.tsx still renders. Only its SEO tab has
 * any effect there, via buildPageMetadata()'s own generic lookup.
 */

const arrowIconDark = (
  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#140900" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

/** Hero CTA hrefs (safeHref in the block schema) can be an internal path,
 * an in-page anchor, or an external http(s)/mailto/tel link — only the
 * first two go through next-intl's locale-aware <Link>. */
function CtaLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const isHttp = /^https?:/i.test(href);
  return (
    <a href={href} className={className} target={isHttp ? "_blank" : undefined} rel={isHttp ? "noopener noreferrer" : undefined}>
      {children}
    </a>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const loc = locale as Locale;
  const logicalSlug = "/" + slug;
  const resolved = await resolveCmsPage(logicalSlug);
  if (!resolved) notFound();

  const hero = resolved.blocks.find((b): b is HeroBlock => b.type === "hero" && b.visible);
  const title = (hero && resolveBilingual(hero.data.titleLine1, loc)) || resolved.page.title;
  const description = hero ? resolveBilingual(hero.data.sub, loc) : "";
  const path = loc === "uk" ? `/uk${logicalSlug}` : logicalSlug;

  return buildPageMetadata({ path, title, description, noindex: resolved.isPreview });
}

export default async function CmsPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;
  const logicalSlug = "/" + slug;

  const resolved = await resolveCmsPage(logicalSlug);
  if (!resolved) notFound();

  const { page, blocks } = resolved;
  const homeLabel = t(siteDict, loc, "bc_home");
  const hero = blocks.find((b): b is HeroBlock => b.type === "hero" && b.visible);
  const visibleBlocks = blocks.filter((b) => b.visible && b.type !== "hero");

  return (
    <>
      {resolved.isPreview && <BlockClickBridge />}
      <section className="page-hero" {...(hero ? { "data-cms-block-id": hero.id } : {})}>
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{homeLabel}</Link>
            {" / "}
            <span>{page.title}</span>
          </div>
          {hero ? (
            <>
              {resolveBilingual(hero.data.eyebrow, loc) && (
                <div className="eyebrow mono">
                  <span className="line" />
                  <span>{resolveBilingual(hero.data.eyebrow, loc)}</span>
                </div>
              )}
              <h1>
                <span className="hl-1">{resolveBilingual(hero.data.titleLine1, loc)}</span>
                {resolveBilingual(hero.data.titleLine2, loc) && (
                  <>
                    <br />
                    <span className="hl-2">{resolveBilingual(hero.data.titleLine2, loc)}</span>
                  </>
                )}
              </h1>
              {resolveBilingual(hero.data.sub, loc) && <p className="lead">{resolveBilingual(hero.data.sub, loc)}</p>}
              <div className="page-cta">
                {resolveBilingual(hero.data.primaryCtaLabel, loc) && (
                  <CtaLink href={hero.data.primaryCtaHref || "/contact"} className="btn-cta btn-solid">
                    <span>{resolveBilingual(hero.data.primaryCtaLabel, loc)}</span>
                    {arrowIconDark}
                  </CtaLink>
                )}
                {resolveBilingual(hero.data.secondaryCtaLabel, loc) && hero.data.secondaryCtaHref && (
                  <CtaLink href={hero.data.secondaryCtaHref} className="btn-cta">
                    <span>{resolveBilingual(hero.data.secondaryCtaLabel, loc)}</span>
                  </CtaLink>
                )}
              </div>
            </>
          ) : (
            <h1>{page.title}</h1>
          )}
        </div>
      </section>

      {visibleBlocks.map((block) => {
        switch (block.type) {
          case "cta":
            return (
              <HomeCtaSection
                key={block.id}
                locale={loc}
                title={resolveBilingual(block.data.title, loc)}
                body={resolveBilingual(block.data.body, loc)}
                primaryLabel={resolveBilingual(block.data.primaryLabel, loc)}
                builderAttrs={{ "data-cms-block-id": block.id }}
              />
            );

          case "faq":
            if (block.data.items.length === 0) return null;
            return (
              <section className="section sec-faq" key={block.id} data-cms-block-id={block.id}>
                <div className="wrap">
                  <div className="section-head">
                    {resolveBilingual(block.data.eyebrow, loc) && (
                      <div className="eyebrow mono">
                        <span className="line" />
                        <span>{resolveBilingual(block.data.eyebrow, loc)}</span>
                      </div>
                    )}
                    <h2>{resolveBilingual(block.data.title, loc)}</h2>
                  </div>
                  <FaqAccordion
                    items={block.data.items.map((item) => ({
                      q: resolveBilingual(item.q, loc),
                      a: resolveBilingual(item.a, loc),
                    }))}
                  />
                </div>
              </section>
            );

          case "testimonials":
            if (block.data.items.length === 0) return null;
            return (
              <section className="section sec-testimonials" key={block.id} data-cms-block-id={block.id}>
                <div className="wrap">
                  <div className="section-head">
                    {resolveBilingual(block.data.eyebrow, loc) && (
                      <div className="eyebrow mono">
                        <span className="line" />
                        <span>{resolveBilingual(block.data.eyebrow, loc)}</span>
                      </div>
                    )}
                    <h2>{resolveBilingual(block.data.title, loc)}</h2>
                    {resolveBilingual(block.data.sub, loc) && <p>{resolveBilingual(block.data.sub, loc)}</p>}
                  </div>
                  <div className="testimonials-grid">
                    {block.data.items.map((item, i) => (
                      <div className="testimonial-card" key={i}>
                        <p className="testimonial-text">{resolveBilingual(item.text, loc)}</p>
                        <div className="testimonial-author">{resolveBilingual(item.author, loc)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );

          case "servicesTabs":
            if (block.data.items.length === 0) return null;
            return (
              <ServicesTabs
                key={block.id}
                label={resolveBilingual(block.data.label, loc)}
                items={block.data.items.map((item, i) => ({
                  key: `${block.id}-${i}`,
                  label: resolveBilingual(item.label, loc),
                  body: resolveBilingual(item.body, loc),
                  href: item.href,
                }))}
                allLabel={t(homeDict, loc, "services_recap_all")}
                allHref="/services"
                ctaLabel={t(homeDict, loc, "services_tab_cta")}
                builderAttrs={{ "data-cms-block-id": block.id }}
              />
            );

          default:
            return null;
        }
      })}

      {!hero && visibleBlocks.length === 0 && (
        <section className="page-content">
          <div className="wrap">
            <p className="lead">This page doesn&apos;t have any published content yet.</p>
          </div>
        </section>
      )}

      <Footer locale={loc} source={page.slug} />
    </>
  );
}
