import { isValidPermissionCode } from '../config/permissionCatalog.js';

export class AuthorizationError extends Error {
  constructor(message, statusCode = 403) {
    super(message);
    this.name = 'AuthorizationError';
    this.statusCode = statusCode;
  }
}

export const hasPermission = (user, permissionCode) => {
  if (!user || user.isActive === false) return false;
  if (user.isPlatformAdmin) return true;
  return Array.isArray(user.permissions) && user.permissions.includes(permissionCode);
};

/**
 * Returns true only when the actor is Platform Admin or personally holds
 * every permission currently granted to the target account.
 */
export const canManageUser = (actor, targetPermissions = []) => {
  if (!actor || actor.isActive === false) return false;
  if (actor.isPlatformAdmin) return true;
  if (!Array.isArray(targetPermissions)) return false;
  const actorCodes = new Set(Array.isArray(actor.permissions) ? actor.permissions : []);
  return targetPermissions.every((code) => actorCodes.has(code));
};

/**
 * Enforces the zero-privilege-escalation rule: non-Platform-Admin actors can assign
 * only approved permission codes they already hold personally.
 */
export function assertSubsetPermissions(actorUser, requestedPermissions = []) {
  for (const code of requestedPermissions) {
    if (!isValidPermissionCode(code)) {
      throw new AuthorizationError(`Permission "${code}" is not in the approved catalog.`, 400);
    }
    if (!actorUser?.isPlatformAdmin && !actorUser?.permissions?.includes(code)) {
      throw new AuthorizationError(
        `Cannot grant permission "${code}" because you do not hold it yourself.`,
        403,
      );
    }
  }
}

/**
 * Enforces all 5 backend doors protecting the sole Platform Admin account (HTTP 403).
 */
export function assertFiveDoorProtection({ targetUser = null, operation, payload = {} }) {
  // Door 5: never grant Platform Admin status, reserved role names, or settings permissions via panel routes.
  const normalizedRoleName = String(payload?.name || '')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, ' ');
  if (
    (operation === 'create_role' || operation === 'edit_role') &&
    (normalizedRoleName === 'platform admin' || normalizedRoleName === 'platformadmin')
  ) {
    throw new AuthorizationError(
      'Platform Admin is a protected system role and cannot be created or modified.',
      403,
    );
  }
  if (payload?.isPlatformAdmin === true) {
    throw new AuthorizationError(
      'Cannot grant Platform Admin powers through admin panel routes.',
      403,
    );
  }
  if (
    Array.isArray(payload?.permissions) &&
    payload.permissions.some((code) => String(code).startsWith('settings.'))
  ) {
    throw new AuthorizationError(
      'Website settings permission cannot be assigned to roles or users.',
      403,
    );
  }

  if (!targetUser?.isPlatformAdmin) {
    return;
  }

  // Doors 1–4: sole server-seeded Platform Admin cannot be modified via any panel door.
  if (operation === 'edit_profile') {
    throw new AuthorizationError(
      'Platform Admin profile cannot be edited from the admin panel.',
      403,
    );
  }
  if (operation === 'reset_password' || payload?.password) {
    throw new AuthorizationError(
      'Platform Admin password can only be reset via the server CLI script.',
      403,
    );
  }
  if (operation === 'toggle_active' || operation === 'delete') {
    throw new AuthorizationError('Platform Admin account cannot be disabled or deleted.', 403);
  }
  if (operation === 'assign_roles' || Array.isArray(payload?.roleIds)) {
    throw new AuthorizationError('Platform Admin role assignments cannot be modified.', 403);
  }

  throw new AuthorizationError(
    'Platform Admin account is protected from panel modifications.',
    403,
  );
}
