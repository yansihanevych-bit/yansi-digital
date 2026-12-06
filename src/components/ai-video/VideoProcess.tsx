"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/i18n/routing";
import type { BiString } from "@/content/detail-types";
import { bt } from "@/content/detail-types";
import { prefersReducedMotion } from "./gsapReduced";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

type Step = { title: BiString; body: BiString };

/**
 * The signature "cinematic" section (brief §12-16): a pinned, scroll
 * -scrubbed timeline through the six process steps on desktop, with a
 * central visual frame that crossfades between steps and typography that
 * dims the previous/next step while the active one stays fully bright.
 *
 * There's no real per-step footage to put in that frame, so each frame is
 * an intentional abstract gradient treatment (built from the site's own
 * accent tokens) rather than a stock photo or a broken placeholder — see
 * this page's top comment on not fabricating video/portfolio assets.
 *
 * Mobile gets a completely different, unpinned DOM/animation path (brief
 * §16), not just the desktop one with pinning switched off — a 700vh pin
 * on a phone is exactly what the brief says not to do.
 */
export function VideoProcess({ locale, eyebrow, title, steps }: { locale: Locale; eyebrow: string; title: string; steps: Step[] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const visualRefs = useRef<HTMLDivElement[]>([]);
  const textRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 900px)",
        isMobile: "(max-width: 899px)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };

        if (isDesktop && pinRef.current && !reduced) {
          const visuals = visualRefs.current;
          const texts = textRefs.current;
          gsap.set(visuals.slice(1), { opacity: 0, scale: 0.95 });
          gsap.set(texts.slice(1), { opacity: 0.3 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinRef.current,
              start: "top top",
              end: `+=${steps.length * 100}%`,
              scrub: 1,
              pin: true,
              anticipatePin: 1,
            },
          });

          steps.forEach((_, i) => {
            if (i === 0) return;
            const prev = i - 1;
            tl.to(visuals[prev], { scale: 1.05, opacity: 0, duration: 1, ease: "power3.inOut" }, prev)
              .fromTo(visuals[i], { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "power3.inOut" }, prev)
              .to(texts[prev], { opacity: 0.3, duration: 1, ease: "power3.inOut" }, prev)
              .fromTo(texts[i], { opacity: 0.3 }, { opacity: 1, duration: 1, ease: "power3.inOut" }, prev);
          });

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        }

        if (isDesktop && reduced) {
          // Reduced motion, desktop: show the steps as a simple static
          // grid instead of pinning/scrubbing anything.
          gsap.set(visualRefs.current, { opacity: 1, scale: 1 });
          gsap.set(textRefs.current, { opacity: 1 });
          return;
        }

        if (!isDesktop && mobileRef.current) {
          const blocks = mobileRef.current.querySelectorAll(".avx-process-m-block");
          if (reduced) {
            gsap.set(blocks, { opacity: 1, y: 0 });
            return;
          }
          const anims = gsap.utils.toArray<HTMLElement>(blocks).map((block) =>
            gsap.fromTo(
              block,
              { opacity: 0, y: 50 },
              { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: block, start: "top 80%" } },
            ),
          );
          return () => anims.forEach((a) => a.scrollTrigger?.kill());
        }
      },
    );

    return () => mm.revert();
  }, [steps]);

  return (
    <section className="avx-process-section section" id="process">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow mono">
            <span className="line" />
            <span>{eyebrow}</span>
          </div>
          <h2>{title}</h2>
        </div>
      </div>

      {/* Desktop: pinned scroll-scrubbed stage */}
      <div className="avx-process-pin avx-process-desktop-only" ref={pinRef}>
        <div className="avx-process-stage wrap">
          <div className="avx-process-visual-frame">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`avx-process-visual avx-process-visual-${i % 6}`}
                ref={(el) => {
                  if (el) visualRefs.current[i] = el;
                }}
              >
                <span className="avx-process-visual-num">{String(i + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </div>
          <div className="avx-process-text-stack">
            {steps.map((step, i) => (
              <div
                key={i}
                className="avx-process-step-text"
                ref={(el) => {
                  if (el) textRefs.current[i] = el;
                }}
              >
                <div className="avx-process-num-label mono">
                  {String(i + 1).padStart(2, "0")} / {bt(step.title, locale).toUpperCase()}
                </div>
                <p>{bt(step.body, locale)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile/tablet: vertical stack, no pin */}
      <div className="wrap avx-process-mobile-only" ref={mobileRef}>
        {steps.map((step, i) => (
          <div className="avx-process-m-block" key={i}>
            <div className={`avx-process-visual avx-process-visual-${i % 6}`}>
              <span className="avx-process-visual-num">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="avx-process-num-label mono">{bt(step.title, locale).toUpperCase()}</div>
            <p>{bt(step.body, locale)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
