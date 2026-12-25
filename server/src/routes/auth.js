import { Router } from 'express';
import { createAuthController } from '../controllers/authController.js';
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
  const controller = createAuthController({
    authSessionService,
    loginLimiter,
    forgotPasswordService,
  });

  router.post('/login', ...(loginLimiter ? [loginLimiter] : []), controller.login);
  router.post('/logout', controller.logout);
  router.get('/me', requireAuthSession, controller.getCurrentUser);
  router.post('/change-password', requireAuthSession, controller.changeOwnPassword);

  router.post(
    '/forgot-password/request',
    ...(forgotRequestLimiter ? [forgotRequestLimiter] : []),
    controller.requestResetOtp,
  );
  router.post(
    '/forgot-password/verify',
    ...(forgotVerifyLimiter ? [forgotVerifyLimiter] : []),
    controller.verifyResetOtp,
  );
  router.post(
    '/forgot-password/reset',
    ...(forgotResetLimiter ? [forgotResetLimiter] : []),
    controller.completeReset,
  );

  return router;
}
