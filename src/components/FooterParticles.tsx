// Ambient particles behind the footer, ported from the original site's
// inline DOM-generation script. Values are deterministic (seeded
// pseudo-random, same approach as EmberField) instead of Math.random() in
// a useEffect, so there's no client-only render pass, no post-mount
// pop-in, and no server/client hydration mismatch.
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

interface Particle {
  left: number;
  bottom: number;
  duration: number;
  delay: number;
}

function buildParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    left: pseudoRandom(i * 2.3 + 11) * 100,
    bottom: pseudoRandom(i * 4.1 + 12) * 40,
    duration: 8 + pseudoRandom(i * 6.7 + 13) * 8,
    delay: pseudoRandom(i * 8.9 + 14) * 8,
  }));
}

export function FooterParticles({ count = 16 }: { count?: number }) {
  const particles = buildParticles(count);

  return (
    <div id="footer-particles" aria-hidden="true">
      {particles.map((p, i) => (
        <div
          key={i}
          className="footer-particle"
          style={{
            left: `${p.left}%`,
            bottom: `${p.bottom}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
