import { useEffect, useReducer } from 'react';
import {
  createAdminRole,
  fetchAdminRoleById,
  fetchPermissionCatalog,
  hasAdminPermission,
  updateAdminRole,
} from '../../../services/adminAccessService';
import { groupAndFilterPermissionScreens } from './permissionGrouping';

const isReservedPlatformRoleName = (value) =>
  String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, ' ') === 'platform admin';

const initialState = {
  screens: [],
  name: '',
  description: '',
  selectedPermissions: new Set(),
  searchQuery: '',
  activeCategory: 'all',
  expandedGroups: new Set(),
  loading: true,
  saving: false,
  error: '',
};

function roleReducer(state, action) {
  switch (action.type) {
    case 'patch':
      return { ...state, ...action.patch };
    case 'toggleSetItem': {
      const next = new Set(state[action.field]);
      if (next.has(action.item)) next.delete(action.item);
      else next.add(action.item);
      return { ...state, [action.field]: next };
    }
    case 'setManyPermissions': {
      const next = new Set(state.selectedPermissions);
      for (const code of action.codes) {
        if (action.enable) next.add(code);
        else next.delete(code);
      }
      return { ...state, selectedPermissions: next };
    }
    default:
      return state;
  }
}

/**
 * Custom hook encapsulating Role & Permission catalog loading, selection, and persistence.
 */
export function useRoleEditor({ id, isNew, currentUser, onNotify, navigate }) {
  const [state, dispatch] = useReducer(roleReducer, initialState);

  useEffect(() => {
    let active = true;
    const load = async () => {
      dispatch({ type: 'patch', patch: { loading: true } });
      try {
        const catalogRes = await fetchPermissionCatalog();
        const loadedScreens = catalogRes.screens || [];
        if (active) {
          dispatch({
            type: 'patch',
            patch: {
              screens: loadedScreens,
              expandedGroups: new Set(
                groupAndFilterPermissionScreens(loadedScreens).map((group) => group.key),
              ),
            },
          });
        }
        if (!isNew) {
          const roleRes = await fetchAdminRoleById(id);
          if (active && roleRes.role) {
            dispatch({
              type: 'patch',
              patch: {
                name: roleRes.role.name || '',
                description: roleRes.role.description || '',
                selectedPermissions: new Set(roleRes.role.permissions || []),
              },
            });
          }
        }
      } catch (err) {
        if (active) {
          dispatch({
            type: 'patch',
            patch: { error: err.message || 'Unable to load permission catalog.' },
          });
        }
      } finally {
        if (active) dispatch({ type: 'patch', patch: { loading: false } });
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [id, isNew]);

  const toggleCode = (code) => {
    if (!hasAdminPermission(currentUser, code)) return;
    dispatch({ type: 'toggleSetItem', field: 'selectedPermissions', item: code });
  };

  const toggleGroupAll = (codes, enable) => {
    const allowed = codes.filter((code) => hasAdminPermission(currentUser, code));
    dispatch({ type: 'setManyPermissions', codes: allowed, enable });
  };

  const toggleGroupExpand = (groupKey) => {
    dispatch({ type: 'toggleSetItem', field: 'expandedGroups', item: groupKey });
  };

  const saveRole = async (event) => {
    event.preventDefault();
    dispatch({ type: 'patch', patch: { error: '' } });
    if (state.name.trim().length < 2) {
      dispatch({ type: 'patch', patch: { error: 'Role name must be at least 2 characters.' } });
      return;
    }
    if (isReservedPlatformRoleName(state.name)) {
      const msg = 'Platform Admin is a protected system role and cannot be created or modified.';
      dispatch({ type: 'patch', patch: { error: msg } });
      onNotify?.('error', msg);
      return;
    }
    dispatch({ type: 'patch', patch: { saving: true } });
    try {
      const payload = {
        name: state.name.trim(),
        description: state.description.trim(),
        permissions: Array.from(state.selectedPermissions),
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
      dispatch({ type: 'patch', patch: { error: msg } });
      onNotify?.('error', msg);
    } finally {
      dispatch({ type: 'patch', patch: { saving: false } });
    }
  };

  return {
    state,
    setField: (key, value) => dispatch({ type: 'patch', patch: { [key]: value } }),
    setExpandedGroups: (expandedGroups) => dispatch({ type: 'patch', patch: { expandedGroups } }),
    toggleCode,
    toggleGroupAll,
    toggleGroupExpand,
    saveRole,
  };
}
