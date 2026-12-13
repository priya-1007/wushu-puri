import { useEffect, useId, useRef } from 'react';

const GOLDEN_PARTICLES = [
  { id: 'gp-1', left: '14%', bottom: '18%', size: 3, duration: '9s', delay: '0s' },
  { id: 'gp-2', left: '28%', bottom: '12%', size: 4, duration: '11s', delay: '1.6s' },
  { id: 'gp-3', left: '42%', bottom: '24%', size: 2.5, duration: '8.5s', delay: '3.1s' },
  { id: 'gp-4', left: '56%', bottom: '14%', size: 3.5, duration: '10.5s', delay: '0.8s' },
  { id: 'gp-5', left: '68%', bottom: '28%', size: 3, duration: '9.5s', delay: '2.2s' },
  { id: 'gp-6', left: '78%', bottom: '16%', size: 4, duration: '12s', delay: '4.0s' },
  { id: 'gp-7', left: '86%', bottom: '32%', size: 2.5, duration: '8s', delay: '1.2s' },
  { id: 'gp-8', left: '22%', bottom: '36%', size: 3, duration: '10s', delay: '3.7s' },
  { id: 'gp-9', left: '63%', bottom: '42%', size: 2.5, duration: '9.2s', delay: '2.8s' },
  { id: 'gp-10', left: '91%', bottom: '22%', size: 3.5, duration: '11.4s', delay: '0.4s' },
];

/**
 * Reusable cinematic atmosphere overlay for all page hero sections:
 * animated gradient mesh, aurora light, Wushu-inspired golden SVG energy trails,
 * floating sparks, multi-layer parallax, and desktop-only cursor spotlight.
 */
export default function HeroAtmosphere({ sectionRef }) {
  const spotlightRef = useRef(null);
  const rawId = useId();
  const safeId = rawId.replace(/:/g, '');
  const trailAId = `wushu-gold-trail-${safeId}`;
  const trailBId = `wushu-teal-trail-${safeId}`;

  useEffect(() => {
    const sectionEl = sectionRef?.current;
    if (!sectionEl || typeof window === 'undefined') return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches;
    if (reducedMotion || !finePointer) return undefined;

    let rafId = null;
    let targetPx = 0;
    let targetPy = 0;
    let currentPx = 0;
    let currentPy = 0;
    let targetX = 50;
    let targetY = 50;

    const animate = () => {
      currentPx += (targetPx - currentPx) * 0.1;
      currentPy += (targetPy - currentPy) * 0.1;

      sectionEl.style.setProperty('--hero-px', currentPx.toFixed(4));
      sectionEl.style.setProperty('--hero-py', currentPy.toFixed(4));

      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty('--spot-x', `${targetX.toFixed(2)}%`);
        spotlightRef.current.style.setProperty('--spot-y', `${targetY.toFixed(2)}%`);
      }

      if (Math.abs(targetPx - currentPx) > 0.001 || Math.abs(targetPy - currentPy) > 0.001) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      const rect = sectionEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;

      targetX = Math.max(0, Math.min(100, relX * 100));
      targetY = Math.max(0, Math.min(100, relY * 100));
      targetPx = (relX - 0.5) * 2;
      targetPy = (relY - 0.5) * 2;

      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = '1';
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerLeave = () => {
      targetPx = 0;
      targetPy = 0;
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = '0';
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    sectionEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    sectionEl.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      sectionEl.removeEventListener('pointermove', handlePointerMove);
      sectionEl.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [sectionRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden select-none"
    >
      {/* Cinematic slow-moving mesh & aurora atmospheric lighting */}
      <div className="hero-mesh-overlay hero-parallax-slow" />
      <div className="hero-aurora-ribbon hero-parallax-mid" />

      {/* Interactive desktop cursor spotlight combining teal and temple-gold */}
      <div ref={spotlightRef} className="hero-cursor-spotlight" />

      {/* Occasional sweeping Wushu kinetic light streaks */}
      <span className="hero-light-streak hero-light-streak-1" />
      <span className="hero-light-streak hero-light-streak-2" />

      {/* Curved golden energy trails */}
      <svg
        viewBox="0 0 1440 560"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full hero-parallax-fast opacity-75"
      >
        <defs>
          <linearGradient id={trailAId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E5A94C" stopOpacity="0" />
            <stop offset="45%" stopColor="#E5A94C" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#FFEEDC" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#E5A94C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={trailBId} x1="10%" y1="0%" x2="95%" y2="90%">
            <stop offset="0%" stopColor="#15525E" stopOpacity="0" />
            <stop offset="45%" stopColor="#26A2B5" stopOpacity="0.35" />
            <stop offset="75%" stopColor="#E5A94C" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#E5A94C" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M -60 470 C 260 390, 560 480, 920 260 C 1140 125, 1300 130, 1500 60"
          stroke={`url(#${trailAId})`}
          strokeWidth="1.75"
          strokeLinecap="round"
          className="hero-arc-flow"
        />
        <path
          d="M 120 540 C 440 430, 740 490, 1080 310 C 1260 215, 1380 230, 1510 175"
          stroke={`url(#${trailBId})`}
          strokeWidth="1.25"
          strokeLinecap="round"
          className="hero-arc-flow-slow"
        />
      </svg>

      {/* Subtle floating golden energy particles & micro sparks */}
      <div className="absolute inset-0 hero-parallax-fast">
        {GOLDEN_PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className="hero-gold-particle"
            style={{
              left: particle.left,
              bottom: particle.bottom,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}
