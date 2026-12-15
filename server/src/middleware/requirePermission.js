import { hasPermission } from '../services/permissionService.js';

export const requirePermission = (permissionCode) => (req, res, next) => {
  if (!req.adminUser) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (!hasPermission(req.adminUser, permissionCode)) {
    return res.status(403).json({ error: 'You do not have permission to perform this action.' });
  }
  return next();
};

export const requirePlatformAdmin = () => (req, res, next) => {
  if (!req.adminUser) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (!req.adminUser.isPlatformAdmin) {
    return res.status(403).json({ error: 'Platform Admin access is required.' });
  }
  return next();
};
