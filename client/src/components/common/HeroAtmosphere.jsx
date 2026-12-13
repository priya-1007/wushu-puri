import { useEffect, useId, useRef } from 'react';

const BACK_PARTICLES = [
  { id: 'bp-1', left: '10%', bottom: '16%', size: 2, duration: '15s', delay: '0.5s', alt: false },
  { id: 'bp-2', left: '34%', bottom: '28%', size: 2.5, duration: '17s', delay: '3.2s', alt: true },
  { id: 'bp-3', left: '52%', bottom: '18%', size: 2, duration: '14s', delay: '1.8s', alt: false },
  { id: 'bp-4', left: '72%', bottom: '34%', size: 2.5, duration: '16s', delay: '4.4s', alt: true },
  { id: 'bp-5', left: '84%', bottom: '20%', size: 2, duration: '13.5s', delay: '2.1s', alt: false },
  { id: 'bp-6', left: '24%', bottom: '42%', size: 2, duration: '18s', delay: '5.5s', alt: true },
];

const MID_PARTICLES = [
  { id: 'mp-1', left: '16%', bottom: '18%', size: 3.5, duration: '9.2s', delay: '0s', alt: false },
  { id: 'mp-2', left: '30%', bottom: '12%', size: 4, duration: '11.4s', delay: '1.6s', alt: true },
  { id: 'mp-3', left: '44%', bottom: '24%', size: 3, duration: '8.8s', delay: '3.1s', alt: false },
  {
    id: 'mp-4',
    left: '58%',
    bottom: '14%',
    size: 3.5,
    duration: '10.6s',
    delay: '0.8s',
    alt: true,
  },
  { id: 'mp-5', left: '67%', bottom: '28%', size: 4, duration: '9.8s', delay: '2.2s', alt: false },
  {
    id: 'mp-6',
    left: '76%',
    bottom: '16%',
    size: 4.5,
    duration: '12.2s',
    delay: '4.0s',
    alt: true,
  },
  { id: 'mp-7', left: '88%', bottom: '32%', size: 3, duration: '8.4s', delay: '1.2s', alt: false },
  { id: 'mp-8', left: '21%', bottom: '36%', size: 3, duration: '10.4s', delay: '3.7s', alt: true },
  { id: 'mp-9', left: '62%', bottom: '44%', size: 3, duration: '9.4s', delay: '2.8s', alt: false },
  {
    id: 'mp-10',
    left: '92%',
    bottom: '22%',
    size: 3.5,
    duration: '11.8s',
    delay: '0.4s',
    alt: true,
  },
];

/**
 * Reusable cinematic atmosphere overlay for all page hero sections:
 * multi-layer animated mesh/aurora gradients, Wushu-inspired SVG golden energy trails,
 * depth-layered floating sparks, smooth desktop cursor spotlight, and athlete rim lighting.
 */
