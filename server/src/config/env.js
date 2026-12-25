const trimEnv = (value) => (typeof value === 'string' ? value.trim() : '');

export const EXAMPLE_AUTH_TOKEN_SECRET = 'change-this-to-a-long-random-secret-string';
export const MIN_AUTH_TOKEN_SECRET_LENGTH = 32;

const toPositiveInt = (value, fallback) => {
  const parsed = Number.parseInt(trimEnv(value), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

/**
 * Parses runtime environment configuration without forcing external secrets during unit tests.
 */
export const parseEnvConfig = (sourceEnv = process.env) => ({
  nodeEnv: trimEnv(sourceEnv.NODE_ENV) || 'development',
  port: toPositiveInt(sourceEnv.PORT, 4000),
  clientUrl: trimEnv(sourceEnv.CLIENT_URL) || 'http://localhost:5173',
  trustProxy:
    trimEnv(sourceEnv.TRUST_PROXY) === '1' ||
    trimEnv(sourceEnv.TRUST_PROXY).toLowerCase() === 'true',
  mongodbUri: trimEnv(sourceEnv.MONGODB_URI),
  authTokenSecret: trimEnv(sourceEnv.AUTH_TOKEN_SECRET),
  authCookieName: trimEnv(sourceEnv.AUTH_COOKIE_NAME) || 'pwsa_admin_session',
  sessionIdleMinutes: toPositiveInt(sourceEnv.SESSION_IDLE_MINUTES, 30),
  sessionMaxHours: toPositiveInt(sourceEnv.SESSION_MAX_HOURS, 8),
  resendApiKey: trimEnv(sourceEnv.RESEND_API_KEY),
  mailFrom: trimEnv(sourceEnv.MAIL_FROM),
  cloudinary: {
    cloudName: trimEnv(sourceEnv.CLOUDINARY_CLOUD_NAME),
    apiKey: trimEnv(sourceEnv.CLOUDINARY_API_KEY),
    apiSecret: trimEnv(sourceEnv.CLOUDINARY_API_SECRET),
    uploadFolder: trimEnv(sourceEnv.CLOUDINARY_UPLOAD_FOLDER) || 'wushu-puri',
  },
  platformAdmin: {
    email: trimEnv(sourceEnv.PLATFORM_ADMIN_EMAIL).toLowerCase(),
    password: trimEnv(sourceEnv.PLATFORM_ADMIN_PASSWORD),
  },
  platformAdminNewPassword: trimEnv(sourceEnv.PLATFORM_ADMIN_NEW_PASSWORD),
});

/**
 * Validates required keys for the active execution mode and fails with an actionable error.
 */
export const validateRequiredEnv = (
  config,
  {
    requireDatabase = true,
    requireAuthSecret = true,
    requireCloudinary = false,
    requirePlatformAdmin = false,
  } = {},
) => {
  const missing = [];

  if (requireDatabase && !config.mongodbUri) {
    missing.push('MONGODB_URI');
  }
  if (requireAuthSecret && !config.authTokenSecret) {
    missing.push('AUTH_TOKEN_SECRET');
  }
  if (requireCloudinary) {
    if (!config.cloudinary.cloudName) missing.push('CLOUDINARY_CLOUD_NAME');
    if (!config.cloudinary.apiKey) missing.push('CLOUDINARY_API_KEY');
    if (!config.cloudinary.apiSecret) missing.push('CLOUDINARY_API_SECRET');
  }
  if (requirePlatformAdmin) {
    if (!config.platformAdmin.email) missing.push('PLATFORM_ADMIN_EMAIL');
    if (!config.platformAdmin.password) missing.push('PLATFORM_ADMIN_PASSWORD');
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variable(s): ${missing.join(', ')}. Configure them in server/.env.`,
    );
  }

  if (requireAuthSecret) {
    const secret = String(config.authTokenSecret || '');
    if (secret === EXAMPLE_AUTH_TOKEN_SECRET || secret.length < MIN_AUTH_TOKEN_SECRET_LENGTH) {
      throw new Error(
        `AUTH_TOKEN_SECRET must be at least ${MIN_AUTH_TOKEN_SECRET_LENGTH} characters and cannot use the example value.`,
      );
    }
  }

  return config;
};
