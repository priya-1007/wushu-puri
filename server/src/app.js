import cors from 'cors';
import express from 'express';
import healthRouter from './routes/health.js';
import { createPublicRouter } from './routes/public.js';
import { createVisitorFormsRouters } from './routes/visitorForms.js';

/**
 * Builds the Express application with CORS, JSON body limits, and API routes.
 */
export function createApp({
  clientUrl = process.env.CLIENT_URL,
  publicContentService,
  visitorFormsRouters,
} = {}) {
  const app = express();

  app.use(
    cors({
      origin: (origin, callback) => {
        if (origin && clientUrl && origin === clientUrl) {
          return callback(null, true);
        }
        return callback(null, false);
      },
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '100kb' }));
  app.use('/api/health', healthRouter);
  app.use('/api/public', createPublicRouter(publicContentService));
  const forms = visitorFormsRouters || createVisitorFormsRouters();
  app.use('/api/enquiries', forms.enquiriesRouter);
  app.use('/api/faq-questions', forms.faqQuestionsRouter);

  app.use((err, _req, res, _next) => {
    const status = Number.isInteger(err?.statusCode) ? err.statusCode : 500;
    const message = status >= 500 ? 'Internal server error.' : err.message;
    res.status(status).json({ error: message });
  });

  return app;
}

export default createApp();
