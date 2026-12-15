import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { requirePermission } from '../middleware/requirePermission.js';
import { AdminUserModel } from '../models/AdminUserModel.js';
import { RoleModel } from '../models/RoleModel.js';
import { BCRYPT_ROUNDS, validateStrongPassword } from '../services/authSessionService.js';
import {
  assertFiveDoorProtection,
  assertSubsetPermissions,
} from '../services/permissionService.js';

const defaultUsersRepo = {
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
};

export function createUsersRouter({ requireAuthSession, usersRepo = defaultUsersRepo }) {
  const router = Router();
  router.use(requireAuthSession);

  router.get('/', requirePermission('users.view'), async (_req, res, next) => {
    try {
      const users = await usersRepo.listUsers();
      return res.json({ users });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/', requirePermission('users.create'), async (req, res, next) => {
    try {
      const body = req.body || {};
      assertFiveDoorProtection({ operation: 'create', payload: body });

      const email = String(body.email || '')
        .trim()
        .toLowerCase();
      const displayName = String(body.displayName || '').trim();
      const password = String(body.password || '');
      const roleIds = Array.isArray(body.roleIds) ? body.roleIds : [];

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Enter a valid email address.' });
      }
      if (!displayName) {
        return res.status(400).json({ error: 'Display name is required.' });
      }
      const passwordErr = validateStrongPassword(password);
      if (passwordErr) {
        return res.status(400).json({ error: passwordErr });
      }

      const existing = await usersRepo.findByEmail(email);
      if (existing) {
        return res.status(409).json({ error: 'An account with this email already exists.' });
      }

      const resolvedPermissions = await usersRepo.resolvePermissionsForRoles(roleIds);
      if (resolvedPermissions === null) {
        return res.status(400).json({ error: 'One or more selected roles do not exist.' });
      }
      assertSubsetPermissions(req.adminUser, resolvedPermissions);

      const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
      const user = await usersRepo.createUser({
        email,
        displayName,
        passwordHash,
        isPlatformAdmin: false,
        isActive: body.isActive !== false,
        roleIds,
      });

      return res.status(201).json({ user });
    } catch (err) {
      return next(err);
    }
  });

  router.put('/:id', requirePermission('users.edit'), async (req, res, next) => {
    try {
      const body = req.body || {};
      const targetUser = await usersRepo.findById(req.params.id);
      if (!targetUser) {
        return res.status(404).json({ error: 'User not found.' });
      }

      assertFiveDoorProtection({ targetUser, operation: 'edit_profile', payload: body });

      const roleIds = Array.isArray(body.roleIds) ? body.roleIds : targetUser.roleIds || [];
      const resolvedPermissions = await usersRepo.resolvePermissionsForRoles(roleIds);
      if (resolvedPermissions === null) {
        return res.status(400).json({ error: 'One or more selected roles do not exist.' });
      }
      assertSubsetPermissions(req.adminUser, resolvedPermissions);

      const setFields = {};
      if (typeof body.displayName === 'string' && body.displayName.trim()) {
        setFields.displayName = body.displayName.trim();
      }
      if (typeof body.email === 'string' && body.email.trim()) {
        setFields.email = body.email.trim().toLowerCase();
      }
      if (Array.isArray(body.roleIds)) {
        setFields.roleIds = roleIds;
      }

      await usersRepo.updateUser(req.params.id, {
        $set: setFields,
        $inc: { tokenVersion: 1 },
      });
      return res.json({ ok: true });
    } catch (err) {
      return next(err);
    }
  });

  router.patch('/:id/reset-password', requirePermission('users.edit'), async (req, res, next) => {
    try {
      const targetUser = await usersRepo.findById(req.params.id);
      if (!targetUser) {
        return res.status(404).json({ error: 'User not found.' });
      }

      assertFiveDoorProtection({ targetUser, operation: 'reset_password', payload: req.body });

      const passwordErr = validateStrongPassword(req.body?.newPassword);
      if (passwordErr) {
        return res.status(400).json({ error: passwordErr });
      }

      const passwordHash = await bcrypt.hash(req.body.newPassword, BCRYPT_ROUNDS);
      await usersRepo.updateUser(req.params.id, {
        $set: { passwordHash },
        $inc: { tokenVersion: 1 },
      });
      return res.json({ ok: true });
    } catch (err) {
      return next(err);
    }
  });

  router.patch('/:id/visibility', requirePermission('users.hide'), async (req, res, next) => {
    try {
      const targetUser = await usersRepo.findById(req.params.id);
      if (!targetUser) {
        return res.status(404).json({ error: 'User not found.' });
      }

      assertFiveDoorProtection({ targetUser, operation: 'toggle_active', payload: req.body });

      if (req.adminUser.id === String(targetUser._id || targetUser.id)) {
        return res.status(400).json({ error: 'You cannot disable your own active account.' });
      }

      const nextActive = Boolean(req.body?.isActive);
      await usersRepo.updateUser(req.params.id, {
        $set: { isActive: nextActive, disabledAt: nextActive ? null : new Date() },
        $inc: { tokenVersion: 1 },
      });
      return res.json({ ok: true, isActive: nextActive });
    } catch (err) {
      return next(err);
    }
  });

  router.delete('/:id', requirePermission('users.delete'), async (req, res, next) => {
    try {
      const targetUser = await usersRepo.findById(req.params.id);
      if (!targetUser) {
        return res.status(404).json({ error: 'User not found.' });
      }

      assertFiveDoorProtection({ targetUser, operation: 'delete' });

      if (req.adminUser.id === String(targetUser._id || targetUser.id)) {
        return res.status(400).json({ error: 'You cannot delete your own active account.' });
      }

      await usersRepo.deleteUser(req.params.id);
      return res.json({ ok: true });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}
