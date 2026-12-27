import { Router } from 'express';
import { createAuditLogController } from '../controllers/auditLogController.js';
import { requirePlatformAdmin } from '../middleware/requirePermission.js';
import { defaultAuditLogRepo } from '../repositories/auditLogRepository.js';

export function createAuditLogsRouter({ requireAuthSession, auditRepo = defaultAuditLogRepo }) {
  const router = Router();
  const controller = createAuditLogController({ auditRepo });

  router.use(requireAuthSession, requirePlatformAdmin());
  router.get('/', controller.listLogs);

  return router;
}
