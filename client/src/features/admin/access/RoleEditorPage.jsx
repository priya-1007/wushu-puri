import { Link, useNavigate, useParams } from 'react-router-dom';
import { hasAdminPermission } from '../../../services/adminAccessService';
import PermissionGroupAccordion from './PermissionGroupAccordion';
import PermissionSearchAndFilters from './PermissionSearchAndFilters';
import {
  groupAndFilterPermissionScreens,
  PERMISSION_FILTER_CATEGORIES,
} from './permissionGrouping';
import { useRoleEditor } from './useRoleEditor';

/**
 * Group-wise, searchable, filterable card-based Permission Management screen for custom roles.
 */
export default function RoleEditorPage({ currentUser, onNotify }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;

  const {
    state,
    setField,
    setExpandedGroups,
    toggleCode,
    toggleGroupAll,
    toggleGroupExpand,
    saveRole,
  } = useRoleEditor({ id, isNew, currentUser, onNotify, navigate });

  if (state.loading) {
    return (
      <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
        Loading permission cards...
      </p>
    );
  }

  const filteredGroups = groupAndFilterPermissionScreens(state.screens, {
    category: state.activeCategory,
    searchQuery: state.searchQuery,
  });

  const showProtectedSettingsNotice =
    Boolean(currentUser?.isPlatformAdmin) &&
    state.activeCategory === 'settings' &&
    (!state.searchQuery.trim() ||
      'website settings platform admin configuration theme'.includes(
        state.searchQuery.trim().toLowerCase(),
      ));

  const visibleCategories = currentUser?.isPlatformAdmin
    ? PERMISSION_FILTER_CATEGORIES
    : PERMISSION_FILTER_CATEGORIES.filter((cat) => cat.key !== 'settings');

  const isFiltering = Boolean(state.searchQuery.trim()) || state.activeCategory !== 'all';
  const allGroupsExpanded =
    filteredGroups.length > 0 &&
    filteredGroups.every((group) => state.expandedGroups.has(group.key));
  const visibleGrantableCodes = filteredGroups.flatMap((group) =>
    group.cards.flatMap((card) =>
      card.actions
        .map((action) => `${card.word}.${action}`)
        .filter((code) => hasAdminPermission(currentUser, code)),
    ),
  );
  const allVisibleSelected =
    visibleGrantableCodes.length > 0 &&
    visibleGrantableCodes.every((code) => state.selectedPermissions.has(code));

  const handleToggleAllGroups = () => {
    setExpandedGroups(
      allGroupsExpanded ? new Set() : new Set(filteredGroups.map((group) => group.key)),
    );
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ocean-teal dark:text-temple-gold">
            {isNew ? 'Create Custom Role' : `Editing Role: ${state.name || 'Role'}`}
          </p>
          <h1 className="font-headline text-2xl font-bold mt-0.5">Permission Management</h1>
          <p className="text-xs text-on-surface-variant dark:text-on-dark-muted mt-1">
            Configure group-wise permissions per page and module. My Account is included for every
            staff account automatically.
          </p>
        </div>
        <Link
          to="/admin/roles"
          className="px-3.5 py-2 rounded-lg border border-outline dark:border-outline-dark text-xs font-label text-ocean-teal dark:text-temple-gold hover:bg-sand-ivory dark:hover:bg-surface-dark"
        >
          Back to Roles
        </Link>
      </div>

      <form onSubmit={saveRole} className="space-y-5" noValidate>
        <div className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-label font-medium">Role Name *</span>
            <input
              type="text"
              required
              minLength={2}
              maxLength={60}
              value={state.name}
              onChange={(e) => setField('name', e.target.value)}
              placeholder="e.g. Media Volunteer or News Editor"
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2 text-on-surface dark:text-on-dark"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-label font-medium">Description</span>
            <input
              type="text"
              maxLength={300}
              value={state.description}
              onChange={(e) => setField('description', e.target.value)}
              placeholder="Short summary of staff responsibilities"
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2 text-on-surface dark:text-on-dark"
            />
          </label>
        </div>

        <PermissionSearchAndFilters
          searchQuery={state.searchQuery}
          onChangeSearch={(value) => setField('searchQuery', value)}
          visibleCategories={visibleCategories}
          activeCategory={state.activeCategory}
          onSelectCategory={(value) => setField('activeCategory', value)}
          visibleGrantableCodes={visibleGrantableCodes}
          allVisibleSelected={allVisibleSelected}
          onToggleAllVisible={() => toggleGroupAll(visibleGrantableCodes, !allVisibleSelected)}
          isFiltering={isFiltering}
          hasGroups={filteredGroups.length > 0}
          allGroupsExpanded={allGroupsExpanded}
          onToggleAllGroups={handleToggleAllGroups}
        />

        {/* 4 & 5. Collapsible Permission Groups & Cards */}
        {showProtectedSettingsNotice ? (
          <div className="rounded-xl border border-temple-gold/40 bg-temple-gold/10 p-5 text-sm space-y-1">
            <h2 className="font-headline font-bold text-on-surface dark:text-on-dark">
              Website Settings (Platform Admin Only)
            </h2>
            <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
              Theme colors, fonts, homepage section visibility, and layout controls are reserved
              exclusively for the protected Platform Admin account and cannot be assigned inside
              custom staff roles.
            </p>
          </div>
        ) : filteredGroups.length === 0 ? (
          <div className="rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated p-8 text-center space-y-2">
            <p className="font-headline text-base font-semibold">No permissions found</p>
            <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
              Try another keyword or clear your active search and category filter.
            </p>
            {state.searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setField('searchQuery', '');
                  setField('activeCategory', 'all');
                }}
                className="px-3.5 py-1.5 rounded-lg bg-ocean-teal text-white text-xs font-label"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredGroups.map((group) => (
              <PermissionGroupAccordion
                key={group.key}
                group={group}
                isExpanded={isFiltering || state.expandedGroups.has(group.key)}
                onToggleExpand={toggleGroupExpand}
                selectedPermissions={state.selectedPermissions}
                currentUser={currentUser}
                onToggleCode={toggleCode}
                onToggleGroupAll={toggleGroupAll}
              />
            ))}
          </div>
        )}

        {state.error && (
          <p role="alert" className="text-sm text-heritage-red">
            {state.error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={state.saving}
            className="px-5 py-2.5 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {state.saving ? 'Saving...' : isNew ? 'Create Role' : 'Save Role Changes'}
          </button>
          <span className="text-xs font-mono text-on-surface-variant dark:text-on-dark-muted">
            {state.selectedPermissions.size} permissions selected
          </span>
          <Link
            to="/admin/roles"
            className="ml-auto px-5 py-2.5 rounded-lg border border-outline dark:border-outline-dark text-sm font-label"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
