import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  createAdminRole,
  fetchAdminRoleById,
  fetchPermissionCatalog,
  hasAdminPermission,
  updateAdminRole,
} from '../../../services/adminAccessService';
import PermissionGroupAccordion from './PermissionGroupAccordion';
import {
  groupAndFilterPermissionScreens,
  PERMISSION_FILTER_CATEGORIES,
} from './permissionGrouping';

const isReservedPlatformRoleName = (value) =>
  String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, ' ') === 'platform admin';

/**
 * Group-wise, searchable, filterable card-based Permission Management screen for custom roles.
 */
export default function RoleEditorPage({ currentUser, onNotify }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;

  const [screens, setScreens] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedGroups, setExpandedGroups] = useState(() => new Set());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const catalogRes = await fetchPermissionCatalog();
        const loadedScreens = catalogRes.screens || [];
        if (active) {
          setScreens(loadedScreens);
          setExpandedGroups(
            new Set(groupAndFilterPermissionScreens(loadedScreens).map((group) => group.key)),
          );
        }
        if (!isNew) {
          const roleRes = await fetchAdminRoleById(id);
          if (active && roleRes.role) {
            setName(roleRes.role.name || '');
            setDescription(roleRes.role.description || '');
            setSelectedPermissions(new Set(roleRes.role.permissions || []));
          }
        }
      } catch (err) {
        if (active) setError(err.message || 'Unable to load permission catalog.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [id, isNew]);

  const toggleCode = (code) => {
    if (!hasAdminPermission(currentUser, code)) return;
    setSelectedPermissions((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  };

  const toggleGroupAll = (codes, shouldEnable) => {
    setSelectedPermissions((prev) => {
      const next = new Set(prev);
      for (const code of codes) {
        if (!hasAdminPermission(currentUser, code)) continue;
        if (shouldEnable) next.add(code);
        else next.delete(code);
      }
      return next;
    });
  };

  const toggleGroupExpand = (groupKey) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupKey)) next.delete(groupKey);
      else next.add(groupKey);
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Role name must be at least 2 characters.');
      return;
    }
    if (isReservedPlatformRoleName(name)) {
      const msg = 'Platform Admin is a protected system role and cannot be created or modified.';
      setError(msg);
      onNotify?.('error', msg);
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        description: description.trim(),
        permissions: Array.from(selectedPermissions),
      };
      if (isNew) {
        await createAdminRole(payload);
        onNotify?.('success', 'Role and permissions created successfully.');
      } else {
        await updateAdminRole(id, payload);
        onNotify?.('success', 'Permissions updated successfully.');
      }
      navigate('/admin/roles', { replace: true });
    } catch (err) {
      const msg = err.message || 'Permission update failed.';
      setError(msg);
      onNotify?.('error', msg);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
        Loading permission cards...
      </p>
    );
  }

  const filteredGroups = groupAndFilterPermissionScreens(screens, {
    category: activeCategory,
    searchQuery,
  });

  const showProtectedSettingsNotice =
    Boolean(currentUser?.isPlatformAdmin) &&
    activeCategory === 'settings' &&
    (!searchQuery.trim() ||
      'website settings platform admin configuration theme'.includes(
        searchQuery.trim().toLowerCase(),
      ));

  const visibleCategories = currentUser?.isPlatformAdmin
    ? PERMISSION_FILTER_CATEGORIES
    : PERMISSION_FILTER_CATEGORIES.filter((cat) => cat.key !== 'settings');

  const isFiltering = Boolean(searchQuery.trim()) || activeCategory !== 'all';
  const allGroupsExpanded =
    filteredGroups.length > 0 && filteredGroups.every((group) => expandedGroups.has(group.key));
  const visibleGrantableCodes = filteredGroups.flatMap((group) =>
    group.cards.flatMap((card) =>
      card.actions
        .map((action) => `${card.word}.${action}`)
        .filter((code) => hasAdminPermission(currentUser, code)),
    ),
  );
  const allVisibleSelected =
    visibleGrantableCodes.length > 0 &&
    visibleGrantableCodes.every((code) => selectedPermissions.has(code));

  const handleToggleAllGroups = () => {
    if (allGroupsExpanded) {
      setExpandedGroups(new Set());
      return;
    }
    setExpandedGroups(new Set(filteredGroups.map((group) => group.key)));
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ocean-teal dark:text-temple-gold">
            {isNew ? 'Create Custom Role' : `Editing Role: ${name || 'Role'}`}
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

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-label font-medium">Role Name *</span>
            <input
              type="text"
              required
              minLength={2}
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Media Volunteer or News Editor"
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2 text-on-surface dark:text-on-dark"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-label font-medium">Description</span>
            <input
              type="text"
              maxLength={300}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short summary of staff responsibilities"
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2 text-on-surface dark:text-on-dark"
            />
          </label>
        </div>

        {/* 2. Search Bar */}
        <div className="relative">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search permissions, pages, or modules (e.g. Gallery, Events, News, Training Centres, Enquiries)..."
            aria-label="Search permissions"
            className="w-full rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated pl-4 pr-24 py-2.5 text-sm text-on-surface dark:text-on-dark focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-sand-ivory dark:bg-surface-dark border border-outline dark:border-outline-dark text-xs font-label hover:text-heritage-red"
            >
              Clear
            </button>
          )}
        </div>

        {/* 3. Horizontal Category Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Permission module categories"
            className="flex items-center gap-2 overflow-x-auto pb-1 flex-nowrap min-w-0 flex-1"
          >
            {visibleCategories.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-label font-medium border transition-colors ${
                    active
                      ? 'bg-ocean-teal text-white border-ocean-teal'
                      : 'bg-surface dark:bg-surface-dark-elevated text-on-surface dark:text-on-dark border-outline dark:border-outline-dark hover:border-ocean-teal dark:hover:border-temple-gold'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {visibleGrantableCodes.length > 0 && (
              <button
                type="button"
                onClick={() => toggleGroupAll(visibleGrantableCodes, !allVisibleSelected)}
                className="shrink-0 px-3 py-1.5 rounded-lg border border-ocean-teal/60 dark:border-temple-gold/60 bg-ocean-teal/10 dark:bg-temple-gold/10 text-xs font-label font-semibold text-ocean-teal dark:text-temple-gold hover:opacity-90"
              >
                {allVisibleSelected ? 'Clear All' : 'Select All'}
              </button>
            )}
            {!isFiltering && filteredGroups.length > 0 && (
              <button
                type="button"
                onClick={handleToggleAllGroups}
                className="shrink-0 px-3 py-1.5 rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated text-xs font-label text-ocean-teal dark:text-temple-gold hover:bg-sand-ivory dark:hover:bg-surface-dark"
              >
                {allGroupsExpanded ? 'Collapse All Pages' : 'Expand All Pages'}
              </button>
            )}
          </div>
        </div>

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
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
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
                isExpanded={isFiltering || expandedGroups.has(group.key)}
                onToggleExpand={toggleGroupExpand}
                selectedPermissions={selectedPermissions}
                currentUser={currentUser}
                onToggleCode={toggleCode}
                onToggleGroupAll={toggleGroupAll}
              />
            ))}
          </div>
        )}

        {error && (
          <p role="alert" className="text-sm text-heritage-red">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {saving ? 'Saving...' : isNew ? 'Create Role' : 'Save Role Changes'}
          </button>
          <span className="text-xs font-mono text-on-surface-variant dark:text-on-dark-muted">
            {selectedPermissions.size} permissions selected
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
