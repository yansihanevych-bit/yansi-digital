// Shared prefers-reduced-motion helper for every /videoproduction motion
// component. Kept tiny and framework-free on purpose (see this page's own
// component-architecture note: no universal "AnimationEngine" abstraction)
// — this is a one-line utility, not an animation system.
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
