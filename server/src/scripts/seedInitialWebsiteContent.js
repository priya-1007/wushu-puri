import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { parseEnvConfig, validateRequiredEnv } from '../config/env.js';
import { seedWebsiteContent } from '../services/seedService.js';
import { buildSeedDatasets } from './buildSeedDatasets.js';

const run = async () => {
  const env = validateRequiredEnv(parseEnvConfig(), {
    requireDatabase: true,
    requireAuthSecret: false,
  });

  await connectDB(env.mongodbUri);
  try {
    const dataset = buildSeedDatasets();
    const counts = await seedWebsiteContent({ dataset });
    console.log('Website content seed complete:', JSON.stringify(counts));
  } finally {
    await mongoose.disconnect();
  }
};

run().catch((err) => {
  console.error('seedInitialWebsiteContent failed:', err.message);
  process.exit(1);
});
