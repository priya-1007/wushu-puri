import { Router } from 'express';

export function createAuthRouter({ authSessionService, requireAuthSession, loginLimiter }) {
  const router = Router();

  const loginHandlers = [];
  if (loginLimiter) loginHandlers.push(loginLimiter);
  loginHandlers.push(async (req, res, next) => {
    try {
      const result = await authSessionService.login(res, req.body || {});
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      if (loginLimiter?.resetForIp) {
        loginLimiter.resetForIp(req);
      }
      return res.json({ user: result.user });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/login', ...loginHandlers);

  router.post('/logout', async (req, res, next) => {
    try {
      await authSessionService.logout(req, res);
      return res.json({ ok: true });
    } catch (err) {
      return next(err);
    }
  });

  router.get('/me', requireAuthSession, (req, res) => {
    return res.json({ user: req.adminUser });
  });

  return router;
}
