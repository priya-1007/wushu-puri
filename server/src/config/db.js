import mongoose from 'mongoose';
import { logger } from '../utils/logger.js';

export async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Check server/.env');
  }
  // Collapse accidental double slashes in connection paths (e.g. ".net//db") without touching protocol "://".
  const normalizedUri = uri.trim().replace(/([^:])\/\/+/g, '$1/');
  await mongoose.connect(normalizedUri);
  logger.info(`Database connected: ${mongoose.connection.name}`);
}
