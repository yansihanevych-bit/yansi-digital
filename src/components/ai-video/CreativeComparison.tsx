"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/i18n/routing";
import { bt } from "@/content/detail-types";
import type { ComparisonRow } from "@/content/ai-video";
import { prefersReducedMotion } from "./gsapReduced";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * "AI vs Traditional" — kept as a real, accessible `<table>` (a data
 * comparison genuinely is tabular data) rather than replaced with a
 * one-becomes-many visual effect: building that honestly would need
 * multiple real creative variations to animate between, which don't
 * exist for this service yet, and faking them would misrepresent what
 * the studio can show today. The row-by-row scroll reveal below is the
 * motion budget this section gets instead.
 */
export function CreativeComparison({
  locale,
  eyebrow,
  title,
  headTraditional,
  headAiVideo,
  rows,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  headTraditional: string;
  headAiVideo: string;
  rows: ComparisonRow[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll("tbody tr"),
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.5, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: root, start: "top 80%" } },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section" style={{ background: "#170a04" }} ref={rootRef}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow mono">
            <span className="line" />
            <span>{eyebrow}</span>
          </div>
          <h2>{title}</h2>
        </div>
        <div className="compare-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th>{headTraditional}</th>
                <th>{headAiVideo}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  <td>{bt(row.traditional, locale)}</td>
                  <td>{bt(row.aiVideo, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
