import { Router } from 'express';
import { createIpRateLimiter } from '../middleware/rateLimiter.js';
import { createVisitorFormsService } from '../services/visitorFormsService.js';

export function createVisitorFormsRouters({
  visitorFormsService = createVisitorFormsService(),
  enquiryLimiter = createIpRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 }),
  questionLimiter = createIpRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 }),
} = {}) {
  const enquiriesRouter = Router();
  enquiriesRouter.post('/', enquiryLimiter, async (req, res, next) => {
    try {
      const result = await visitorFormsService.submitEnquiry(req.body);
      return res.status(result.status).json(result.payload);
    } catch (err) {
      return next(err);
    }
  });

  const faqQuestionsRouter = Router();
  faqQuestionsRouter.post('/', questionLimiter, async (req, res, next) => {
    try {
      const result = await visitorFormsService.submitFaqQuestion(req.body);
      return res.status(result.status).json(result.payload);
    } catch (err) {
      return next(err);
    }
  });

  return { enquiriesRouter, faqQuestionsRouter };
}
