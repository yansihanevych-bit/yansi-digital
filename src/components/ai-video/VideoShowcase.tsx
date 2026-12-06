"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/i18n/routing";
import type { BiString } from "@/content/detail-types";
import { bt } from "@/content/detail-types";
import { prefersReducedMotion } from "./gsapReduced";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

type Category = { name: string; body: BiString };

/**
 * Featured Work. There is no real portfolio video yet for this service —
 * per the brief, that's labeled honestly ("Coming soon") rather than
 * faked with invented client names or a fabricated case study, just
 * presented as large stacked cinematic cards instead of a plain grid.
 */
export function VideoShowcase({ locale, eyebrow, title, comingSoon, categories }: {
  locale: Locale;
  eyebrow: string;
  title: string;
  comingSoon: BiString;
  categories: Category[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".avx-showcase-card")).forEach((card) => {
        gsap.fromTo(
          card,
          { y: 100, scale: 0.94, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 88%" } },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="avx-showcase section sec-cases" id="featured-work" style={{ background: "#170a04" }} ref={rootRef}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow mono">
            <span className="line" />
            <span>{eyebrow}</span>
          </div>
          <h2>{title}</h2>
        </div>
        <div className="avx-showcase-stack">
          {categories.map((cat, i) => (
            <div className="avx-showcase-card" key={cat.name} style={{ zIndex: categories.length - i }}>
              <div className="avx-showcase-idx mono">{String(i + 1).padStart(2, "0")} / PROJECT</div>
              <div className="avx-showcase-frame">
                <span className="avx-showcase-frame-tag mono">{cat.name}</span>
              </div>
              <div className="avx-showcase-meta">
                <h3>{cat.name}</h3>
                <p>{bt(cat.body, locale)}</p>
                <span className="coming-soon-tag">{bt(comingSoon, locale)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
