import { Router } from 'express';
import { createPublicController } from '../controllers/publicController.js';
import { createPublicContentService } from '../services/publicContentService.js';

export function createPublicRouter(publicContentService = createPublicContentService()) {
  const router = Router();
  const controller = createPublicController(publicContentService);

  router.get('/dojos/:slug', controller.getDojoBySlug);
  router.get('/:domain', controller.getDomain);

  return router;
}