export default function HeroAtmosphere({ sectionRef, variant = 'ambient' }) {
  const spotlightRef = useRef(null);
  const rawId = useId();
  const safeId = rawId.replace(/:/g, '');
  const backTrailId = `wushu-back-trail-${safeId}`;
  const midGoldTrailId = `wushu-mid-gold-${safeId}`;
  const midTealGoldTrailId = `wushu-mid-teal-gold-${safeId}`;
  const isSplit = variant === 'split';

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
    let currentX = 50;
    let currentY = 50;

    const animate = () => {
      currentPx += (targetPx - currentPx) * 0.09;
      currentPy += (targetPy - currentPy) * 0.09;
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      sectionEl.style.setProperty('--hero-px', currentPx.toFixed(4));
      sectionEl.style.setProperty('--hero-py', currentPy.toFixed(4));

      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty('--spot-x', `${currentX.toFixed(2)}%`);
        spotlightRef.current.style.setProperty('--spot-y', `${currentY.toFixed(2)}%`);
      }

      const settled =
        Math.abs(targetPx - currentPx) <= 0.001 &&
        Math.abs(targetPy - currentPy) <= 0.001 &&
        Math.abs(targetX - currentX) <= 0.02 &&
        Math.abs(targetY - currentY) <= 0.02;

      if (!settled) {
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
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden select-none hero-atmo-enter"
    >
      {/* Layer 1: Slow-moving teal & gold gradient mesh + diagonal aurora */}
      <div className="hero-mesh-overlay hero-parallax-slow" />
      <div className="hero-aurora-ribbon hero-parallax-mid" />

      {/* Layer 2: Ambient teal & golden subject rim light pulses */}
      <div className="hero-light-pulse-teal hero-parallax-slow" />
      <div
        className={`hero-light-pulse-gold hero-parallax-mid ${
          isSplit ? 'hero-rim-split' : 'hero-rim-ambient'
        }`}
      />

      {/* Layer 3: Desktop cursor spotlight blending temple-gold & ocean-teal */}
      <div ref={spotlightRef} className="hero-cursor-spotlight" />

      {/* Layer 4: Far-plane SVG curved energy arcs + background particles */}
      <svg
        viewBox="0 0 1440 560"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full hero-parallax-slow opacity-55"
      >
        <defs>
          <linearGradient id={backTrailId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#15525E" stopOpacity="0" />
            <stop offset="40%" stopColor="#26A2B5" stopOpacity="0.32" />
            <stop offset="72%" stopColor="#E5A94C" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E5A94C" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M -80 140 C 280 260, 620 90, 980 240 C 1220 340, 1360 220, 1520 120"
          stroke={`url(#${backTrailId})`}
          strokeWidth="1.2"
          strokeLinecap="round"
          className="hero-arc-flow-back"
        />
        <path
          d="M -40 520 C 310 350, 660 510, 1020 380 C 1220 305, 1360 350, 1510 270"
          stroke={`url(#${backTrailId})`}
          strokeWidth="0.95"
          strokeLinecap="round"
          className="hero-arc-flow-alt"
        />
      </svg>

      <div className="absolute inset-0 hero-parallax-slow">
        {BACK_PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className={`hero-gold-particle hero-gold-particle-back ${
              particle.alt ? 'hero-particle-left' : ''
            }`}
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

      {/* Layer 5: Occasional kinetic diagonal golden light streaks */}
      <span className="hero-light-streak hero-light-streak-1" />
      <span className="hero-light-streak hero-light-streak-2" />
      <span className="hero-light-streak hero-light-streak-3" />

      {/* Layer 6: Midground Wushu-inspired flowing golden ribbons around athletes */}
      <svg
        viewBox="0 0 1440 560"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full hero-parallax-fast opacity-85"
      >
        <defs>
          <linearGradient id={midGoldTrailId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E5A94C" stopOpacity="0" />
            <stop offset="42%" stopColor="#E5A94C" stopOpacity="0.68" />
            <stop offset="68%" stopColor="#FFEEDC" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#E5A94C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={midTealGoldTrailId} x1="10%" y1="0%" x2="95%" y2="90%">
            <stop offset="0%" stopColor="#15525E" stopOpacity="0" />
            <stop offset="42%" stopColor="#26A2B5" stopOpacity="0.38" />
            <stop offset="76%" stopColor="#E5A94C" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#E5A94C" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d={
            isSplit
              ? 'M 220 510 C 520 430, 740 310, 960 190 C 1150 85, 1320 155, 1480 65'
              : 'M -60 470 C 260 390, 560 480, 920 260 C 1140 125, 1300 130, 1500 60'
          }
          stroke={`url(#${midGoldTrailId})`}
          strokeWidth="2"
          strokeLinecap="round"
          className="hero-arc-flow"
        />
        <path
          d={
            isSplit
              ? 'M 420 550 C 690 430, 880 450, 1130 280 C 1290 170, 1410 215, 1520 160'
              : 'M 120 540 C 440 430, 740 490, 1080 310 C 1260 215, 1380 230, 1510 175'
          }
          stroke={`url(#${midTealGoldTrailId})`}
          strokeWidth="1.35"
          strokeLinecap="round"
          className="hero-arc-flow-slow"
        />
      </svg>

      {/* Layer 7: Midground glowing golden particles with faster parallax */}
      <div className="absolute inset-0 hero-parallax-fast">
        {MID_PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className={`hero-gold-particle ${particle.alt ? 'hero-particle-left' : ''}`}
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
