/**
 * Optional top announcement bar controlled by Section J Header Message fields.
 */
export default function HeaderAnnouncementBar({ label, message, show }) {
  if (!show || !message) return null;

  return (
    <div className="bg-ocean-teal dark:bg-surface-dark text-on-ocean-teal border-b border-temple-gold/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin py-2 flex items-center justify-center gap-gutter-sm text-center">
        {label ? (
          <span className="shrink-0 px-2 py-0.5 rounded bg-temple-gold text-on-temple-gold font-mono text-mono-sm uppercase">
            {label}
          </span>
        ) : null}
        <p className="font-body text-body-sm text-on-ocean-teal truncate">{message}</p>
      </div>
    </div>
  );
}
