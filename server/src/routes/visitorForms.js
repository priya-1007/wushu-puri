import { Router } from 'express';
import { createVisitorFormsController } from '../controllers/publicController.js';
import { createIpRateLimiter } from '../middleware/rateLimiter.js';
import { createVisitorFormsService } from '../services/visitorFormsService.js';

export function createVisitorFormsRouters({
  visitorFormsService = createVisitorFormsService(),
  enquiryLimiter = createIpRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 }),
  questionLimiter = createIpRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 }),
} = {}) {
  const controller = createVisitorFormsController(visitorFormsService);

  const enquiriesRouter = Router();
  enquiriesRouter.post('/', enquiryLimiter, controller.submitEnquiry);

  const faqQuestionsRouter = Router();
  faqQuestionsRouter.post('/', questionLimiter, controller.submitFaqQuestion);

  return { enquiriesRouter, faqQuestionsRouter };
}
