import { PERMISSION_SCREEN_SPECS } from '../config/permissionCatalog.js';
import {
  assertActiveAdminRemains,
  assertFiveDoorProtection,
  assertSubsetPermissions,
  canManageUser,
  hasPermission,
} from '../services/permissionService.js';

/**
 * Builds HTTP controllers for dynamic custom role CRUD and permission catalog retrieval.
 */
export function createRolesController({ rolesRepo }) {
  return {
    getCatalog(req, res) {
      const canInspect =
        hasPermission(req.adminUser, 'roles.view') ||
        hasPermission(req.adminUser, 'roles.create') ||
        hasPermission(req.adminUser, 'roles.edit');
      if (!canInspect) {
        return res.status(403).json({ error: 'You do not have permission to view this resource.' });
      }
      return res.json({ screens: PERMISSION_SCREEN_SPECS });
    },

    async listRoles(_req, res) {
      const allRoles = await rolesRepo.listRoles();
      const roles = allRoles.filter(
        (r) =>
          String(r.name || '')
            .trim()
            .toLowerCase()
            .replace(/[\s_-]+/g, ' ') !== 'platform admin',
      );
      return res.json({ roles });
    },

    async getRoleById(req, res) {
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
    },

    async createRole(req, res) {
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
    },

    async updateRole(req, res) {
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
    },

    async deleteRole(req, res) {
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
    },
  };
}
