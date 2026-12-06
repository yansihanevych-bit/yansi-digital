import type { Locale } from "@/i18n/routing";
import type { BiString } from "@/content/detail-types";
import { bt } from "@/content/detail-types";

/**
 * Infinite horizontal marquee of the AI-video workflow steps (Idea → Prompt
 * → Concept → Generate → Edit → Iterate → Perform) — replaces this page's
 * old static "AI Workflow" pill row with the brief's requested marquee
 * treatment, using the workflow's own existing copy rather than inventing
 * new marquee text.
 *
 * Server-rendered, no client JS: the loop is pure CSS (see
 * .avx-marquee-track's keyframe in ai-video.css), and — same pattern
 * already established for the footer/testimonials marquees — the content
 * is duplicated once for the seamless loop but only the first copy is in
 * the accessibility tree; the second is `aria-hidden`, so nothing is
 * announced twice and no extra semantic text node exists for crawlers,
 * per the brief's own explicit DOM/SEO rule about this exact pattern.
 * prefers-reduced-motion pauses the animation entirely (ai-video.css).
 */
export function AvxMarquee({ locale, steps }: { locale: Locale; steps: BiString[] }) {
  const labels = steps.map((s) => bt(s, locale));

  return (
    <div className="avx-marquee" aria-hidden="false">
      <div className="avx-marquee-track">
        <div className="avx-marquee-set">
          {labels.map((label, i) => (
            <span key={i} className="avx-marquee-item">
              {label}
              <span className="avx-marquee-dot" aria-hidden="true" />
            </span>
          ))}
        </div>
        <div className="avx-marquee-set" aria-hidden="true">
          {labels.map((label, i) => (
            <span key={i} className="avx-marquee-item">
              {label}
              <span className="avx-marquee-dot" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
