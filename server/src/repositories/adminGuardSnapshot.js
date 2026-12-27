import { AdminUserModel } from '../models/AdminUserModel.js';
import { RoleModel } from '../models/RoleModel.js';

/**
 * Loads active non-Platform-Admin users and role permissions for last-admin floor checks.
 */
export async function loadAdminGuardSnapshot() {
  const [users, roles] = await Promise.all([
    AdminUserModel.find(
      { isPlatformAdmin: false, isActive: true },
      { isPlatformAdmin: 1, isActive: 1, roleIds: 1 },
    ).lean(),
    RoleModel.find({}, { permissions: 1 }).lean(),
  ]);
  return { users, roles };
}
