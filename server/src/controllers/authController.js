/**
 * Builds HTTP controllers for admin session authentication and Forgot Password OTP flows.
 */
export function createAuthController({ authSessionService, loginLimiter, forgotPasswordService }) {
  return {
    async login(req, res) {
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
    },

    async logout(req, res) {
      await authSessionService.logout(req, res);
      return res.json({ ok: true });
    },

    getCurrentUser(req, res) {
      return res.json({ user: req.adminUser });
    },

    async changeOwnPassword(req, res) {
      const result = await authSessionService.changeOwnPassword(
        res,
        req.adminUser.id,
        req.body || {},
      );
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      return res.json({ ok: true, user: result.user });
    },

    async requestResetOtp(req, res) {
      const result = await forgotPasswordService.requestResetOtp(req.body || {});
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      return res.json({ ok: true, message: result.message });
    },

    async verifyResetOtp(req, res) {
      const result = await forgotPasswordService.verifyResetOtp(req.body || {});
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      return res.json(result);
    },

    async completeReset(req, res) {
      const result = await forgotPasswordService.completeReset(req.body || {});
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      return res.json(result);
    },
  };
}
