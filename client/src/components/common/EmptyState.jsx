import Button from './Button';

/**
 * Shared empty-state card displayed when search or filter queries return no records.
 */
export default function EmptyState({
  icon = 'search_off',
  title = 'No matching items found',
  message = 'Try clearing your search query or adjusting the active filters.',
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={`rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-gutter-xl text-center flex flex-col items-center gap-gutter-sm ${className}`.trim()}
    >
      <span
        className="material-symbols-outlined text-display-lg-mobile text-temple-gold"
        aria-hidden="true"
      >
        {icon}
      </span>
      <h3 className="font-headline text-title-lg text-on-surface dark:text-on-dark">
        {title}
      </h3>
      <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted max-w-md">
        {message}
      </p>
      {actionLabel && onAction ? (
        <div className="pt-gutter-xs">
          <Button onClick={onAction} variant="primary">
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
