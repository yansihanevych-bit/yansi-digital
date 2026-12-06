"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { BiString } from "@/content/detail-types";
import { bt } from "@/content/detail-types";
import { EmberField } from "@/components/EmberField";
import { prefersReducedMotion } from "./gsapReduced";

const arrowIconDark = (
  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#140900" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

/**
 * The /videoproduction hero — full-viewport, phased entrance, subtle
 * desktop-only mouse parallax on the background layer, a scroll-exit
 * parallax, and a magnetic primary CTA. No showreel/video modal: there is
 * no real video asset for this page yet (confirmed before building this —
 * see the page's top-level comment), and the brief is explicit not to
 * invent one, so the secondary action stays what it already was — a jump
 * to Featured Work — rather than a fabricated "watch" experience.
 */
export function VideoProductionHero({
  locale,
  homeLabel,
  eyebrow,
  heroHl1,
  heroHl2,
  lead,
  ctaPrimary,
  ctaSecondary,
}: {
  locale: Locale;
  // Breadcrumb's "Home" label — kept as a prop (rather than importing the
  // site dictionary here) so this component stays purely presentational,
  // like the rest of this directory.
  homeLabel: string;
  eyebrow: string;
  heroHl1: string;
  heroHl2: string;
  lead: BiString;
  ctaPrimary: BiString;
  ctaSecondary: BiString;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const crumb = root.querySelector(".avx-hero-breadcrumb");
      const label = root.querySelector(".avx-hero-eyebrow");
      const lines = root.querySelectorAll(".avx-hero-line");
      const sub = root.querySelector(".avx-hero-lead");
      const cta = root.querySelector(".avx-hero-cta");

      if (reduced) {
        // Reduced motion: a single simple fade-in, no stagger/clip-path/
        // parallax/pin — per this page's accessibility rules.
        gsap.fromTo([crumb, label, ...lines, sub, cta], { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.08 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(crumb, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 })
        .fromTo(label, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
        .fromTo(
          lines,
          { opacity: 0, y: 80, clipPath: "inset(0 0 100% 0)" },
          { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "power4.out", stagger: 0.08 },
          "-=0.25",
        )
        .fromTo(sub, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
        .fromTo(cta, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.45");

      // Scroll-exit: content drifts up + fades as the hero scrolls past;
      // background very slowly scales up. Both scrubbed to the scroll
      // position rather than time-based, so they can't run ahead of or
      // fight with the entrance timeline above.
      gsap.to(contentRef.current, {
        yPercent: -15,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(bgRef.current, {
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });

      // Desktop-only mouse parallax on the background layer. matchMedia
      // keeps this out of the DOM entirely on touch/small viewports rather
      // than just disabling a listener, per the "mobile: disable mouse
      // interaction completely" rule.
      const mm = gsap.matchMedia();
      const heroEl = root;
      mm.add("(hover: hover) and (pointer: fine) and (min-width: 900px)", () => {
        const xTo = gsap.quickTo(bgRef.current, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(bgRef.current, "y", { duration: 0.6, ease: "power3.out" });
        function onMove(e: MouseEvent) {
          const rect = heroEl.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          xTo(relX * 24);
          yTo(relY * 16);
        }
        heroEl.addEventListener("mousemove", onMove);
        return () => heroEl.removeEventListener("mousemove", onMove);
      });

      // Magnetic primary CTA — desktop only, capped movement.
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const el = ctaRef.current;
        if (!el) return;
        const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
        function onMove(e: MouseEvent) {
          const rect = el!.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          xTo(relX * 14);
          yTo(relY * 14);
        }
        function onLeave() {
          xTo(0);
          yTo(0);
        }
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        return () => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        };
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="avx-hero" ref={rootRef}>
      <div className="avx-hero-bg" ref={bgRef}>
        <div className="avx-hero-glow" aria-hidden="true" />
        <EmberField count={30} className="avx-hero-embers" />
      </div>
      <div className="avx-hero-content wrap" ref={contentRef}>
        <div className="breadcrumb avx-hero-breadcrumb">
          <Link href="/">{homeLabel}</Link>
          {" / "}
          <span>AI Video</span>
        </div>
        <div className="avx-hero-eyebrow eyebrow mono">
          <span className="line" />
          <span>{eyebrow}</span>
        </div>
        <h1 className="avx-hero-title">
          <span className="avx-hero-line avx-hl-1">{heroHl1}</span>
          <span className="avx-hero-line avx-hl-2">{heroHl2}</span>
        </h1>
        <p className="avx-hero-lead">{bt(lead, locale)}</p>
        <div className="avx-hero-cta">
          <span className="avx-magnetic" ref={ctaRef}>
            <Link href="/contact" className="btn-cta btn-solid">
              <span>{bt(ctaPrimary, locale)}</span>
              {arrowIconDark}
            </Link>
          </span>
          <a href="#featured-work" className="btn-cta">
            <span>{bt(ctaSecondary, locale)}</span>
          </a>
        </div>
      </div>
      <div className="avx-hero-scroll-cue" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
