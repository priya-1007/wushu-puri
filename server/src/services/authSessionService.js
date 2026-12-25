import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { parseEnvConfig } from '../config/env.js';
import { ALL_PERMISSION_CODES } from '../config/permissionCatalog.js';
import { AdminUserModel } from '../models/AdminUserModel.js';
import { RoleModel } from '../models/RoleModel.js';

export const GENERIC_LOGIN_ERROR = 'Invalid email or password.';
export const BCRYPT_ROUNDS = 12;
const DUMMY_PASSWORD_HASH = bcrypt.hashSync('pwsa-constant-time-guard', BCRYPT_ROUNDS);

export const validateStrongPassword = (password) => {
  if (typeof password !== 'string' || password.length < 12) {
    return 'Password must be at least 12 characters long.';
  }
  if (!/[a-z]/.test(password)) return 'Password must include a lowercase letter.';
  if (!/[A-Z]/.test(password)) return 'Password must include an uppercase letter.';
  if (!/[0-9]/.test(password)) return 'Password must include a number.';
  if (!/[^A-Za-z0-9]/.test(password)) return 'Password must include a symbol.';
  return null;
};

export const parseCookies = (cookieHeader = '') => {
  const result = {};
  for (const part of String(cookieHeader).split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const rawVal = part.slice(idx + 1).trim();
    try {
      result[key] = decodeURIComponent(rawVal);
    } catch {
      result[key] = rawVal;
    }
  }
  return result;
};

export const buildCookieOptions = ({
  nodeEnv = 'development',
  maxAgeMs = 8 * 60 * 60 * 1000,
} = {}) => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: nodeEnv === 'production',
  path: '/',
  maxAge: maxAgeMs,
});

export function signSessionToken(payload, secret) {
  if (!secret) throw new Error('AUTH_TOKEN_SECRET is required to sign session tokens.');
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(`v1.${encoded}`).digest('base64url');
  return `v1.${encoded}.${sig}`;
}

export function verifySessionToken(token, secret, nowMs = Date.now()) {
  if (!token || typeof token !== 'string' || !secret) return null;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return null;

  const [, encoded, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(`v1.${encoded}`)
    .digest('base64url');

  const bufA = Buffer.from(providedSig, 'utf8');
  const bufB = Buffer.from(expectedSig, 'utf8');
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!decoded?.uid || typeof decoded.tv !== 'number') return null;
    if (typeof decoded.exp === 'number' && nowMs > decoded.exp) return null;
    if (typeof decoded.idleUntil === 'number' && nowMs > decoded.idleUntil) return null;
    return decoded;
  } catch {
    return null;
  }
}

export const defaultLoadLiveAdminUser = async (userId) => {
  const user = await AdminUserModel.findById(userId).lean();
  if (!user) return null;
  if (user.isPlatformAdmin) {
    return {
      ...user,
      id: String(user._id),
      permissions: [...ALL_PERMISSION_CODES],
    };
  }
  const roles = user.roleIds?.length
    ? await RoleModel.find({ _id: { $in: user.roleIds } }, { name: 1, permissions: 1 }).lean()
    : [];
  const permissions = Array.from(new Set(roles.flatMap((role) => role.permissions || [])));
  return {
    ...user,
    id: String(user._id),
    roles: roles.map((r) => ({ id: String(r._id), name: r.name })),
    permissions,
  };
};

