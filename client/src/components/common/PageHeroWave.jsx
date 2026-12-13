/**
 * Signature Temple-Gold edged curved wave bridging dark hero banners into light/dark sections.
 */
export default function PageHeroWave({
  fillClass = 'fill-sand-ivory dark:fill-surface-dark',
}) {
  return (
    <div className="relative z-10 w-full overflow-hidden leading-none">
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-16 md:h-24 block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 10C360 132 1040 -32 1440 38V120H0V10Z" className="fill-temple-gold" />
        <path
          d="M0 16C360 138 1040 -26 1440 44V120H0V16Z"
          className={`${fillClass} transition-colors duration-state-change`}
        />
      </svg>
    </div>
  );
}
