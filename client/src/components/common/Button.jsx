import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'group inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-temple-gold text-on-temple-gold font-label text-label-lg hover:opacity-95 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold transition-all duration-state-change',
  primaryLg:
    'group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded bg-temple-gold text-on-temple-gold font-label text-label-lg hover:opacity-95 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold transition-all duration-state-change',
  secondaryDark:
    'group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded bg-surface-dark-elevated/90 border border-outline-dark text-on-deep-dark-teal font-label text-label-lg hover:border-temple-gold hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold transition-all duration-state-change',
  outlineTeal:
    'group inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded border border-deep-dark-teal/30 dark:border-temple-gold/50 text-deep-dark-teal dark:text-temple-gold font-label text-label-lg hover:bg-deep-dark-teal hover:text-on-deep-dark-teal dark:hover:bg-temple-gold dark:hover:text-on-temple-gold hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold transition-all duration-state-change',
  link:
    'group inline-flex items-center gap-gutter-sm font-label text-label-lg text-temple-gold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold rounded',
};

/**
 * Reusable button/link styled with Puri Wushu Association design tokens.
 */
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  icon,
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = `${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <span
          className="material-symbols-outlined text-body-lg transition-transform duration-200 group-hover:scale-110"
          aria-hidden="true"
        >
          {icon}
        </span>
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
