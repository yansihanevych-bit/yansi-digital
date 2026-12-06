import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import { bt } from "@/content/detail-types";
import { aiVideoContent } from "@/content/ai-video";
import { Footer } from "@/components/layout/Footer";
import { HomeCtaSection } from "@/components/HomeCtaSection";
import { breadcrumbJsonLd, serviceJsonLd, safeJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { VideoProductionHero } from "@/components/ai-video/VideoProductionHero";
import { VideoManifesto } from "@/components/ai-video/VideoManifesto";
import { AvxMarquee } from "@/components/ai-video/AvxMarquee";
import { VideoCapabilities } from "@/components/ai-video/VideoCapabilities";
import { VideoProcess } from "@/components/ai-video/VideoProcess";
import { IdeaPossibilities } from "@/components/ai-video/IdeaPossibilities";
import { AiHumanSection } from "@/components/ai-video/AiHumanSection";
import { CreativeComparison } from "@/components/ai-video/CreativeComparison";
import { VideoShowcase } from "@/components/ai-video/VideoShowcase";
import { PerformanceLoop } from "@/components/ai-video/PerformanceLoop";
import { FilmGrain } from "@/components/ai-video/FilmGrain";
import { WhyYansiFade } from "@/components/ai-video/WhyYansiFade";
import { CtaMagnetic } from "@/components/ai-video/CtaMagnetic";

// The "AI Video" direction — see docs/AI-VIDEO-SPEC (design brief given by
// the client) for the full section-by-section brief. Two rules drove every
// decision in this file: (1) never show the words "Video Production"
// anywhere in the UI — only "AI Video" / "AI VIDEO" — the route segment
// below is the one deliberate exception, kept as an internal technical
// slug; and (2) no fabricated video/portfolio/client assets anywhere on
// this page — every "visual" element below (hero background, process
// frames, showcase cards) is an abstract/typographic/data-driven
// treatment built from the site's own tokens, not stock footage or an
// invented case study. See the individual ai-video components for the
// per-section reasoning.
//
// This redesign (cinematic hero/manifesto/pinned process/etc., built with
// GSAP + ScrollTrigger) replaces the page's previous simpler layout. It
// intentionally leaves untouched: the global header/footer/mega menu, all
// other pages, the CMS/auth/admin architecture, this page's SEO wiring
// (generateMetadata/JSON-LD below), and the global color tokens — only
// this page's body markup and its own `.avx-*` styles (ai-video.css)
// changed.

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const path = loc === "uk" ? "/uk/videoproduction" : "/videoproduction";
  return buildPageMetadata({
    path,
    title: aiVideoContent.seo.title,
    description: aiVideoContent.seo.description,
    entity: { type: "tool", id: "videoproduction" },
  });
}

export default async function AiVideoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;
  const c = aiVideoContent;
  const path = "/videoproduction";

  const jsonLd = [
    breadcrumbJsonLd(
      [
        { name: t(siteDict, loc, "bc_home"), path: "/" },
        { name: "AI Video", path },
      ],
      loc,
    ),
    serviceJsonLd({ name: "AI Video", description: c.seo.description, path, locale: loc }),
  ];

  return (
    <div className="avx-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <FilmGrain />

      <VideoProductionHero
        locale={loc}
        homeLabel={t(siteDict, loc, "bc_home")}
        eyebrow={c.hero.eyebrow}
        heroHl1={c.hero.heroHl1}
        heroHl2={c.hero.heroHl2}
        lead={c.hero.lead}
        ctaPrimary={c.hero.ctaPrimary}
        ctaSecondary={c.hero.ctaSecondary}
      />

      <VideoManifesto
        locale={loc}
        eyebrow={bt(c.positioning.eyebrow, loc)}
        title={c.positioning.title}
        titleAccent={c.positioning.titleAccent}
        lead={c.positioning.lead}
        principle={c.positioning.principle}
      />

      <AvxMarquee locale={loc} steps={c.workflow.steps} />

      <VideoCapabilities
        locale={loc}
        eyebrow={bt(c.capabilities.eyebrow, loc)}
        title={bt(c.capabilities.title, loc)}
        tiles={c.capabilities.tiles}
      />

      <VideoProcess locale={loc} eyebrow={bt(c.process.eyebrow, loc)} title={bt(c.process.title, loc)} steps={c.process.steps} />

      <IdeaPossibilities
        locale={loc}
        eyebrow={bt(c.creativeScaling.eyebrow, loc)}
        title={c.creativeScaling.title}
        titleAccent={c.creativeScaling.titleAccent}
        lead={c.creativeScaling.lead}
        steps={c.creativeScaling.steps}
      />

      <AiHumanSection
        locale={loc}
        eyebrow={bt(c.aiHuman.eyebrow, loc)}
        title={c.aiHuman.title}
        titleAccent={c.aiHuman.titleAccent}
        aiLabel={c.aiHuman.aiLabel}
        aiPoints={c.aiHuman.aiPoints}
        yansiLabel={c.aiHuman.yansiLabel}
        yansiPoints={c.aiHuman.yansiPoints}
        result={c.aiHuman.result}
      />

      <VideoShowcase
        locale={loc}
        eyebrow={bt(c.featuredWork.eyebrow, loc)}
        title={bt(c.featuredWork.title, loc)}
        comingSoon={c.featuredWork.comingSoon}
        categories={c.featuredWork.categories}
      />

      <PerformanceLoop
        locale={loc}
        eyebrow={bt(c.performance.eyebrow, loc)}
        title={c.performance.title}
        titleAccent={c.performance.titleAccent}
        steps={c.performance.steps}
        loopLine={c.performance.loopLine}
      />

      {/* ============ WHY YANSI (low motion tier: simple fade) ============ */}
      <WhyYansiFade eyebrow={bt(c.whyYansi.eyebrow, loc)} title={bt(c.whyYansi.title, loc)}>
        <div className="advantages-grid">
          {c.whyYansi.pillars.map((pillar, i) => (
            <div className="adv-card" key={i}>
              <div className="adv-number">{String(i + 1).padStart(2, "0")}</div>
              <h3>{bt(pillar.title, loc)}</h3>
              <p>{bt(pillar.body, loc)}</p>
            </div>
          ))}
        </div>
      </WhyYansiFade>

      <CreativeComparison
        locale={loc}
        eyebrow={bt(c.compare.eyebrow, loc)}
        title={bt(c.compare.title, loc)}
        headTraditional={bt(c.compare.headTraditional, loc)}
        headAiVideo={c.compare.headAiVideo}
        rows={c.compare.rows}
      />

      {/* ============ FINAL CTA ============ */}
      <HomeCtaSection
        locale={loc}
        eyebrow={c.finalCta.eyebrow}
        title={`${bt(c.finalCta.title, loc)} ${bt(c.finalCta.titleLine2, loc)}`}
        body={bt(c.finalCta.body, loc)}
        primaryLabel={bt(c.finalCta.ctaPrimary, loc)}
        primaryHref="/contact"
        id="ai-video-cta"
      />
      <CtaMagnetic targetId="ai-video-cta" />

      <Footer locale={loc} source="videoproduction" />
    </div>
  );
}
