/**
 * Shared route-transition fallback rendered while a lazy-loaded page chunk downloads.
 */
export default function PageLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[50vh] flex flex-col items-center justify-center gap-gutter-sm px-page-margin py-section bg-surface dark:bg-surface-dark text-on-surface dark:text-on-dark"
    >
      <span
        className="w-9 h-9 rounded-full border-2 border-temple-gold border-t-transparent animate-spin"
        aria-hidden="true"
      />
      <span className="font-mono text-mono-sm uppercase tracking-wider text-ocean-teal dark:text-temple-gold">
        Loading page...
      </span>
    </div>
  );
}
