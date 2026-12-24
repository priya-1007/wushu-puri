/**
 * Verifies the signed HttpOnly admin session cookie against live MongoDB user state.
 */
export function createRequireAuthSession(
  authSessionService,
  { allowPendingPasswordChange = false } = {},
) {
  return async (req, res, next) => {
    try {
      const sessionUser = await authSessionService.authenticateRequest(req, res);
      if (!sessionUser) {
        return res.status(401).json({ error: 'Authentication required.' });
      }
      if (!allowPendingPasswordChange && sessionUser.mustChangePassword) {
        return res.status(403).json({
          code: 'PASSWORD_CHANGE_REQUIRED',
          error: 'You must change your temporary password before accessing this resource.',
        });
      }
      req.adminUser = sessionUser;
      return next();
    } catch (err) {
      return next(err);
    }
  };
}
