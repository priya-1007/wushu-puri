import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { createApp } from '../src/app.js';
import { ALL_PERMISSION_CODES, isValidPermissionCode } from '../src/config/permissionCatalog.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';

const buildAuditMemoryRepo = () => {
  const entries = [];
  return {
    entries,
    async createEntry(entry) {
      const saved = {
        _id: `aud-${entries.length + 1}`,
        createdAt: new Date().toISOString(),
        ...entry,
      };
      entries.unshift(saved);
      return saved;
    },
    async listEntries({ page = 1, limit = 25, module = '', outcome = '', q = '' } = {}) {
      const needle = q.trim().toLowerCase();
      const filtered = entries.filter((item) => {
        if (module && module !== 'all' && item.module !== module) return false;
        if (outcome && outcome !== 'all' && item.outcome !== outcome) return false;
        if (needle) {
          const hay = [
            item.actorEmail,
            item.actorName,
            item.action,
            item.targetType,
            item.targetId,
            item.summary,
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(needle)) return false;
        }
        return true;
      });
      const start = (page - 1) * limit;
      return {
        items: filtered.slice(start, start + limit),
        total: filtered.length,
      };
    },
  };
};

test('Audit Log requires Platform Admin (403 for non-PA), logs mutations cleanly without secrets, and supports filters', async (t) => {
  assert.equal(isValidPermissionCode('audit.view'), false);

  const auditRepo = buildAuditMemoryRepo();
  const usersById = new Map([
    [
      'pa-1',
      {
        _id: 'pa-1',
        email: 'pa@puriwushu.org',
        displayName: 'Platform Owner',
        isPlatformAdmin: true,
        isActive: true,
        roleIds: [],
        tokenVersion: 1,
      },
    ],
    [
      'admin-1',
      {
        _id: 'admin-1',
        email: 'assoc@puriwushu.org',
        displayName: 'Association Admin',
        isPlatformAdmin: false,
        isActive: true,
        roleIds: ['r-all'],
        tokenVersion: 1,
      },
    ],
  ]);

  const authService = createAuthSessionService({
    tokenSecret: 'audit-log-integration-secret-32chars!!',
    findUserForLogin: async () => null,
    loadLiveUserById: async (userId) => {
      const user = usersById.get(userId);
      if (!user) return null;
      return {
        ...user,
        id: user._id,
        permissions: user.isPlatformAdmin ? [] : ALL_PERMISSION_CODES,
      };
    },
  });

  const noopRes = { cookie: () => {}, removeHeader: () => {} };
  const paCookie = `pwsa_admin_session=${authService.issueCookie(noopRes, {
    _id: 'pa-1',
    tokenVersion: 1,
  })}`;
  const adminCookie = `pwsa_admin_session=${authService.issueCookie(noopRes, {
    _id: 'admin-1',
    tokenVersion: 1,
  })}`;

  const app = createApp({
    authSessionService: authService,
    auditRepo,
  });
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  // 1. Unauthenticated -> 401
  const unauthRes = await fetch(`${baseUrl}/api/audit-logs`);
  assert.equal(unauthRes.status, 401);

  // 2. Non-Platform-Admin with all assignable permissions -> 403
  const forbiddenRes = await fetch(`${baseUrl}/api/audit-logs`, {
    headers: { Cookie: adminCookie },
  });
  assert.equal(forbiddenRes.status, 403);

  // 3. Trigger an audited mutation (settings PUT denied for Assoc Admin -> logged as Denied) and an auth login attempt
  await fetch(`${baseUrl}/api/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
    body: JSON.stringify({ layoutMode: 'compact' }),
  });
  await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'staff@puriwushu.org', password: 'SuperSecretPassword#99' }),
  }).catch(() => {});

  // Wait briefly for response 'finish' hooks
  await new Promise((resolve) => setTimeout(resolve, 30));

  // 4. Platform Admin fetches audit logs -> 200
  const okRes = await fetch(`${baseUrl}/api/audit-logs`, {
    headers: { Cookie: paCookie },
  });
  assert.equal(okRes.status, 200);
  const okBody = await okRes.json();
  assert.ok(okBody.total >= 2);
  assert.equal(JSON.stringify(okBody).includes('SuperSecretPassword#99'), false);

  // 5. Filtering by module and outcome returns targeted items
  const deniedRes = await fetch(`${baseUrl}/api/audit-logs?module=settings&outcome=Denied`, {
    headers: { Cookie: paCookie },
  });
  assert.equal(deniedRes.status, 200);
  const deniedBody = await deniedRes.json();
  assert.equal(deniedBody.total, 1);
  assert.equal(deniedBody.items[0].actorEmail, 'assoc@puriwushu.org');
  assert.equal(deniedBody.items[0].action, 'settings.update');
});
