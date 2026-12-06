"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/i18n/routing";
import type { BiString } from "@/content/detail-types";
import { bt } from "@/content/detail-types";
import { prefersReducedMotion } from "./gsapReduced";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * Large-typography statement section right after the hero — "Don't just
 * create content. / Create possibilities." Each line reveals with a
 * clip-path mask as it scrolls into view; the second phrase is staggered
 * in slightly after the first, per the brief's "Manifesto" spec.
 */
export function VideoManifesto({
  locale,
  eyebrow,
  title,
  titleAccent,
  lead,
  principle,
}: {
  locale: Locale;
  eyebrow: string;
  title: BiString;
  titleAccent: BiString;
  lead: BiString;
  principle: BiString;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll(".avx-manifesto-line");
      const quote = root.querySelector(".avx-manifesto-quote");

      if (reduced) {
        gsap.fromTo([...lines, quote], { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.1 });
        return;
      }

      gsap.fromTo(
        lines,
        { y: 100, opacity: 0, clipPath: "inset(0 0 100% 0)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root, start: "top 75%" },
        },
      );
      gsap.fromTo(
        quote,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: quote, start: "top 85%" } },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="avx-manifesto section" ref={rootRef}>
      <div className="wrap">
        <div className="eyebrow mono">
          <span className="line" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="avx-manifesto-title">
          <span className="avx-manifesto-line">{bt(title, locale)}</span>
          <span className="avx-manifesto-line avx-manifesto-accent">{bt(titleAccent, locale)}</span>
        </h2>
        <p className="avx-manifesto-lead">{bt(lead, locale)}</p>
        <p className="avx-manifesto-quote">{bt(principle, locale)}</p>
      </div>
    </section>
  );
}
