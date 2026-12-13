import { useEffect, useId } from 'react';

/**
 * Accessible modal dialog shell with scroll lock, Escape-key dismiss, and backdrop click close.
 */
export default function ModalShell({
  isOpen,
  onClose,
  title,
  eyebrow,
  icon,
  closeLabel = 'Close dialog',
  maxWidthClass = 'max-w-2xl',
  headerBadge,
  children,
}) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-dark-teal/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        className={`modal-panel-enter relative w-full ${maxWidthClass} max-h-[90vh] flex flex-col bg-surface dark:bg-surface-dark rounded-2xl shadow-xl border-2 border-temple-gold overflow-hidden`}
      >
        <div className="bg-deep-dark-teal dark:bg-surface-dark-elevated px-gutter-lg sm:px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-md border-b border-temple-gold/40 shrink-0">
          <div className="flex items-start sm:items-center gap-gutter-sm min-w-0">
            {icon ? (
              <span
                className="material-symbols-outlined text-title-lg text-temple-gold shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
              >
                {icon}
              </span>
            ) : null}
            <div className="min-w-0">
              {eyebrow ? (
                <span className="font-mono text-mono-sm text-temple-gold uppercase tracking-wider block truncate">
                  {eyebrow}
                </span>
              ) : null}
              <h3
                id={titleId}
                className="font-headline text-title-lg text-on-deep-dark-teal truncate"
              >
                {title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            {headerBadge}
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="w-9 h-9 rounded-full bg-surface-dark-elevated text-on-deep-dark-teal hover:bg-temple-gold hover:text-on-temple-gold flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}
