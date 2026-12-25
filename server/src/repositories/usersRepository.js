import { AdminUserModel } from '../models/AdminUserModel.js';
import { RoleModel } from '../models/RoleModel.js';

/**
 * MongoDB repository for staff accounts, role permission resolution, and admin-lock snapshots.
 */
export const defaultUsersRepo = {
  async listUsers() {
    const users = await AdminUserModel.find().sort({ isPlatformAdmin: -1, createdAt: -1 }).lean();
    const roles = await RoleModel.find({}, { name: 1 }).lean();
    const roleMap = new Map(roles.map((r) => [String(r._id), { id: String(r._id), name: r.name }]));
    return users.map((u) => ({
      id: String(u._id),
      email: u.email,
      displayName: u.displayName,
      isPlatformAdmin: Boolean(u.isPlatformAdmin),
      isActive: Boolean(u.isActive),
      lastLoginAt: u.lastLoginAt,
      roles: (u.roleIds || []).map((rid) => roleMap.get(String(rid))).filter(Boolean),
    }));
  },
  findById: (id) => AdminUserModel.findById(id).lean(),
  findByEmail: (email) =>
    AdminUserModel.findOne({ email: String(email).toLowerCase().trim() }).lean(),
  async resolvePermissionsForRoles(roleIds = []) {
    if (!roleIds.length) return [];
    const roles = await RoleModel.find({ _id: { $in: roleIds } }, { permissions: 1 }).lean();
    if (roles.length !== new Set(roleIds.map(String)).size) {
      return null;
    }
    return Array.from(new Set(roles.flatMap((r) => r.permissions || [])));
  },
  async createUser(doc) {
    const created = await AdminUserModel.create(doc);
    return {
      id: String(created._id),
      email: created.email,
      displayName: created.displayName,
      isPlatformAdmin: Boolean(created.isPlatformAdmin),
      isActive: Boolean(created.isActive),
    };
  },
  updateUser: (id, update) => AdminUserModel.updateOne({ _id: id }, update),
  deleteUser: (id) => AdminUserModel.deleteOne({ _id: id }),
  async getAdminGuardSnapshot() {
    const [users, roles] = await Promise.all([
      AdminUserModel.find(
        { isPlatformAdmin: false, isActive: true },
        { isPlatformAdmin: 1, isActive: 1, roleIds: 1 },
      ).lean(),
      RoleModel.find({}, { permissions: 1 }).lean(),
    ]);
    return { users, roles };
  },
};
