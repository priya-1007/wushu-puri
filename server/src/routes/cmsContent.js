import { Router } from 'express';
import {
  createCmsController,
  shouldCreatedRecordStartHidden,
} from '../controllers/cmsController.js';
import { defaultCmsRepo } from '../repositories/cmsRepository.js';

export { shouldCreatedRecordStartHidden };

export function createCmsRouter({ requireAuthSession, cmsRepo = defaultCmsRepo }) {
  const router = Router();
  const controller = createCmsController({ cmsRepo });

  router.use(requireAuthSession);

  router.get('/one/:word', controller.getOne);
  router.put('/one/:word', controller.updateOne);

  router.get('/inboxes/:word', controller.listInbox);
  router.delete('/inboxes/:word/:id', controller.deleteInboxItem);

  router.get('/many/:word', controller.listMany);
  router.post('/many/:word', controller.createMany);
  router.put('/many/:word/:id', controller.updateMany);
  router.patch('/many/:word/:id/visibility', controller.setManyVisibility);
  router.delete('/many/:word/:id', controller.deleteMany);

  return router;
}
