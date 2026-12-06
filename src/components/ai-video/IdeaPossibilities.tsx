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
 * "One idea. Infinite possibilities." — the page's signature interaction
 * (brief §17-19). The existing copy already gives a real funnel (one idea
 * → 10 hooks → 5 visual directions → 3 formats → multiple ads →
 * performance data → new iterations); nothing here is invented. Desktop:
 * pinned, the first item stays put while each following branch reveals
 * with a line that draws itself in (scaleY) as the user scrolls. Mobile:
 * a plain staggered reveal, no pin, no line-drawing.
 */
export function IdeaPossibilities({ locale, eyebrow, title, titleAccent, lead, steps }: {
  locale: Locale;
  eyebrow: string;
  title: BiString;
  titleAccent: BiString;
  lead: BiString;
  steps: BiString[];
}) {
  const pinRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const mm = gsap.matchMedia();

    mm.add({ isDesktop: "(min-width: 900px)", isMobile: "(max-width: 899px)" }, (context) => {
      const { isDesktop } = context.conditions as { isDesktop: boolean };

      if (isDesktop && pinRef.current && !reduced) {
        const branches = pinRef.current.querySelectorAll(".avx-branch");
        const lines = pinRef.current.querySelectorAll(".avx-branch-line");
        gsap.set(branches, { opacity: 0.15, y: 16 });
        gsap.set(lines, { scaleY: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: `+=${Math.max(400, (steps.length - 1) * 90)}%`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        branches.forEach((branch, i) => {
          if (i === 0) return;
          tl.to(lines[i - 1], { scaleY: 1, duration: 1, ease: "power2.out" }, i - 1).to(
            branch,
            { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
            i - 0.6,
          );
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      }

      if (isDesktop && reduced) {
        gsap.set(pinRef.current?.querySelectorAll(".avx-branch") ?? [], { opacity: 1, y: 0 });
        gsap.set(pinRef.current?.querySelectorAll(".avx-branch-line") ?? [], { scaleY: 1 });
        return;
      }

      if (!isDesktop && mobileRef.current) {
        const items = mobileRef.current.querySelectorAll(".avx-branch-m");
        if (reduced) {
          gsap.set(items, { opacity: 1, y: 0 });
          return;
        }
        const anims = gsap.utils.toArray<HTMLElement>(items).map((item) =>
          gsap.fromTo(
            item,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 85%" } },
          ),
        );
        return () => anims.forEach((a) => a.scrollTrigger?.kill());
      }
    });

    return () => mm.revert();
  }, [steps]);

  return (
    <section className="avx-idea section" style={{ background: "#170a04" }}>
      <div className="wrap">
        <div className="section-head" style={{ margin: "0 auto 48px", textAlign: "center" }}>
          <div className="eyebrow mono" style={{ justifyContent: "center" }}>
            <span className="line" />
            <span>{eyebrow}</span>
          </div>
          <h2>
            {bt(title, locale)} {bt(titleAccent, locale)}
          </h2>
          <p>{bt(lead, locale)}</p>
        </div>
      </div>

      {/* Desktop: pinned, self-drawing funnel */}
      <div className="avx-idea-pin avx-process-desktop-only" ref={pinRef}>
        <div className="wrap avx-branch-column">
          {steps.map((step, i) => (
            <div key={i} className="avx-branch-wrap">
              {i > 0 && <span className="avx-branch-line" aria-hidden="true" />}
              <div className="avx-branch">
                <span className="avx-branch-pill">{bt(step, locale)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: plain staggered reveal */}
      <div className="wrap avx-process-mobile-only" ref={mobileRef}>
        <div className="avx-branch-column avx-branch-column-mobile">
          {steps.map((step, i) => (
            <div key={i} className="avx-branch-m">
              {i > 0 && <span className="avx-branch-line avx-branch-line-static" aria-hidden="true" />}
              <span className="avx-branch-pill">{bt(step, locale)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
