import { Router } from 'express';
import { PERMISSION_SCREEN_SPECS } from '../config/permissionCatalog.js';
import { requirePermission } from '../middleware/requirePermission.js';
import { AdminUserModel } from '../models/AdminUserModel.js';
import { RoleModel } from '../models/RoleModel.js';
import {
  assertActiveAdminRemains,
  assertFiveDoorProtection,
  assertSubsetPermissions,
  canManageUser,
  createAdminGuardMutexMiddleware,
  hasPermission,
} from '../services/permissionService.js';

const defaultRolesRepo = {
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

export function createRolesRouter({ requireAuthSession, rolesRepo = defaultRolesRepo }) {
  const router = Router();
  router.use(requireAuthSession);
  router.use(createAdminGuardMutexMiddleware());

  router.get('/catalog', (req, res) => {
    const canInspect =
      hasPermission(req.adminUser, 'roles.view') ||
      hasPermission(req.adminUser, 'roles.create') ||
      hasPermission(req.adminUser, 'roles.edit');
    if (!canInspect) {
      return res.status(403).json({ error: 'You do not have permission to view this resource.' });
    }
    return res.json({ screens: PERMISSION_SCREEN_SPECS });
  });

  router.get('/', requirePermission('roles.view'), async (_req, res, next) => {
    try {
      const allRoles = await rolesRepo.listRoles();
      const roles = allRoles.filter(
        (r) =>
          String(r.name || '')
            .trim()
            .toLowerCase()
            .replace(/[\s_-]+/g, ' ') !== 'platform admin',
      );
      return res.json({ roles });
    } catch (err) {
      return next(err);
    }
  });

  router.get('/:id', requirePermission('roles.view'), async (req, res, next) => {
    try {
      const role = await rolesRepo.findById(req.params.id);
      if (!role) return res.status(404).json({ error: 'Role not found.' });
      const assignedUsersCount = await rolesRepo.countAssignedUsers(req.params.id);
      return res.json({
        role: {
          id: String(role._id || role.id),
          name: role.name,
          description: role.description || '',
          permissions: role.permissions || [],
          assignedUsersCount,
        },
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/', requirePermission('roles.create'), async (req, res, next) => {
    try {
      const body = req.body || {};
      assertFiveDoorProtection({ operation: 'create_role', payload: body });

      const name = String(body.name || '').trim();
      const description = String(body.description || '').trim();
      const permissions = Array.isArray(body.permissions) ? body.permissions : [];

      if (name.length < 2 || name.length > 60) {
        return res.status(400).json({ error: 'Role name must be 2 to 60 characters.' });
      }
      assertSubsetPermissions(req.adminUser, permissions);

      const existing = await rolesRepo.findByNameLower(name.toLowerCase());
      if (existing) {
        return res.status(409).json({ error: 'A role with this name already exists.' });
      }

      const role = await rolesRepo.createRole({
        name,
        nameLower: name.toLowerCase(),
        description,
        permissions: Array.from(new Set(permissions)),
      });
      return res.status(201).json({ role });
    } catch (err) {
      return next(err);
    }
  });

  router.put('/:id', requirePermission('roles.edit'), async (req, res, next) => {
    try {
      const existing = await rolesRepo.findById(req.params.id);
      if (!existing) return res.status(404).json({ error: 'Role not found.' });

      const body = req.body || {};
      assertFiveDoorProtection({ operation: 'edit_role', payload: body });

      if (!canManageUser(req.adminUser, existing.permissions || [])) {
        return res.status(403).json({
          error: "You can't change a role that has permissions you don't have.",
        });
      }

      const name = typeof body.name === 'string' ? body.name.trim() : existing.name;
      const description =
        typeof body.description === 'string' ? body.description.trim() : existing.description || '';
      const permissions = Array.isArray(body.permissions) ? body.permissions : existing.permissions;

      if (name.length < 2 || name.length > 60) {
        return res.status(400).json({ error: 'Role name must be 2 to 60 characters.' });
      }
      assertSubsetPermissions(req.adminUser, permissions);

      if (
        !req.adminUser?.isPlatformAdmin &&
        typeof rolesRepo.getAdminGuardSnapshot === 'function'
      ) {
        const snapshot = await rolesRepo.getAdminGuardSnapshot();
        assertActiveAdminRemains(snapshot.users, snapshot.roles, {
          replaceRoleId: req.params.id,
          nextRolePermissions: permissions,
        });
      }

      const duplicate = await rolesRepo.findByNameLower(name.toLowerCase());
      if (duplicate && String(duplicate._id || duplicate.id) !== String(req.params.id)) {
        return res.status(409).json({ error: 'Another role already uses this name.' });
      }

      const role = await rolesRepo.updateRole(req.params.id, {
        name,
        nameLower: name.toLowerCase(),
        description,
        permissions: Array.from(new Set(permissions)),
      });
      return res.json({ role });
    } catch (err) {
      return next(err);
    }
  });

  router.delete('/:id', requirePermission('roles.delete'), async (req, res, next) => {
    try {
      const existing = await rolesRepo.findById(req.params.id);
      if (!existing) return res.status(404).json({ error: 'Role not found.' });

      if (!canManageUser(req.adminUser, existing.permissions || [])) {
        return res.status(403).json({
          error: "You can't delete a role that has permissions you don't have.",
        });
      }

      if (
        !req.adminUser?.isPlatformAdmin &&
        typeof rolesRepo.getAdminGuardSnapshot === 'function'
      ) {
        const snapshot = await rolesRepo.getAdminGuardSnapshot();
        assertActiveAdminRemains(snapshot.users, snapshot.roles, {
          deletedRoleId: req.params.id,
        });
      }

      const assignedUsersCount = await rolesRepo.countAssignedUsers(req.params.id);
      if (assignedUsersCount > 0 && req.query.confirm !== 'true') {
        return res.status(409).json({
          requiresConfirmation: true,
          assignedUsersCount,
          error: `${assignedUsersCount} users currently hold this role — remove this role from them and delete?`,
        });
      }

      await rolesRepo.deleteRoleAndStripUsers(req.params.id);
      return res.json({ ok: true, strippedFromUsersCount: assignedUsersCount });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}
