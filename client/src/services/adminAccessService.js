import { adminApiFetch } from './adminAuthService.js';

export const hasAdminPermission = (user, permissionCode) => {
  if (!user || user.isActive === false) return false;
  if (user.isPlatformAdmin) return true;
  return Array.isArray(user.permissions) && user.permissions.includes(permissionCode);
};

export const canAssignPermissionsSubset = (actorUser, requestedPermissions = []) => {
  if (!actorUser || actorUser.isActive === false) return false;
  if (actorUser.isPlatformAdmin) return true;
  return requestedPermissions.every((code) => actorUser.permissions?.includes(code));
};

export const fetchPermissionCatalog = () => adminApiFetch('/roles/catalog');
export const fetchAdminRoles = () => adminApiFetch('/roles');
export const fetchAdminRoleById = (id) => adminApiFetch(`/roles/${id}`);
export const createAdminRole = (payload) =>
  adminApiFetch('/roles', { method: 'POST', body: JSON.stringify(payload) });
export const updateAdminRole = (id, payload) =>
  adminApiFetch(`/roles/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
export const deleteAdminRole = (id, { confirm = false } = {}) =>
  adminApiFetch(`/roles/${id}${confirm ? '?confirm=true' : ''}`, { method: 'DELETE' });

export const fetchAdminUsers = () => adminApiFetch('/users');
export const createAdminUser = (payload) =>
  adminApiFetch('/users', { method: 'POST', body: JSON.stringify(payload) });
export const updateAdminUser = (id, payload) =>
  adminApiFetch(`/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
export const resetAdminUserPassword = (id, newPassword) =>
  adminApiFetch(`/users/${id}/reset-password`, {
    method: 'PATCH',
    body: JSON.stringify({ newPassword }),
  });
export const toggleAdminUserActive = (id, isActive) =>
  adminApiFetch(`/users/${id}/visibility`, {
    method: 'PATCH',
    body: JSON.stringify({ isActive }),
  });
export const requestUserEmailChangeOtp = (id, newEmail) =>
  adminApiFetch(`/users/${id}/email-change/request`, {
    method: 'POST',
    body: JSON.stringify({ newEmail }),
  });
export const verifyUserEmailChangeOtp = (id, { newEmail, otp }) =>
  adminApiFetch(`/users/${id}/email-change/verify`, {
    method: 'POST',
    body: JSON.stringify({ newEmail, otp }),
  });
export const deleteAdminUser = (id) => adminApiFetch(`/users/${id}`, { method: 'DELETE' });
