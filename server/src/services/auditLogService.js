import { logger } from '../utils/logger.js';

const AUDITED_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const AUDITED_PREFIXES = [
  '/api/auth',
  '/api/users',
  '/api/roles',
  '/api/cms',
  '/api/settings',
  '/api/uploads',
];

const stripQuery = (rawUrl = '') => String(rawUrl || '').split('?')[0];

export const shouldAuditRequest = (req) => {
  const method = String(req?.method || '').toUpperCase();
  if (!AUDITED_METHODS.has(method)) return false;
  const cleanPath = stripQuery(req?.originalUrl || req?.url || '');
  return AUDITED_PREFIXES.some(
    (prefix) => cleanPath === prefix || cleanPath.startsWith(`${prefix}/`),
  );
};

export const resolveAuditOutcome = (statusCode) => {
  if (statusCode >= 200 && statusCode < 400) return 'Success';
  if (statusCode === 401 || statusCode === 403) return 'Denied';
  return 'Failed';
};

export const classifyAuditEvent = (req) => {
  const method = String(req?.method || 'POST').toUpperCase();
  const cleanPath = stripQuery(req?.originalUrl || req?.url || '');
  const parts = cleanPath
    .replace(/^\/api\//, '')
    .split('/')
    .filter(Boolean);
  const root = parts[0] || 'cms';

  if (root === 'auth') {
    const sub = parts[1] || 'action';
    if (sub === 'login') {
      return {
        module: 'auth',
        action: 'auth.login',
        targetType: 'session',
        targetId: '',
        summary: 'Admin sign-in attempt',
      };
    }
    if (sub === 'logout') {
      return {
        module: 'auth',
        action: 'auth.logout',
        targetType: 'session',
        targetId: '',
        summary: 'Admin signed out',
      };
    }
    if (sub === 'change-password') {
      return {
        module: 'auth',
        action: 'auth.password_change',
        targetType: 'account',
        targetId: '',
        summary: 'Changed own password',
      };
    }
    return {
      module: 'auth',
      action: `auth.${sub.replace(/-/g, '_')}`,
      targetType: 'account',
      targetId: '',
      summary: `Password recovery action (${parts.slice(1).join('/')})`,
    };
  }

  if (root === 'cms') {
    const scope = parts[1];
    const word = parts[2] || 'section';
    const recordId = parts[3] || '';
    if (scope === 'one') {
      return {
        module: 'cms',
        action: 'cms.one_update',
        targetType: word,
        targetId: word,
        summary: `Updated "${word}" content section`,
      };
    }
    if (scope === 'inboxes') {
      return {
        module: 'inboxes',
        action: 'inboxes.delete',
        targetType: word,
        targetId: recordId,
        summary: `Deleted visitor submission in "${word}"`,
      };
    }
    if (scope === 'many') {
      if (parts[4] === 'visibility' || method === 'PATCH') {
        return {
          module: 'cms',
          action: 'cms.visibility',
          targetType: word,
          targetId: recordId,
          summary: `Updated visibility in "${word}"`,
        };
      }
      const verb = method === 'POST' ? 'create' : method === 'DELETE' ? 'delete' : 'update';
      const label = verb === 'create' ? 'Created' : verb === 'delete' ? 'Deleted' : 'Updated';
      return {
        module: 'cms',
        action: `cms.${verb}`,
        targetType: word,
        targetId: recordId,
        summary: `${label} record in "${word}"`,
      };
    }
  }

  if (root === 'users' || root === 'roles') {
    const targetId = parts[1] && parts[1] !== 'email-change' ? parts[1] : '';
    const subAction =
      parts[2] ||
      (parts[1] === 'email-change' ? 'email_change' : null) ||
      (method === 'POST' ? 'create' : method === 'DELETE' ? 'delete' : 'update');
    return {
      module: root,
      action: `${root}.${subAction.replace(/-/g, '_')}`,
      targetType: root.slice(0, -1),
      targetId,
      summary: `${method} ${cleanPath}`,
    };
  }

  if (root === 'settings') {
    return {
      module: 'settings',
      action: 'settings.update',
      targetType: 'website_settings',
      targetId: 'default',
      summary: 'Updated Website Settings',
    };
  }

  return {
    module: root === 'uploads' ? 'uploads' : 'cms',
    action: `${root}.upload`,
    targetType: 'image',
    targetId: '',
    summary: `Uploaded image asset via ${cleanPath}`,
  };
};

/**
 * Records non-sensitive audit metadata once the response finishes, never storing passwords or OTPs.
 */
export function createAuditMiddleware({ auditRepo } = {}) {
  return (req, res, next) => {
    if (!auditRepo || !shouldAuditRequest(req)) {
      return next();
    }

    const eventMeta = classifyAuditEvent(req);
    const cleanPath = stripQuery(req.originalUrl || req.url || '').slice(0, 200);
    const bodyEmail =
      eventMeta.module === 'auth'
        ? String(req.body?.email || '')
            .trim()
            .toLowerCase()
        : '';

    res.on('finish', () => {
      const actor = req.adminUser || null;
      const statusCode = Number(res.statusCode) || 500;
      const entry = {
        actorUserId: actor?._id ? String(actor._id) : actor?.id ? String(actor.id) : '',
        actorEmail: actor?.email || bodyEmail || '',
        actorName: actor?.displayName || '',
        actorIsPlatformAdmin: Boolean(actor?.isPlatformAdmin),
        module: eventMeta.module,
        action: eventMeta.action,
        targetType: eventMeta.targetType,
        targetId: eventMeta.targetId,
        summary: eventMeta.summary.slice(0, 300),
        method: String(req.method || 'POST').toUpperCase(),
        path: cleanPath,
        statusCode,
        outcome: resolveAuditOutcome(statusCode),
        ipAddress: String(req.ip || '').slice(0, 80),
      };

      Promise.resolve(auditRepo.createEntry(entry)).catch((err) => {
        logger.error('[audit] Failed to persist audit entry:', err?.message || err);
      });
    });

    return next();
  };
}
