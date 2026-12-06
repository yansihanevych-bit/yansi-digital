"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";

export type ServiceTabItem = {
  key: string;
  label: string;
  body: string;
  href: string;
};

// Replaces the old static "services recap pills + one paragraph of SEO
// text" section (feedback item #2, Sept 2026): the pills now double as
// tab triggers, and each one reveals its own 2-3 sentence blurb instead of
// every pill pointing at the same generic paragraph underneath. Content is
// CMS-editable via the "servicesTabs" block (src/lib/blocks/schema.ts) —
// this component only renders whatever it's handed, with the original
// hardcoded copy as the fallback (see src/app/[locale]/page.tsx).
export function ServicesTabs({
  label,
  items,
  allLabel,
  allHref,
  ctaLabel,
  builderAttrs,
}: {
  label: string;
  items: ServiceTabItem[];
  allLabel: string;
  allHref: string;
  ctaLabel: string;
  // Visual page builder: see HomeCtaSection.tsx's own comment on this same
  // prop — spread onto the root <section> so BlockClickBridge can identify
  // this section inside the live-preview iframe, without an extra wrapper
  // <div> that could disturb .sec-services-recap's layout.
  builderAttrs?: { "data-cms-block-id"?: string; "data-cms-block-type"?: string };
}) {
  const [active, setActive] = useState(0);
  const current = items[active];

  if (items.length === 0) return null;

  return (
    <section className="section sec-services-recap" {...builderAttrs}>
      <div className="wrap">
        <div className="services-recap-row">
          <span className="services-recap-label mono">{label}</span>
          <div className="services-tabs-pills" role="tablist">
            {items.map((item, i) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`services-recap-pill services-tab-trigger${i === active ? " active" : ""}`}
                onClick={() => setActive(i)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <Link href={allHref} className="services-recap-pill services-recap-all">
            {allLabel}
          </Link>
        </div>

        {current && (
          <div className="services-tab-panel" role="tabpanel">
            <p className="seo-text">{current.body}</p>
            <Link href={current.href} className="services-tab-cta">
              {ctaLabel}
              <svg className="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
