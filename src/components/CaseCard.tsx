import type { CaseStudy } from "@/content/cases";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { bt } from "@/content/detail-types";

// Shared between the /cases hub (one row per case, heading level h2) and
// each case's own /cases/[slug] page (one case, heading level h1) — see
// SEO admin module Phase 1, which is what gave cases their own URLs in
// the first place. Keeping exactly one place that renders a case's
// idx/title/desc/tags/link/nda/metrics means the hub and the detail page
// can never visually drift apart.

const externalLinkIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

export function CaseCard({
  c,
  loc,
  headingLevel = "h2",
  linkToDetail = false,
}: {
  c: CaseStudy;
  loc: Locale;
  /** "h1" on the case's own detail page (it's the page's main heading);
   * "h2" on the hub page, where it's one row among several. */
  headingLevel?: "h1" | "h2";
  /** Shows a "View full case study" link to /cases/[slug] — used on the
   * hub page only; the detail page is already that link's destination. */
  linkToDetail?: boolean;
}) {
  const Heading = headingLevel;
  return (
    <div className="case-row">
      <div>
        <div className="case-idx">{c.idx}</div>
        <Heading>{bt(c.title, loc)}</Heading>
        <p className="desc">{bt(c.desc, loc)}</p>
        <div className="case-tags">
          {c.tags.map((tag) => (
            <span className="tag" key={tag.en}>
              {bt(tag, loc)}
            </span>
          ))}
        </div>
        {c.link && (
          <a href={c.link.href} target="_blank" rel="noopener noreferrer" className="case-link">
            {c.link.label} {externalLinkIcon}
          </a>
        )}
        {c.ndaLabel && <span className="case-nda">{bt(c.ndaLabel, loc)}</span>}
        {linkToDetail && (
          <div style={{ marginTop: 12 }}>
            <Link href={`/cases/${c.slug}`} className="case-link">
              {loc === "uk" ? "Детальніше про кейс" : "View full case study"}
            </Link>
          </div>
        )}
      </div>
      <div className="metric-grid">
        {c.metrics.map((m) => (
          <div className={`metric${m.wide ? " wide" : ""}`} key={m.label.en}>
            <div className="v">{m.value}</div>
            <div className="k">{bt(m.label, loc)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
