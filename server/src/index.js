import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import { parseEnvConfig, validateRequiredEnv } from './config/env.js';

try {
  const env = validateRequiredEnv(parseEnvConfig());
  await connectDB(env.mongodbUri);
  app.listen(env.port, () => {
    console.log(`Server running on http://localhost:${env.port}`);
  });
} catch (err) {
  console.error('Server startup failed:', err.message);
  process.exit(1);
}
