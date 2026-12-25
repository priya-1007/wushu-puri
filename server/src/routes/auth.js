import { Router } from 'express';
import { createIpRateLimiter } from '../middleware/rateLimiter.js';
import { createForgotPasswordService } from '../services/forgotPasswordService.js';

export function createAuthRouter({
  authSessionService,
  requireAuthSession,
  loginLimiter,
  forgotRequestLimiter = createIpRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 }),
  forgotVerifyLimiter = createIpRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 }),
  forgotResetLimiter = createIpRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 }),
  forgotPasswordService = createForgotPasswordService(),
}) {
  const router = Router();

  const loginHandlers = [];
  if (loginLimiter) loginHandlers.push(loginLimiter);
  loginHandlers.push(async (req, res, next) => {
    try {
      const result = await authSessionService.login(res, req.body || {});
      if (!result.ok) {
        if (loginLimiter?.recordFailure && result.status === 401) {
          loginLimiter.recordFailure(req);
        }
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

  router.post('/change-password', requireAuthSession, async (req, res, next) => {
    try {
      const result = await authSessionService.changeOwnPassword(
        res,
        req.adminUser.id,
        req.body || {},
      );
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      return res.json({ ok: true, user: result.user });
    } catch (err) {
      return next(err);
    }
  });

  const forgotRequestHandlers = [];
  if (forgotRequestLimiter) forgotRequestHandlers.push(forgotRequestLimiter);
  forgotRequestHandlers.push(async (req, res, next) => {
    try {
      const result = await forgotPasswordService.requestResetOtp(req.body || {});
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      return res.json({ ok: true, message: result.message });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/forgot-password/request', ...forgotRequestHandlers);

  const forgotVerifyHandlers = [];
  if (forgotVerifyLimiter) forgotVerifyHandlers.push(forgotVerifyLimiter);
  forgotVerifyHandlers.push(async (req, res, next) => {
    try {
      const result = await forgotPasswordService.verifyResetOtp(req.body || {});
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      return res.json(result);
    } catch (err) {
      return next(err);
    }
  });
  router.post('/forgot-password/verify', ...forgotVerifyHandlers);

  const forgotResetHandlers = [];
  if (forgotResetLimiter) forgotResetHandlers.push(forgotResetLimiter);
  forgotResetHandlers.push(async (req, res, next) => {
    try {
      const result = await forgotPasswordService.completeReset(req.body || {});
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      return res.json(result);
    } catch (err) {
      return next(err);
    }
  });
  router.post('/forgot-password/reset', ...forgotResetHandlers);

  return router;
}
