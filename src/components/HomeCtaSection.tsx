"use client";

import { Link } from "@/i18n/navigation";
import { useBookCall } from "@/components/BookCallProvider";
import { EmberField } from "@/components/EmberField";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import type { Locale } from "@/i18n/routing";

// The homepage's closing CTA, redesigned to match the hero's "fire" motif
// (ambient embers + a pulsing glow, both already used in the hero) instead
// of being plain centered text on a flat gradient. Also gives visitors a
// second path: some people who are "not sure what they need" would rather
// talk to someone than fill in the calculator, and Book a Call already
// exists site-wide (see Header.tsx) via the same BookCallProvider — this
// just surfaces it here too instead of only in the header.
export function HomeCtaSection({
  locale,
  eyebrow,
  title,
  body,
  primaryLabel,
  primaryHref = "/calculator",
  id = "cta",
  builderAttrs,
}: {
  locale: Locale;
  // Optional small label above the heading — the homepage's own CTA never
  // used one, so it stays hidden unless a caller (e.g. the AI Video page)
  // passes one in.
  eyebrow?: string;
  title: string;
  body: string;
  primaryLabel: string;
  // Defaults to the homepage's own target (the ROI calculator) so that
  // call site keeps working unchanged; other pages can point this CTA
  // wherever their own primary conversion action should go.
  primaryHref?: string;
  id?: string;
  // Visual page builder: lets a draft-mode caller tag this section's root
  // element so BlockClickBridge (src/components/admin/block-click-bridge.tsx)
  // can identify it when clicked inside the live-preview iframe. Spread
  // directly onto the <section> below rather than wrapping this component
  // in an extra <div>, which would risk breaking .sec-cta's own layout
  // assumptions about being a direct section-level child. Never set for a
  // real visitor — see each call site's own isPreview check.
  builderAttrs?: { "data-cms-block-id"?: string; "data-cms-block-type"?: string };
}) {
  const { open: openBookCall } = useBookCall();
  const bookCallLabel = t(siteDict, locale, "nav_book_call");

  return (
    <section className="section sec-cta" id={id} {...builderAttrs}>
      <EmberField count={16} className="cta-embers" />
      <div className="cta-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="cta-content">
          {eyebrow && (
            <div className="eyebrow mono">
              <span className="line" />
              <span>{eyebrow}</span>
            </div>
          )}
          <h2>{title}</h2>
          <p>{body}</p>
          <div className="cta-actions">
            <Link href={primaryHref} className="btn-cta btn-solid">
              <span>{primaryLabel}</span>
              <svg
                className="ic"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#140900"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </Link>
            <button type="button" className="btn-ghost" onClick={openBookCall}>
              {bookCallLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
