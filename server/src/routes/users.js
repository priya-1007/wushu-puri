import { Router } from 'express';
import { createUsersController } from '../controllers/usersController.js';
import { requirePermission } from '../middleware/requirePermission.js';
import { defaultUsersRepo } from '../repositories/usersRepository.js';
import { createOtpService } from '../services/otpService.js';
import { createAdminGuardMutexMiddleware } from '../services/permissionService.js';

export function createUsersRouter({
  requireAuthSession,
  usersRepo = defaultUsersRepo,
  otpService = createOtpService(),
}) {
  const router = Router();
  const controller = createUsersController({ usersRepo, otpService });

  router.use(requireAuthSession);
  // Register email-change/request before the mutation mutex so slow email delivery never stalls user/role writes.
  router.post('/:id/email-change/request', controller.requestEmailChange);
  router.use(createAdminGuardMutexMiddleware());

  router.get('/', requirePermission('users.view'), controller.listUsers);
  router.post('/', requirePermission('users.create'), controller.createUser);
  router.put('/:id', requirePermission('users.edit'), controller.updateUser);
  router.patch('/:id/reset-password', requirePermission('users.edit'), controller.resetPassword);
  router.patch('/:id/visibility', requirePermission('users.hide'), controller.toggleVisibility);
  router.delete('/:id', requirePermission('users.delete'), controller.deleteUser);
  router.post('/:id/email-change/verify', controller.verifyEmailChange);

  return router;
}
