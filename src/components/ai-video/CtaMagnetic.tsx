"use client";

import { useEffect } from "react";
import gsap from "gsap";

/**
 * Adds the same magnetic hover pulled to the hero's primary CTA to the
 * page's Final CTA buttons, without touching `HomeCtaSection.tsx` itself
 * (it's shared with the homepage). Renders nothing — it just reaches into
 * `#ai-video-cta` after mount and wires up quickTo-driven magnetism on
 * `.btn-cta`/`.btn-ghost`, desktop-only (hover + fine pointer), and cleans
 * up on unmount via a plain gsap.context (no ScrollTrigger involved here,
 * so no scroll-position bugs to worry about on navigation away/back).
 */
export function CtaMagnetic({ targetId }: { targetId: string }) {
  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const buttons = root.querySelectorAll<HTMLElement>(".btn-cta, .btn-ghost");
        const cleanups: Array<() => void> = [];
        buttons.forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
          function onMove(e: MouseEvent) {
            const rect = el.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;
            xTo(relX * 12);
            yTo(relY * 12);
          }
          function onLeave() {
            xTo(0);
            yTo(0);
          }
          el.addEventListener("mousemove", onMove);
          el.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", onLeave);
          });
        });
        return () => cleanups.forEach((fn) => fn());
      });
    }, root);

    return () => ctx.revert();
  }, [targetId]);

  return null;
}
