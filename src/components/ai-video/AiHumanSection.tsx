"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/i18n/routing";
import type { BiString } from "@/content/detail-types";
import { bt } from "@/content/detail-types";
import { prefersReducedMotion } from "./gsapReduced";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function AiHumanSection({
  locale,
  eyebrow,
  title,
  titleAccent,
  aiLabel,
  aiPoints,
  yansiLabel,
  yansiPoints,
  result,
}: {
  locale: Locale;
  eyebrow: string;
  title: BiString;
  titleAccent: BiString;
  aiLabel: BiString;
  aiPoints: BiString[];
  yansiLabel: BiString;
  yansiPoints: BiString[];
  result: BiString;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const left = root.querySelector(".avx-ah-left");
      const right = root.querySelector(".avx-ah-right");
      const result = root.querySelector(".avx-ah-result");

      if (reduced) {
        gsap.fromTo([left, right, result], { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.1 });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        gsap.fromTo(
          left,
          { xPercent: -10, opacity: 0 },
          { xPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: root, start: "top 70%", end: "top 20%", scrub: 1 } },
        );
        gsap.fromTo(
          right,
          { xPercent: 10, opacity: 0 },
          { xPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: root, start: "top 70%", end: "top 20%", scrub: 1 } },
        );
      });
      mm.add("(max-width: 899px)", () => {
        gsap.fromTo(
          [left, right],
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 80%" } },
        );
      });

      gsap.fromTo(
        result,
        { opacity: 0, clipPath: "inset(0 50% 0 50%)" },
        { opacity: 1, clipPath: "inset(0 0% 0 0%)", duration: 0.8, ease: "power4.out", scrollTrigger: { trigger: result, start: "top 85%" } },
      );

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="avx-ai-human section" ref={rootRef}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow mono">
            <span className="line" />
            <span>{eyebrow}</span>
          </div>
          <h2>
            {bt(title, locale)} {bt(titleAccent, locale)}
          </h2>
        </div>
        <div className="ai-human-grid">
          <div className="side-card avx-ah-left">
            <h3>{bt(aiLabel, locale)}</h3>
            <ul className="plain">
              {aiPoints.map((p, i) => (
                <li key={i}>{bt(p, locale)}</li>
              ))}
            </ul>
          </div>
          <div className="side-card avx-ah-right">
            <h3>{bt(yansiLabel, locale)}</h3>
            <ul className="plain">
              {yansiPoints.map((p, i) => (
                <li key={i}>{bt(p, locale)}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="ai-human-result avx-ah-result">
          <span className="result-badge">{bt(result, locale)}</span>
        </div>
      </div>
    </section>
  );
}
