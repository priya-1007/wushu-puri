import { Router } from 'express';
import { createPublicContentService } from '../services/publicContentService.js';

export function createPublicRouter(publicContentService = createPublicContentService()) {
  const router = Router();

  const domainHandlers = {
    'site-chrome': () => publicContentService.getSiteChrome(),
    home: () => publicContentService.getHome(),
    about: () => publicContentService.getAbout(),
    news: () => publicContentService.getNews(),
    events: () => publicContentService.getEvents(),
    achievements: () => publicContentService.getAchievements(),
    dojos: () => publicContentService.getDojos(),
    gallery: () => publicContentService.getGallery(),
    contact: () => publicContentService.getContact(),
    faqs: () => publicContentService.getFaqs(),
  };

  router.get('/dojos/:slug', async (req, res, next) => {
    try {
      const result = await publicContentService.getDojoBySlug(
        String(req.params.slug || '')
          .trim()
          .toLowerCase(),
      );
      if (!result) {
        return res.status(404).json({ error: 'Dojo not found.' });
      }
      return res.json(result);
    } catch (err) {
      return next(err);
    }
  });

  router.get('/:domain', async (req, res, next) => {
    try {
      const handler = domainHandlers[req.params.domain];
      if (!handler) {
        return res.status(404).json({ error: 'Unknown public domain.' });
      }
      const payload = await handler();
      return res.json(payload);
    } catch (err) {
      return next(err);
    }
  });

  return router;
}
