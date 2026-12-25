/**
 * Recoverable error state displayed on public pages when live CMS content cannot be fetched.
 */
export default function PublicLoadError({ onRetry }) {
  return (
    <section
      role="alert"
      className="min-h-[55vh] flex flex-col items-center justify-center text-center gap-gutter-md px-page-margin py-section bg-surface dark:bg-surface-dark text-on-surface dark:text-on-dark"
    >
      <div className="max-w-md w-full rounded-card border border-outline/40 dark:border-outline-dark bg-surface-container-low dark:bg-surface-dark-elevated p-card-pad shadow-card-rest space-y-4">
        <p className="font-mono text-mono-sm uppercase tracking-wider text-heritage-red">
          Content Unavailable
        </p>
        <h2 className="font-headline text-headline-sm text-on-surface dark:text-on-dark">
          Couldn&apos;t load the latest content
        </h2>
        <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted">
          Please check your connection or server status and try loading this page again.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center rounded-btn bg-ocean-teal hover:bg-ocean-teal/90 text-on-primary font-label text-label-lg px-5 py-2.5 transition-colors"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
