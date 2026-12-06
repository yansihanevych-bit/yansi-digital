// Page-level film grain overlay — CSS/SVG only, no canvas, no JS
// animation loop (brief §30/§34: "no expensive canvas rendering"). The
// noise texture is a static inline SVG turbulence filter used as a
// background-image data URI, so there's nothing to animate every frame —
// it costs one paint, not one per tick. Scoped to /videoproduction only
// via the parent `.avx-page` wrapper's own stacking context; nothing
// here touches any other page.
export function FilmGrain() {
  return <div className="avx-grain" aria-hidden="true" />;
}
