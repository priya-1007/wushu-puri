import cors from 'cors';
import express from 'express';
import healthRouter from './routes/health.js';
import { createPublicRouter } from './routes/public.js';

/**
 * Builds the Express application with CORS, JSON body limits, and API routes.
 */
export function createApp({ clientUrl = process.env.CLIENT_URL, publicContentService } = {}) {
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

  app.use((err, _req, res, _next) => {
    const status = Number.isInteger(err?.statusCode) ? err.statusCode : 500;
    const message = status >= 500 ? 'Internal server error.' : err.message;
    res.status(status).json({ error: message });
  });

  return app;
}

export default createApp();
