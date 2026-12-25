import { AdminUserModel } from '../models/AdminUserModel.js';
import { RoleModel } from '../models/RoleModel.js';

/**
 * MongoDB repository for dynamic custom staff roles and user assignments.
 */
export const defaultRolesRepo = {
  async listRoles() {
    const [roles, users] = await Promise.all([
      RoleModel.find().sort({ name: 1 }).lean(),
      AdminUserModel.find({}, { roleIds: 1 }).lean(),
    ]);
    const counts = new Map();
    for (const user of users) {
      for (const rid of user.roleIds || []) {
        const key = String(rid);
        counts.set(key, (counts.get(key) || 0) + 1);
      }
    }
    return roles.map((r) => ({
      id: String(r._id),
      name: r.name,
      description: r.description || '',
      permissions: r.permissions || [],
      assignedUsersCount: counts.get(String(r._id)) || 0,
    }));
  },
  findById: (id) => RoleModel.findById(id).lean(),
  findByNameLower: (nameLower) => RoleModel.findOne({ nameLower }).lean(),
  async createRole(doc) {
    const created = await RoleModel.create(doc);
    return {
      id: String(created._id),
      name: created.name,
      description: created.description || '',
      permissions: created.permissions || [],
    };
  },
  async updateRole(id, updates) {
    const updated = await RoleModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { returnDocument: 'after', runValidators: true },
    ).lean();
    return updated
      ? {
          id: String(updated._id),
          name: updated.name,
          description: updated.description || '',
          permissions: updated.permissions || [],
        }
      : null;
  },
  countAssignedUsers: (roleId) => AdminUserModel.countDocuments({ roleIds: roleId }),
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
  async deleteRoleAndStripUsers(roleId) {
    await AdminUserModel.updateMany({ roleIds: roleId }, { $pull: { roleIds: roleId } });
    await RoleModel.deleteOne({ _id: roleId });
  },
};
