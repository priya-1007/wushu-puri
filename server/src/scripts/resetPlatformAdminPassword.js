import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { parseEnvConfig, validateRequiredEnv } from '../config/env.js';
import { AdminUserModel } from '../models/AdminUserModel.js';
import { BCRYPT_ROUNDS, validateStrongPassword } from '../services/authSessionService.js';
import { logger } from '../utils/logger.js';

/**
 * Resets the sole protected Platform Admin password cleanly via server CLI.
 */
export async function resetPlatformAdminPassword({
  email,
  newPassword,
  userModel = AdminUserModel,
}) {
  const normalizedEmail = String(email || '')
    .trim()
    .toLowerCase();
  if (!normalizedEmail) {
    throw new Error('PLATFORM_ADMIN_EMAIL is required.');
  }

  const strengthErr = validateStrongPassword(newPassword);
  if (strengthErr) {
    throw new Error(strengthErr);
  }

  const admin = await userModel.findOne({ isPlatformAdmin: true });
  if (!admin) {
    throw new Error('No Platform Admin account found. Run npm run seed:admin first.');
  }
  if (String(admin.email).toLowerCase() !== normalizedEmail) {
    throw new Error('Provided email does not match the seeded Platform Admin account.');
  }

  const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
  await userModel.updateOne(
    { _id: admin._id },
    { $set: { passwordHash, isActive: true, disabledAt: null }, $inc: { tokenVersion: 1 } },
  );

  return { ok: true, email: admin.email };
}

const isDirectExecution = process.argv[1]?.endsWith('resetPlatformAdminPassword.js');
if (isDirectExecution) {
  const env = validateRequiredEnv(parseEnvConfig(), {
    requireDatabase: true,
    requireAuthSecret: false,
    requirePlatformAdmin: true,
  });

  const targetPassword = env.platformAdminNewPassword || env.platformAdmin.password;
  connectDB(env.mongodbUri)
    .then(() =>
      resetPlatformAdminPassword({
        email: env.platformAdmin.email,
        newPassword: targetPassword,
      }),
    )
    .then((result) => logger.info(`Platform Admin password reset for ${result.email}`))
    .catch((err) => {
      logger.error('resetPlatformAdminPassword failed:', err.message);
      process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
}
