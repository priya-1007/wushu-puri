import { useEffect, useReducer } from 'react';
import {
  createAdminUser,
  deleteAdminUser,
  fetchAdminRoles,
  fetchAdminUsers,
  hasAdminPermission,
  resetAdminUserPassword,
  toggleAdminUserActive,
  updateAdminUser,
} from '../../../services/adminAccessService';

const initialState = {
  users: [],
  roles: [],
  query: '',
  statusFilter: 'all',
  loading: true,
  error: '',
  modalState: null,
  pendingDelete: null,
  deleting: false,
};

const usersReducer = (state, action) =>
  action.type === 'patch' ? { ...state, ...action.patch } : state;

/**
 * Custom hook managing staff user loading, creation/editing, password resets, activation, and deletion.
 */
export function useUsersDirectory({ currentUser, onNotify }) {
  const [state, dispatch] = useReducer(usersReducer, initialState);

  const refreshData = async () => {
    try {
      const [usersRes, rolesRes] = await Promise.all([
        fetchAdminUsers(),
        hasAdminPermission(currentUser, 'roles.view')
          ? fetchAdminRoles()
          : Promise.resolve({ roles: [] }),
      ]);
      dispatch({
        type: 'patch',
        patch: {
          users: usersRes.users || [],
          roles: rolesRes.roles || [],
          loading: false,
        },
      });
    } catch (err) {
      dispatch({
        type: 'patch',
        patch: { error: err.message || 'Unable to load staff accounts.', loading: false },
      });
    }
  };

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchAdminUsers(),
      hasAdminPermission(currentUser, 'roles.view')
        ? fetchAdminRoles()
        : Promise.resolve({ roles: [] }),
    ])
      .then(([usersRes, rolesRes]) => {
        if (!active) return;
        dispatch({
          type: 'patch',
          patch: {
            users: usersRes.users || [],
            roles: rolesRes.roles || [],
            loading: false,
          },
        });
      })
      .catch((err) => {
        if (active) {
          dispatch({
            type: 'patch',
            patch: { error: err.message || 'Unable to load staff accounts.', loading: false },
          });
        }
      });
    return () => {
      active = false;
    };
  }, [currentUser]);

  const saveModal = async (payload) => {
    if (!state.modalState) return;
    if (state.modalState.mode === 'create') {
      await createAdminUser(payload);
      onNotify?.('success', 'User created successfully.');
    } else if (state.modalState.mode === 'edit') {
      await updateAdminUser(state.modalState.user.id, {
        displayName: payload.displayName,
        roleIds: payload.roleIds,
      });
      onNotify?.('success', 'User updated successfully.');
    } else if (state.modalState.mode === 'reset-password') {
      await resetAdminUserPassword(state.modalState.user.id, payload.password);
      onNotify?.('success', 'Temporary password updated successfully.');
    }
    dispatch({ type: 'patch', patch: { modalState: null } });
    await refreshData();
  };

  const toggleActive = async (target) => {
    dispatch({ type: 'patch', patch: { error: '' } });
    try {
      await toggleAdminUserActive(target.id, !target.isActive);
      onNotify?.(
        'success',
        target.isActive ? 'User deactivated successfully.' : 'User reactivated successfully.',
      );
      await refreshData();
    } catch (err) {
      const msg = err.message || 'Could not update account status.';
      dispatch({ type: 'patch', patch: { error: msg } });
      onNotify?.('error', msg);
    }
  };

  const confirmDelete = async () => {
    if (!state.pendingDelete || state.deleting) return;
    dispatch({ type: 'patch', patch: { error: '', deleting: true } });
    try {
      await deleteAdminUser(state.pendingDelete.id);
      dispatch({ type: 'patch', patch: { pendingDelete: null } });
      onNotify?.('success', 'User deleted successfully.');
      await refreshData();
    } catch (err) {
      const msg = err.message || 'Unable to delete user.';
      dispatch({ type: 'patch', patch: { error: msg, pendingDelete: null } });
      onNotify?.('error', msg);
    } finally {
      dispatch({ type: 'patch', patch: { deleting: false } });
    }
  };

  return {
    state,
    setField: (key, value) => dispatch({ type: 'patch', patch: { [key]: value } }),
    refreshData,
    saveModal,
    toggleActive,
    confirmDelete,
  };
}
