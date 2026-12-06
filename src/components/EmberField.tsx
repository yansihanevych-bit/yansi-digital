// Ambient rising-ember particles for the site's "fire" motif. Originally
// built for the hero only; now reused in other sections too (e.g. the
// homepage CTA), so the wrapper uses a class (`.embers`) rather than the
// original `id="embers"` — an id must be unique per page, and a second
// hero-style section needed its own ember field alongside the hero's.
//
// Values are deterministic (a seeded pseudo-random function) rather than
// Math.random() in a useEffect: this renders identically on the server and
// during client hydration, so there's no post-mount pop-in and no
// server/client markup mismatch — and it sidesteps the
// react-hooks/set-state-in-effect rule entirely by never needing
// state or an effect for what is purely decorative, static-per-load markup.
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

interface Ember {
  left: number;
  duration: number;
  delay: number;
  drift: number;
}

function buildEmbers(count: number): Ember[] {
  return Array.from({ length: count }, (_, i) => ({
    left: pseudoRandom(i * 1.7 + 1) * 100,
    duration: 6 + pseudoRandom(i * 3.1 + 2) * 6,
    delay: pseudoRandom(i * 5.3 + 3) * 10,
    drift: pseudoRandom(i * 7.9 + 4) * 60 - 30,
  }));
}

export function EmberField({ count = 26, className }: { count?: number; className?: string }) {
  const embers = buildEmbers(count);

  return (
    <div className={className ? `embers ${className}` : "embers"} aria-hidden="true">
      {embers.map((e, i) => (
        <div
          key={i}
          className="ember"
          style={
            {
              left: `${e.left}%`,
              animationDuration: `${e.duration}s`,
              animationDelay: `${e.delay}s`,
              "--drift": `${e.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
