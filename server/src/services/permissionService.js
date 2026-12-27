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
 * every permission currently granted to the target account or role.
 */
export const canManageUser = (actor, targetPermissions = []) => {
  if (!actor || actor.isActive === false) return false;
  if (actor.isPlatformAdmin) return true;
  if (!Array.isArray(targetPermissions)) return false;
  const actorCodes = new Set(Array.isArray(actor.permissions) ? actor.permissions : []);
  return targetPermissions.every((code) => actorCodes.has(code));
};

const hasFullAdminPermissions = (permissions) =>
  permissions.includes('users.edit') && permissions.includes('roles.edit');

/**
 * Prevents any user or role change that would drop active non-Platform-Admin coverage
 * for users.edit + roles.edit from >= 1 down to 0.
 */
export function assertActiveAdminRemains(
  users = [],
  roles = [],
  {
    replaceRoleId = null,
    nextRolePermissions = null,
    deletedRoleId = null,
    overrideUserId = null,
    overrideActive = undefined,
    overrideRoleIds = null,
    deleteUserId = null,
  } = {},
) {
  const activeUsers = users.filter((u) => !u.isPlatformAdmin && u.isActive !== false);
  const rolePermMap = new Map(roles.map((r) => [String(r._id || r.id), r.permissions || []]));

  const countAdmins = (simulate) => {
    let count = 0;
    for (const user of activeUsers) {
      const uid = String(user._id || user.id);
      if (simulate && deleteUserId && uid === String(deleteUserId)) continue;
      if (
        simulate &&
        overrideUserId &&
        uid === String(overrideUserId) &&
        overrideActive === false
      ) {
        continue;
      }
      const rids =
        simulate &&
        overrideUserId &&
        uid === String(overrideUserId) &&
        Array.isArray(overrideRoleIds)
          ? overrideRoleIds
          : user.roleIds || [];
      const perms = new Set();
      for (const rid of rids) {
        const key = String(rid);
        if (simulate && deletedRoleId && key === String(deletedRoleId)) continue;
        const list =
          simulate &&
          replaceRoleId &&
          key === String(replaceRoleId) &&
          Array.isArray(nextRolePermissions)
            ? nextRolePermissions
            : rolePermMap.get(key) || [];
        for (const code of list) perms.add(code);
      }
      if (hasFullAdminPermissions(Array.from(perms))) count += 1;
    }
    return count;
  };

  if (countAdmins(false) > 0 && countAdmins(true) === 0) {
    throw new AuthorizationError(
      'Cannot complete this change because at least one active administrator must keep users.edit and roles.edit.',
      400,
    );
  }
}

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

let adminGuardLockChain = Promise.resolve();

/**
 * Serializes mutating admin user/role checks to prevent concurrent check-then-write races.
 */
export function withAdminGuardLock(task) {
  const next = adminGuardLockChain.then(task, task);
  adminGuardLockChain = next.catch(() => {});
  return next;
}

export const createAdminGuardMutexMiddleware =
  ({ lockTimeoutMs = 10_000 } = {}) =>
  (req, res, next) => {
    if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
      return next();
    }
    return void withAdminGuardLock(
      () =>
        new Promise((resolve) => {
          let released = false;
          const timer = setTimeout(() => release(), lockTimeoutMs);
          if (typeof timer.unref === 'function') timer.unref();
          const release = () => {
            if (!released) {
              released = true;
              clearTimeout(timer);
              resolve();
            }
          };
          res.once('finish', release);
          res.once('close', release);
          next();
        }),
    );
  };

export const TARGET_ACCOUNT_FORBIDDEN_ERROR =
  "You can't change an account that has permissions you don't have.";

/**
 * Loads a target staff account and enforces five-door protection, optional self-action guard,
 * and subset-management authority before mutating user state.
 */
export async function loadManageableUser({
  actor,
  targetId,
  operation,
  usersRepo,
  payload = {},
  forbidSelfMessage = '',
}) {
  const targetUser = await usersRepo.findById(targetId);
  if (!targetUser) {
    throw new AuthorizationError('User not found.', 404);
  }
  assertFiveDoorProtection({ targetUser, operation, payload });
  if (forbidSelfMessage && actor?.id === String(targetUser._id || targetUser.id)) {
    throw new AuthorizationError(forbidSelfMessage, 400);
  }
  const existingRoleIds = Array.isArray(targetUser?.roleIds) ? targetUser.roleIds : [];
  const targetPermissions = await usersRepo.resolvePermissionsForRoles(existingRoleIds);
  const allowed =
    targetPermissions === null
      ? Boolean(actor?.isPlatformAdmin)
      : canManageUser(actor, targetPermissions);
  if (!allowed) {
    throw new AuthorizationError(TARGET_ACCOUNT_FORBIDDEN_ERROR, 403);
  }
  return targetUser;
}
