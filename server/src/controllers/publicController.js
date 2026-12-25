/**
 * Builds HTTP controllers for public website domain payloads and visitor submissions.
 */
export function createPublicController(publicContentService) {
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

  return {
    async getDojoBySlug(req, res) {
      const result = await publicContentService.getDojoBySlug(
        String(req.params.slug || '')
          .trim()
          .toLowerCase(),
      );
      if (!result) {
        return res.status(404).json({ error: 'Dojo not found.' });
      }
      return res.json(result);
    },

    async getDomain(req, res) {
      const handler = domainHandlers[req.params.domain];
      if (!handler) {
        return res.status(404).json({ error: 'Unknown public domain.' });
      }
      const payload = await handler();
      return res.json(payload);
    },
  };
}

/**
 * Builds HTTP controllers for visitor enquiry and FAQ question form submissions.
 */
export function createVisitorFormsController(visitorFormsService) {
  return {
    async submitEnquiry(req, res) {
      const result = await visitorFormsService.submitEnquiry(req.body);
      return res.status(result.status).json(result.payload);
    },

    async submitFaqQuestion(req, res) {
      const result = await visitorFormsService.submitFaqQuestion(req.body);
      return res.status(result.status).json(result.payload);
    },
  };
}
