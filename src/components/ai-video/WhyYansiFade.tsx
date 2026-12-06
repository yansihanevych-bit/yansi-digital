"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./gsapReduced";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * "Why YanSi" sits in the brief's Low-motion tier — everywhere else on this
 * page gets a dedicated cinematic treatment, but this section's own content
 * (five plain pillar cards) doesn't need one: a single fade+rise on scroll
 * is the whole motion budget here, same weight as the rest of the site's
 * "Why us" grids. `prefers-reduced-motion` skips straight to the final
 * state instead of animating anything.
 */
export function WhyYansiFade({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll(".adv-card"),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: root, start: "top 82%" } },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section sec-advantages" ref={rootRef}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow mono">
            <span className="line" />
            <span>{eyebrow}</span>
          </div>
          <h2>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
