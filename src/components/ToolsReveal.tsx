import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { homeDict } from "@/content/home";
import { bt } from "@/content/detail-types";
import { utmGeneratorContent } from "@/content/utm-generator";
import { googleAdsGeneratorContent } from "@/content/google-ads-generator";

/**
 * The panel pinned under the real footer, revealed as the page content
 * scrolls up and off it — see home.css's ".page-shell"/".tools-reveal"
 * comment for how the sticky-reveal trick works, and page.tsx for why this
 * has to live outside the ".page-shell" wrapper rather than inside Footer
 * itself (it needs to be a sibling *after* the higher z-index layer, not
 * nested inside it).
 */
export function ToolsReveal({ locale }: { locale: Locale }) {
  const tt = (key: string) => t(homeDict, locale, key);

  const tools = [
    {
      // Links to the free in-page ROI widget (RoiCalculator.tsx, id="roi")
      // rather than /calculator (the lead-capture project-cost tool) — this
      // card was renamed from "Project Cost Calculator" to "ROMI Calculator"
      // to match what it now points at.
      href: "/#roi",
      label: tt("tools_reveal_calc_title"),
      body: tt("tools_reveal_calc_body"),
    },
    {
      href: "/utm-generator",
      label: bt(utmGeneratorContent.eyebrow, locale),
      body: bt(utmGeneratorContent.lead, locale),
    },
    {
      href: "/google-ads-generator",
      label: bt(googleAdsGeneratorContent.eyebrow, locale),
      body: bt(googleAdsGeneratorContent.lead, locale),
    },
  ];

  return (
    <div className="tools-reveal">
      <div className="wrap">
        <div className="eyebrow mono">
          <span className="line" />
          <span>{tt("tools_reveal_eyebrow")}</span>
        </div>
        <h2>{tt("tools_reveal_title")}</h2>
        <p className="tools-reveal-sub">{tt("tools_reveal_sub")}</p>
        <div className="tools-reveal-grid">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="tools-reveal-card">
              <h3>{tool.label}</h3>
              <p>{tool.body}</p>
              <span className="tools-reveal-arrow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
