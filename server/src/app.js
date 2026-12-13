import cors from 'cors';
import express from 'express';
import healthRouter from './routes/health.js';

/**
 * Builds the Express application with CORS, JSON body limits, and API routes.
 */
export function createApp({ clientUrl = process.env.CLIENT_URL } = {}) {
  const app = express();

  app.use(
    cors({
      origin: (origin, callback) => {
        if (origin && clientUrl && origin === clientUrl) {
          return callback(null, true);
        }
        return callback(null, false);
      },
    }),
  );
  app.use(express.json({ limit: '100kb' }));
  app.use('/api/health', healthRouter);

  return app;
}

export default createApp();
