/**
 * Reusable section heading with optional subtitle.
 */
export default function SectionHeading({
  title,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center max-w-2xl mx-auto' : '';
  const titleColor = dark
    ? 'text-on-deep-dark-teal'
    : 'text-on-surface dark:text-on-dark';
  const subtitleColor = dark
    ? 'text-on-dark-muted'
    : 'text-on-surface-variant dark:text-on-dark-muted';

  return (
    <div className={`flex flex-col gap-gutter-xs ${alignClass} ${className}`.trim()}>
      <h2 className={`font-headline text-headline-lg text-balance ${titleColor}`}>
        {title}
      </h2>
      {subtitle ? (
        <p className={`font-body text-body-md text-pretty ${subtitleColor}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
