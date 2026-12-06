"use client";

import { useEffect, useRef, useState } from "react";

// Formats like the original hand-written case-study values: a plain
// integer, grouped in 3s with a space ("1910" -> "1 910"), plus an
// optional suffix ("155" + " UAH" -> "155 UAH"). No prefix/decimal support
// because none of the current case-study numbers need it.
function formatNumber(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/**
 * Animates a case-study stat counting up from 0 when it first scrolls
 * into view. Renders the final value immediately for
 * prefers-reduced-motion and stays a plain number in the DOM either way —
 * this is a visual embellishment on top of real content, not a
 * replacement for it (the final text is identical to the old static
 * markup once the animation finishes, or immediately if JS/motion is
 * off).
 */
export function CountUpValue({
  number,
  suffix = "",
  durationMs = 1200,
}: {
  number: number;
  suffix?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() => `${formatNumber(number)}${suffix}`);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || startedRef.current) continue;
          startedRef.current = true;
          const start = performance.now();

          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / durationMs);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            if (progress < 1) {
              setDisplay(`${formatNumber(number * eased)}${suffix}`);
              requestAnimationFrame(tick);
            } else {
              setDisplay(`${formatNumber(number)}${suffix}`);
            }
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [number, suffix, durationMs]);

  return <span ref={ref}>{display}</span>;
}
