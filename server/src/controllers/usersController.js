import bcrypt from 'bcryptjs';
import { BCRYPT_ROUNDS, validateStrongPassword } from '../services/authSessionService.js';
import {
  assertActiveAdminRemains,
  assertFiveDoorProtection,
  assertSubsetPermissions,
  canManageUser,
  loadManageableUser,
  TARGET_ACCOUNT_FORBIDDEN_ERROR,
} from '../services/permissionService.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const assertActiveAdminFloor = async ({ actor, usersRepo, check }) => {
  if (actor?.isPlatformAdmin || typeof usersRepo.getAdminGuardSnapshot !== 'function') {
    return;
  }
  const snapshot = await usersRepo.getAdminGuardSnapshot();
  assertActiveAdminRemains(snapshot.users, snapshot.roles, check);
};

/**
 * Builds HTTP controllers for staff user directory, role updates, passwords, status, and email changes.
 */
export function createUsersController({ usersRepo, otpService }) {
  return {
    async listUsers(req, res) {
      const allUsers = await usersRepo.listUsers();
      const users = req.adminUser?.isPlatformAdmin
        ? allUsers
        : allUsers.filter((u) => !u.isPlatformAdmin);
      return res.json({ users });
    },

    async createUser(req, res) {
      const body = req.body || {};
      assertFiveDoorProtection({ operation: 'create', payload: body });

      const email = String(body.email || '')
        .trim()
        .toLowerCase();
      const displayName = String(body.displayName || '').trim();
      const password = String(body.password || '');
      const roleIds = Array.isArray(body.roleIds) ? body.roleIds : [];

      if (!email || !EMAIL_PATTERN.test(email)) {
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

      if (Array.isArray(body.roleIds)) {
        await assertActiveAdminFloor({
          actor: req.adminUser,
          usersRepo,
          check: { overrideUserId: req.params.id, overrideRoleIds: roleIds },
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
    },

    async updateUser(req, res) {
      const body = req.body || {};
      const targetUser = await loadManageableUser({
        actor: req.adminUser,
        targetId: req.params.id,
        operation: 'edit_profile',
        usersRepo,
        payload: body,
        forbidSelfMessage:
          'Use My Account to manage your own profile and access instead of the Users route.',
      });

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

      if (Array.isArray(body.roleIds)) {
        await assertActiveAdminFloor({
          actor: req.adminUser,
          usersRepo,
          check: { overrideUserId: req.params.id, overrideRoleIds: roleIds },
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
    },

    async resetPassword(req, res) {
      await loadManageableUser({
        actor: req.adminUser,
        targetId: req.params.id,
        operation: 'reset_password',
        usersRepo,
        payload: req.body,
        forbidSelfMessage: 'Use My Account to change your own password.',
      });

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
    },

    async toggleVisibility(req, res) {
      await loadManageableUser({
        actor: req.adminUser,
        targetId: req.params.id,
        operation: 'toggle_active',
        usersRepo,
        payload: req.body,
        forbidSelfMessage: 'You cannot disable your own active account.',
      });

      const nextActive = Boolean(req.body?.isActive);
      if (!nextActive) {
        await assertActiveAdminFloor({
          actor: req.adminUser,
          usersRepo,
          check: { overrideUserId: req.params.id, overrideActive: false },
        });
      }

      await usersRepo.updateUser(req.params.id, {
        $set: { isActive: nextActive, disabledAt: nextActive ? null : new Date() },
        $inc: { tokenVersion: 1 },
      });
      return res.json({ ok: true, isActive: nextActive });
    },

    async deleteUser(req, res) {
      await loadManageableUser({
        actor: req.adminUser,
        targetId: req.params.id,
        operation: 'delete',
        usersRepo,
        forbidSelfMessage: 'You cannot delete your own active account.',
      });

      await assertActiveAdminFloor({
        actor: req.adminUser,
        usersRepo,
        check: { deleteUserId: req.params.id },
      });

      await usersRepo.deleteUser(req.params.id);
      return res.json({ ok: true });
    },

    async requestEmailChange(req, res) {
      if (!req.adminUser?.isPlatformAdmin) {
        return res
          .status(403)
          .json({ error: 'Only the Platform Admin can change a user email address.' });
      }
      const newEmail = String(req.body?.newEmail || '')
        .trim()
        .toLowerCase();
      const targetUser = await loadManageableUser({
        actor: req.adminUser,
        targetId: req.params.id,
        operation: 'edit_profile',
        usersRepo,
        payload: { email: newEmail },
      });

      if (!newEmail || !EMAIL_PATTERN.test(newEmail)) {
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
    },

    async verifyEmailChange(req, res) {
      if (!req.adminUser?.isPlatformAdmin) {
        return res
          .status(403)
          .json({ error: 'Only the Platform Admin can verify and apply email changes.' });
      }
      const newEmail = String(req.body?.newEmail || '')
        .trim()
        .toLowerCase();
      await loadManageableUser({
        actor: req.adminUser,
        targetId: req.params.id,
        operation: 'edit_profile',
        usersRepo,
        payload: { email: newEmail },
      });

      if (!newEmail || !EMAIL_PATTERN.test(newEmail)) {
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
    },
  };
}
