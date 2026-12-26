import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { parseEnvConfig, validateRequiredEnv } from '../config/env.js';
import { seedPlatformAdminAccount } from '../services/seedService.js';
import { logger } from '../utils/logger.js';

const run = async () => {
  const env = validateRequiredEnv(parseEnvConfig(), {
    requireDatabase: true,
    requireAuthSecret: false,
    requirePlatformAdmin: true,
  });

  await connectDB(env.mongodbUri);
  try {
    const result = await seedPlatformAdminAccount({
      email: env.platformAdmin.email,
      password: env.platformAdmin.password,
    });
    logger.info(
      result.created
        ? `Platform Admin created for ${result.email}`
        : `Platform Admin already exists for ${result.email} (no changes made)`,
    );
  } finally {
    await mongoose.disconnect();
  }
};

run().catch((err) => {
  logger.error('seedPlatformAdmin failed:', err.message);
  process.exit(1);
});
