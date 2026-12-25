import { hasAdminPermission } from '../../../services/adminAccessService';
import { ACTION_LABELS } from './permissionGrouping';

/**
 * Collapsible permission section rendering individual page permission cards inside a responsive grid.
 */
export default function PermissionGroupAccordion({
  group,
  isExpanded,
  onToggleExpand,
  selectedPermissions,
  currentUser,
  onToggleCode,
  onToggleGroupAll,
}) {
  const allCodes = group.cards.flatMap((card) =>
    card.actions.map((action) => `${card.word}.${action}`),
  );
  const grantableCodes = allCodes.filter((code) => hasAdminPermission(currentUser, code));
  const selectedCount = allCodes.filter((code) => selectedPermissions.has(code)).length;
  const allGrantableSelected =
    grantableCodes.length > 0 && grantableCodes.every((code) => selectedPermissions.has(code));

  return (
    <section className="rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-sand-ivory/70 dark:bg-surface-dark border-b border-outline/60 dark:border-outline-dark">
        <button
          type="button"
          onClick={() => onToggleExpand(group.key)}
          aria-expanded={isExpanded}
          className="flex items-center gap-2.5 text-left flex-1 min-w-0"
        >
          <span
            className="material-symbols-outlined text-lg text-ocean-teal dark:text-temple-gold transition-transform"
            aria-hidden="true"
          >
            {isExpanded ? 'expand_more' : 'chevron_right'}
          </span>
          <span className="font-headline text-base font-bold truncate">{group.title}</span>
          <span className="px-2 py-0.5 rounded-full bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark font-mono text-[11px] text-on-surface-variant dark:text-on-dark-muted">
            {group.cards.length} {group.cards.length === 1 ? 'module' : 'modules'} · {selectedCount}
            /{allCodes.length} enabled
          </span>
        </button>

        {grantableCodes.length > 0 && (
          <button
            type="button"
            onClick={() => onToggleGroupAll(grantableCodes, !allGrantableSelected)}
            className="px-2.5 py-1 rounded-md border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated text-xs font-label text-ocean-teal dark:text-temple-gold hover:bg-sand-ivory dark:hover:bg-surface-dark"
          >
            {allGrantableSelected ? 'Clear Group' : 'Select All Allowed'}
          </button>
        )}
      </div>

      {isExpanded && (
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {group.cards.map((card) => {
            const cardGrantableCodes = card.actions
              .map((action) => `${card.word}.${action}`)
              .filter((code) => hasAdminPermission(currentUser, code));
            const allCardSelected =
              cardGrantableCodes.length > 0 &&
              cardGrantableCodes.every((code) => selectedPermissions.has(code));

            return (
              <article
                key={card.word}
                className="rounded-xl border border-outline dark:border-outline-dark bg-sand-ivory/35 dark:bg-surface-dark p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-headline text-sm font-bold">{card.title}</h3>
                    <span className="px-1.5 py-0.5 rounded bg-surface dark:bg-surface-dark-elevated border border-outline/70 dark:border-outline-dark font-mono text-[10px] text-on-surface-variant dark:text-on-dark-muted shrink-0">
                      {card.word}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant dark:text-on-dark-muted mt-1">
                    {card.subtitle}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-outline/60 dark:border-outline-dark">
                  {cardGrantableCodes.length > 0 && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-on-surface-variant dark:text-on-dark-muted">
                        Module Permissions
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleGroupAll(cardGrantableCodes, !allCardSelected)}
                        className="px-2 py-0.5 rounded border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated text-[11px] font-label font-medium text-ocean-teal dark:text-temple-gold hover:bg-sand-ivory dark:hover:bg-surface-dark"
                      >
                        {allCardSelected ? 'Clear' : 'Select All'}
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    {card.actions.map((action) => {
                      const code = `${card.word}.${action}`;
                      const allowed = hasAdminPermission(currentUser, code);
                      const checked = selectedPermissions.has(code);
                      return (
                        <label
                          key={code}
                          title={
                            allowed
                              ? code
                              : 'You cannot grant a permission you do not hold personally.'
                          }
                          className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-label transition-colors ${
                            checked
                              ? 'border-ocean-teal/60 dark:border-temple-gold/60 bg-ocean-teal/10 dark:bg-temple-gold/10'
                              : 'border-outline/70 dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated'
                          } ${allowed ? 'cursor-pointer' : 'opacity-45 cursor-not-allowed'}`}
                        >
                          <input
                            type="checkbox"
                            aria-label={code}
                            checked={checked}
                            disabled={!allowed}
                            onChange={() => onToggleCode(code)}
                            className="h-3.5 w-3.5 accent-ocean-teal disabled:cursor-not-allowed"
                          />
                          <span>{ACTION_LABELS[action] || action}</span>
                        </label>
                      );
                    })}
                  </div>
                  {card.actions.includes('create') && card.actions.includes('hide') && (
                    <p
                      className={`text-[11px] leading-snug ${
                        selectedPermissions.has(`${card.word}.create`) &&
                        !selectedPermissions.has(`${card.word}.hide`)
                          ? 'text-temple-gold-deep dark:text-temple-gold font-medium'
                          : 'text-on-surface-variant dark:text-on-dark-muted'
                      }`}
                    >
                      Without Hide / Show, new items start hidden (&ldquo;Waiting to be
                      shown&rdquo;) until enabled by a user with Hide / Show.
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
