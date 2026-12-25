import { Router } from 'express';
import { createRolesController } from '../controllers/rolesController.js';
import { requirePermission } from '../middleware/requirePermission.js';
import { defaultRolesRepo } from '../repositories/rolesRepository.js';
import { createAdminGuardMutexMiddleware } from '../services/permissionService.js';

export function createRolesRouter({ requireAuthSession, rolesRepo = defaultRolesRepo }) {
  const router = Router();
  const controller = createRolesController({ rolesRepo });

  router.use(requireAuthSession);
  router.use(createAdminGuardMutexMiddleware());

  router.get('/catalog', controller.getCatalog);
  router.get('/', requirePermission('roles.view'), controller.listRoles);
  router.get('/:id', requirePermission('roles.view'), controller.getRoleById);
  router.post('/', requirePermission('roles.create'), controller.createRole);
  router.put('/:id', requirePermission('roles.edit'), controller.updateRole);
  router.delete('/:id', requirePermission('roles.delete'), controller.deleteRole);

  return router;
}
