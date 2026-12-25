import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { requirePermission } from '../middleware/requirePermission.js';
import { AdminUserModel } from '../models/AdminUserModel.js';
import { RoleModel } from '../models/RoleModel.js';
import { BCRYPT_ROUNDS, validateStrongPassword } from '../services/authSessionService.js';
import { createOtpService } from '../services/otpService.js';
import {
  assertActiveAdminRemains,
  assertFiveDoorProtection,
  assertSubsetPermissions,
  canManageUser,
  createAdminGuardMutexMiddleware,
} from '../services/permissionService.js';

const TARGET_ACCOUNT_FORBIDDEN_ERROR =
  "You can't change an account that has permissions you don't have.";

const ensureActorCanManageTarget = async (actor, targetUser, usersRepo) => {
  const existingRoleIds = Array.isArray(targetUser?.roleIds) ? targetUser.roleIds : [];
  const targetPermissions = await usersRepo.resolvePermissionsForRoles(existingRoleIds);
  if (targetPermissions === null) {
    return Boolean(actor?.isPlatformAdmin);
  }
  return canManageUser(actor, targetPermissions);
};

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

export function createUsersRouter({
  requireAuthSession,
  usersRepo = defaultUsersRepo,
  otpService = createOtpService(),
}) {
  const router = Router();
  router.use(requireAuthSession);
  router.use(createAdminGuardMutexMiddleware());

  router.get('/', requirePermission('users.view'), async (req, res, next) => {
    try {
      const allUsers = await usersRepo.listUsers();
      const users = req.adminUser?.isPlatformAdmin
        ? allUsers
        : allUsers.filter((u) => !u.isPlatformAdmin);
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

      if (
        !req.adminUser?.isPlatformAdmin &&
        typeof usersRepo.getAdminGuardSnapshot === 'function' &&
        Array.isArray(body.roleIds)
      ) {
        const snapshot = await usersRepo.getAdminGuardSnapshot();
        assertActiveAdminRemains(snapshot.users, snapshot.roles, {
          overrideUserId: req.params.id,
          overrideRoleIds: roleIds,
        });
      }

      const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
      const user = await usersRepo.createUser({
        email,
        displayName,
        passwordHash,
        isPlatformAdmin: false,
        mustChangePassword: true,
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

      if (req.adminUser.id === String(targetUser._id || targetUser.id)) {
        return res.status(400).json({
          error: 'Use My Account to manage your own profile and access instead of the Users route.',
        });
      }

      if (!(await ensureActorCanManageTarget(req.adminUser, targetUser, usersRepo))) {
        return res.status(403).json({ error: TARGET_ACCOUNT_FORBIDDEN_ERROR });
      }

      const existingRoleIds = Array.isArray(targetUser.roleIds)
        ? targetUser.roleIds.map(String)
        : [];
      const roleIds = Array.isArray(body.roleIds) ? body.roleIds : targetUser.roleIds || [];
      if (Array.isArray(body.roleIds)) {
        const nextSet = new Set(roleIds.map(String));
        const removedRoleIds = existingRoleIds.filter((roleId) => !nextSet.has(roleId));
        if (removedRoleIds.length > 0) {
          const removedPermissions = await usersRepo.resolvePermissionsForRoles(removedRoleIds);
          if (removedPermissions === null || !canManageUser(req.adminUser, removedPermissions)) {
            return res.status(403).json({ error: TARGET_ACCOUNT_FORBIDDEN_ERROR });
          }
        }
      }

      const resolvedPermissions = await usersRepo.resolvePermissionsForRoles(roleIds);
      if (resolvedPermissions === null) {
        return res.status(400).json({ error: 'One or more selected roles do not exist.' });
      }
      assertSubsetPermissions(req.adminUser, resolvedPermissions);

      if (
        !req.adminUser?.isPlatformAdmin &&
        typeof usersRepo.getAdminGuardSnapshot === 'function' &&
        Array.isArray(body.roleIds)
      ) {
        const snapshot = await usersRepo.getAdminGuardSnapshot();
        assertActiveAdminRemains(snapshot.users, snapshot.roles, {
          overrideUserId: req.params.id,
          overrideRoleIds: roleIds,
        });
      }

      const setFields = {};
      if (typeof body.displayName === 'string' && body.displayName.trim()) {
        setFields.displayName = body.displayName.trim();
      }
      if (
        typeof body.email === 'string' &&
        body.email.trim() &&
        body.email.trim().toLowerCase() !== String(targetUser.email || '').toLowerCase()
      ) {
        return res.status(403).json({
          error: 'Only the Platform Admin can change email addresses via OTP verification.',
        });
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

      if (req.adminUser.id === String(targetUser._id || targetUser.id)) {
        return res.status(400).json({
          error: 'Use My Account to change your own password.',
        });
      }

      if (!(await ensureActorCanManageTarget(req.adminUser, targetUser, usersRepo))) {
        return res.status(403).json({ error: TARGET_ACCOUNT_FORBIDDEN_ERROR });
      }

      const passwordErr = validateStrongPassword(req.body?.newPassword);
      if (passwordErr) {
        return res.status(400).json({ error: passwordErr });
      }

      const passwordHash = await bcrypt.hash(req.body.newPassword, BCRYPT_ROUNDS);
      await usersRepo.updateUser(req.params.id, {
        $set: { passwordHash, mustChangePassword: true },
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

      if (!(await ensureActorCanManageTarget(req.adminUser, targetUser, usersRepo))) {
        return res.status(403).json({ error: TARGET_ACCOUNT_FORBIDDEN_ERROR });
      }

      if (req.adminUser.id === String(targetUser._id || targetUser.id)) {
        return res.status(400).json({ error: 'You cannot disable your own active account.' });
      }

      const nextActive = Boolean(req.body?.isActive);
      if (
        !req.adminUser?.isPlatformAdmin &&
        typeof usersRepo.getAdminGuardSnapshot === 'function' &&
        !nextActive
      ) {
        const snapshot = await usersRepo.getAdminGuardSnapshot();
        assertActiveAdminRemains(snapshot.users, snapshot.roles, {
          overrideUserId: req.params.id,
          overrideActive: false,
        });
      }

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

      if (!(await ensureActorCanManageTarget(req.adminUser, targetUser, usersRepo))) {
        return res.status(403).json({ error: TARGET_ACCOUNT_FORBIDDEN_ERROR });
      }

      if (req.adminUser.id === String(targetUser._id || targetUser.id)) {
        return res.status(400).json({ error: 'You cannot delete your own active account.' });
      }

      if (
        !req.adminUser?.isPlatformAdmin &&
        typeof usersRepo.getAdminGuardSnapshot === 'function'
      ) {
        const snapshot = await usersRepo.getAdminGuardSnapshot();
        assertActiveAdminRemains(snapshot.users, snapshot.roles, {
          deleteUserId: req.params.id,
        });
      }

      await usersRepo.deleteUser(req.params.id);
      return res.json({ ok: true });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/:id/email-change/request', async (req, res, next) => {
    try {
      if (!req.adminUser?.isPlatformAdmin) {
        return res
          .status(403)
          .json({ error: 'Only the Platform Admin can change a user email address.' });
      }
      const targetUser = await usersRepo.findById(req.params.id);
      if (!targetUser) {
        return res.status(404).json({ error: 'User not found.' });
      }
      const newEmail = String(req.body?.newEmail || '')
        .trim()
        .toLowerCase();
      assertFiveDoorProtection({
        targetUser,
        operation: 'edit_profile',
        payload: { email: newEmail },
      });

      if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
        return res.status(400).json({ error: 'Enter a valid new email address.' });
      }
      if (newEmail === String(targetUser.email || '').toLowerCase()) {
        return res.status(400).json({ error: 'New email must differ from the current email.' });
      }

      const existing = await usersRepo.findByEmail(newEmail);
      if (existing && String(existing._id || existing.id) !== String(req.params.id)) {
        return res
          .status(409)
          .json({ error: 'This email address is already registered to another account.' });
      }

      const issued = await otpService.issueOtp({
        email: newEmail,
        purpose: 'email_change',
        targetUserId: req.params.id,
        newEmail,
      });
      if (!issued.ok) {
        return res
          .status(issued.status)
          .json({ error: issued.error, retryAfterSeconds: issued.retryAfterSeconds });
      }
      return res.json({
        ok: true,
        message: `Verification code sent to ${newEmail}.`,
        resendAfterSeconds: issued.resendAfterSeconds,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/:id/email-change/verify', async (req, res, next) => {
    try {
      if (!req.adminUser?.isPlatformAdmin) {
        return res
          .status(403)
          .json({ error: 'Only the Platform Admin can verify and apply email changes.' });
      }
      const targetUser = await usersRepo.findById(req.params.id);
      if (!targetUser) {
        return res.status(404).json({ error: 'User not found.' });
      }
      const newEmail = String(req.body?.newEmail || '')
        .trim()
        .toLowerCase();
      assertFiveDoorProtection({
        targetUser,
        operation: 'edit_profile',
        payload: { email: newEmail },
      });

      if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
        return res.status(400).json({ error: 'Enter a valid new email address.' });
      }
      const existing = await usersRepo.findByEmail(newEmail);
      if (existing && String(existing._id || existing.id) !== String(req.params.id)) {
        return res
          .status(409)
          .json({ error: 'This email address is already registered to another account.' });
      }

      const verified = await otpService.verifyOtp({
        email: newEmail,
        purpose: 'email_change',
        code: req.body?.otp,
        targetUserId: req.params.id,
        consume: true,
      });
      if (!verified.ok) {
        return res.status(verified.status).json({ error: verified.error });
      }

      await usersRepo.updateUser(req.params.id, {
        $set: { email: newEmail },
        $inc: { tokenVersion: 1 },
      });
      return res.json({ ok: true, email: newEmail, message: 'Email verified and updated.' });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}
