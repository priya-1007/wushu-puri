/**
 * Verifies the signed HttpOnly admin session cookie against live MongoDB user state.
 */
export function createRequireAuthSession(authSessionService) {
  return async (req, res, next) => {
    try {
      const sessionUser = await authSessionService.authenticateRequest(req, res);
      if (!sessionUser) {
        return res.status(401).json({ error: 'Authentication required.' });
      }
      req.adminUser = sessionUser;
      return next();
    } catch (err) {
      return next(err);
    }
  };
}