export function createAuthSessionService({
  tokenSecret,
  cookieName = 'pwsa_admin_session',
  nodeEnv = parseEnvConfig().nodeEnv,
  idleMinutes = 30,
  maxHours = 8,
  rememberDays = 7,
  nowFn = () => Date.now(),
  findUserForLogin = (email) =>
    AdminUserModel.findOne({
      email: String(email || '')
        .trim()
        .toLowerCase(),
    })
      .select('+passwordHash')
      .lean(),
  findUserByIdWithHash = (userId) => AdminUserModel.findById(userId).select('+passwordHash').lean(),
  loadLiveUserById = defaultLoadLiveAdminUser,
  bumpUserTokenVersion = (userId) =>
    AdminUserModel.updateOne({ _id: userId }, { $inc: { tokenVersion: 1 } }),
  touchLastLogin = (userId, when) =>
    AdminUserModel.updateOne({ _id: userId }, { $set: { lastLoginAt: when } }),
  updateUserPasswordHash = (userId, passwordHash) =>
    AdminUserModel.updateOne(
      { _id: userId },
      { $set: { passwordHash, mustChangePassword: false }, $inc: { tokenVersion: 1 } },
    ),
} = {}) {
  const idleMs = idleMinutes * 60 * 1000;
  const maxMs = maxHours * 60 * 60 * 1000;
  const rememberMaxMs = rememberDays * 24 * 60 * 60 * 1000;
  const rememberIdleMs = Math.min(24 * 60 * 60 * 1000, rememberMaxMs);

  const issueCookie = (res, userDoc, { rememberMe = false } = {}) => {
    const now = nowFn();
    const activeIdleMs = rememberMe ? rememberIdleMs : idleMs;
    const activeMaxMs = rememberMe ? rememberMaxMs : maxMs;
    const token = signSessionToken(
      {
        uid: String(userDoc._id || userDoc.id),
        tv: Number(userDoc.tokenVersion || 0),
        rm: Boolean(rememberMe),
        iat: now,
        idleUntil: now + activeIdleMs,
        exp: now + activeMaxMs,
      },
      tokenSecret,
    );
    if (typeof res.removeHeader === 'function') {
      res.removeHeader('Set-Cookie');
    }
    res.cookie(cookieName, token, buildCookieOptions({ nodeEnv, maxAgeMs: activeMaxMs }));
    return token;
  };

  const refreshSlidingCookie = (res, decoded, liveUser) => {
    const now = nowFn();
    const activeIdleMs = decoded.rm ? rememberIdleMs : idleMs;
    const token = signSessionToken(
      {
        uid: liveUser.id,
        tv: Number(liveUser.tokenVersion || 0),
        rm: Boolean(decoded.rm),
        iat: decoded.iat,
        idleUntil: Math.min(now + activeIdleMs, decoded.exp),
        exp: decoded.exp,
      },
      tokenSecret,
    );
    const remainingMs = Math.max(1000, decoded.exp - now);
    res.cookie(cookieName, token, buildCookieOptions({ nodeEnv, maxAgeMs: remainingMs }));
  };

  const clearCookie = (res) => {
    res.clearCookie(cookieName, {
      httpOnly: true,
      sameSite: 'lax',
      secure: nodeEnv === 'production',
      path: '/',
    });
  };

  return {
    cookieName,
    clearCookie,
    issueCookie,
    async login(res, { email, password, rememberMe = false }) {
      const normalizedEmail = String(email || '')
        .trim()
        .toLowerCase();
      if (!normalizedEmail || typeof password !== 'string' || !password) {
        return { ok: false, status: 401, error: GENERIC_LOGIN_ERROR };
      }

      const user = await findUserForLogin(normalizedEmail);
      const targetHash = user?.passwordHash || DUMMY_PASSWORD_HASH;
      const passwordMatches = await bcrypt.compare(password, targetHash);
      if (!user || !user.passwordHash || !passwordMatches || user.isActive === false) {
        return { ok: false, status: 401, error: GENERIC_LOGIN_ERROR };
      }

      await touchLastLogin(user._id || user.id, new Date(nowFn()));
      issueCookie(res, user, { rememberMe: Boolean(rememberMe) });
      const liveUser = await loadLiveUserById(user._id || user.id);
      return { ok: true, status: 200, user: sanitizeSessionUser(liveUser) };
    },

    async logout(req, res) {
      const cookies = parseCookies(req.headers.cookie);
      const decoded = verifySessionToken(cookies[cookieName], tokenSecret, nowFn());
      if (decoded?.uid) {
        await bumpUserTokenVersion(decoded.uid);
      }
      clearCookie(res);
      return { ok: true };
    },

    async authenticateRequest(req, res) {
      const cookies = parseCookies(req.headers.cookie);
      const decoded = verifySessionToken(cookies[cookieName], tokenSecret, nowFn());
      if (!decoded) return null;

      const liveUser = await loadLiveUserById(decoded.uid);
      if (!liveUser || liveUser.isActive === false) {
        clearCookie(res);
        return null;
      }
      if (Number(liveUser.tokenVersion || 0) !== decoded.tv) {
        clearCookie(res);
        return null;
      }

      refreshSlidingCookie(res, decoded, liveUser);
      return sanitizeSessionUser(liveUser);
    },

    async changeOwnPassword(res, userId, { currentPassword, newPassword } = {}) {
      if (typeof currentPassword !== 'string' || !currentPassword) {
        return { ok: false, status: 400, error: 'Current password is required.' };
      }
      const strengthError = validateStrongPassword(newPassword);
      if (strengthError) {
        return { ok: false, status: 400, error: strengthError };
      }

      const user = await findUserByIdWithHash(userId);
      if (!user || !user.passwordHash) {
        return { ok: false, status: 404, error: 'Account not found.' };
      }

      const matchesCurrent = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!matchesCurrent) {
        return { ok: false, status: 400, error: 'Current password is incorrect.' };
      }
      const isSamePassword = await bcrypt.compare(newPassword, user.passwordHash);
      if (isSamePassword) {
        return {
          ok: false,
          status: 400,
          error: 'New password cannot match your current password.',
        };
      }

      const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
      await updateUserPasswordHash(user._id || user.id, passwordHash);
      const updatedUser = await loadLiveUserById(user._id || user.id);
      issueCookie(
        res,
        updatedUser || { _id: user._id || user.id, tokenVersion: (user.tokenVersion || 0) + 1 },
      );
      return { ok: true, status: 200, user: sanitizeSessionUser(updatedUser) };
    },

    updateUserPasswordHash,
  };
}

export const sanitizeSessionUser = (user) => {
  if (!user) return null;
  return {
    id: String(user._id || user.id),
    email: user.email,
    displayName: user.displayName,
    isPlatformAdmin: Boolean(user.isPlatformAdmin),
    isActive: Boolean(user.isActive),
    mustChangePassword: Boolean(user.mustChangePassword),
    roles: user.roles || [],
    permissions: user.permissions || [],
  };
};
