"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/i18n/routing";
import type { CapabilityTile } from "@/content/ai-video";
import { bt } from "@/content/detail-types";
import { prefersReducedMotion } from "./gsapReduced";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * The capabilities list — replaces the old static 8-tile grid with a large
 * interactive numbered list. Desktop: hovering a row expands it in place to
 * reveal its description (no floating cursor-following media preview,
 * since there's no real per-capability video/image asset to show — see
 * this page's top comment on not fabricating media). Mobile: tap-to-expand
 * accordion, one row open at a time. Capability names/copy are unchanged
 * from the existing content — nothing here is invented.
 */
export function VideoCapabilities({ locale, title, eyebrow, tiles }: { locale: Locale; title: string; eyebrow: string; tiles: CapabilityTile[] }) {
  const [activeDesktop, setActiveDesktop] = useState<number | null>(null);
  const [activeMobile, setActiveMobile] = useState<number | null>(null);
  const panelRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = prefersReducedMotion();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll(".avx-cap-row"),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.06, scrollTrigger: { trigger: root, start: "top 80%" } },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  function animatePanel(index: number, open: boolean) {
    const el = panelRefs.current.get(index);
    if (!el) return;
    if (reducedRef.current) {
      gsap.set(el, { height: open ? "auto" : 0, opacity: open ? 1 : 0 });
      return;
    }
    gsap.to(el, { height: open ? "auto" : 0, opacity: open ? 1 : 0, duration: 0.45, ease: "power3.out" });
  }

  return (
    <section className="avx-capabilities section" id="capabilities" ref={rootRef}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow mono">
            <span className="line" />
            <span>{eyebrow}</span>
          </div>
          <h2>{title}</h2>
        </div>

        {/* Desktop: hover-expand list */}
        <ul className="avx-cap-list avx-cap-desktop" role="list">
          {tiles.map((tile, i) => (
            <li
              key={tile.title}
              className={`avx-cap-row${activeDesktop === i ? " is-active" : ""}`}
              onMouseEnter={() => setActiveDesktop(i)}
              onMouseLeave={() => setActiveDesktop((cur) => (cur === i ? null : cur))}
            >
              <span className="avx-cap-idx">{String(i + 1).padStart(2, "0")}</span>
              <span className="avx-cap-title">{tile.title}</span>
              <span className="avx-cap-accent-line" aria-hidden="true" />
              <span className="avx-cap-body">{bt(tile.body, locale)}</span>
            </li>
          ))}
        </ul>

        {/* Mobile/tablet: tap accordion */}
        <ul className="avx-cap-list avx-cap-mobile" role="list">
          {tiles.map((tile, i) => {
            const open = activeMobile === i;
            return (
              <li key={tile.title} className={`avx-cap-row${open ? " is-active" : ""}`}>
                <button
                  type="button"
                  className="avx-cap-toggle"
                  aria-expanded={open}
                  onClick={() => {
                    const next = open ? null : i;
                    if (activeMobile !== null && activeMobile !== i) animatePanel(activeMobile, false);
                    setActiveMobile(next);
                    animatePanel(i, next !== null);
                  }}
                >
                  <span className="avx-cap-idx">{String(i + 1).padStart(2, "0")}</span>
                  <span className="avx-cap-title">{tile.title}</span>
                  <span className="avx-cap-chevron" aria-hidden="true" />
                </button>
                <div
                  className="avx-cap-panel"
                  ref={(el) => {
                    if (el) panelRefs.current.set(i, el);
                    else panelRefs.current.delete(i);
                  }}
                  style={{ height: 0, opacity: 0, overflow: "hidden" }}
                >
                  <p className="avx-cap-body">{bt(tile.body, locale)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
