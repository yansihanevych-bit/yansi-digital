"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/i18n/routing";
import type { BiString } from "@/content/detail-types";
import { bt } from "@/content/detail-types";
import { prefersReducedMotion } from "./gsapReduced";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function PerformanceLoop({
  locale,
  eyebrow,
  title,
  titleAccent,
  steps,
  loopLine,
}: {
  locale: Locale;
  eyebrow: string;
  title: BiString;
  titleAccent: BiString;
  steps: BiString[];
  loopLine: BiString;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const words = root.querySelectorAll(".avx-loop-word");
      const finalLine = root.querySelector(".avx-loop-final");

      if (reduced) {
        gsap.fromTo([...words, finalLine], { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.08 });
        return;
      }

      gsap.fromTo(
        words,
        { opacity: 0.2, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 70%" },
        },
      );
      gsap.fromTo(
        finalLine,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: finalLine, start: "top 90%" } },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="avx-loop section" style={{ background: "#170a04" }} ref={rootRef}>
      <div className="wrap">
        <div className="section-head" style={{ margin: "0 auto 40px", textAlign: "center" }}>
          <div className="eyebrow mono" style={{ justifyContent: "center" }}>
            <span className="line" />
            <span>{eyebrow}</span>
          </div>
          <h2>
            {bt(title, locale)} {bt(titleAccent, locale)}
          </h2>
        </div>
        <div className="avx-loop-row">
          {steps.map((step, i) => (
            <span className="avx-loop-word" key={i}>
              {bt(step, locale)}
              {i < steps.length - 1 && <span className="avx-loop-arrow">→</span>}
            </span>
          ))}
        </div>
        <p className="avx-loop-final">{bt(loopLine, locale)}</p>
      </div>
    </section>
  );
}
