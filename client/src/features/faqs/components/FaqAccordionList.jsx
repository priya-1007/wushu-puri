import { useState } from 'react';
import EmptyState from '../../../components/common/EmptyState';

/**
 * Expandable/collapsible numbered FAQ accordion list with accessible controls.
 */
export default function FaqAccordionList({ items = [], onResetFilters }) {
  const [openIds, setOpenIds] = useState(() => (items[0] ? { [items[0].id]: true } : {}));

  const toggleItem = (id) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (!items.length) {
    return (
      <EmptyState
        icon="help_outline"
        title="No matching questions found"
        message="Try another search term, switch category, or ask your question in the form below."
        actionLabel="Reset Filters"
        onAction={onResetFilters}
      />
    );
  }

  return (
    <div className="flex flex-col gap-gutter-md">
      {items.map((item, idx) => {
        const isOpen = Boolean(openIds[item.id]);
        const numberLabel = String(idx + 1).padStart(2, '0');
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            data-reveal-item
            className="motion-card bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-lg border border-outline dark:border-outline-dark hover:border-temple-gold"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center justify-between gap-gutter-md text-left focus:outline-none focus:ring-2 focus:ring-temple-gold rounded-lg"
            >
              <div className="flex items-center gap-gutter-md">
                <span
                  className={`font-mono text-mono-sm px-2.5 py-1 rounded shrink-0 transition-colors ${
                    isOpen
                      ? 'text-temple-gold bg-deep-dark-teal'
                      : 'text-ocean-teal dark:text-temple-gold bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark'
                  }`}
                >
                  {numberLabel}
                </span>
                <div>
                  <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase block">
                    {item.faqCategory}
                  </span>
                  <span className="font-headline text-title-md text-on-surface dark:text-on-dark">
                    {item.question}
                  </span>
                </div>
              </div>

              <span
                className={`material-symbols-outlined rounded-full p-1 shrink-0 transition-colors ${
                  isOpen
                    ? 'text-temple-gold bg-deep-dark-teal'
                    : 'text-on-surface dark:text-on-dark bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark'
                }`}
                aria-hidden="true"
              >
                {isOpen ? 'remove' : 'add'}
              </span>
            </button>

            {isOpen && (
              <div
                id={panelId}
                className="mt-gutter-md pl-12 font-body text-body-md text-on-surface-variant dark:text-on-dark-muted leading-relaxed"
              >
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
