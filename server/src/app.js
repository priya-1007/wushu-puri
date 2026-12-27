import cors from 'cors';
import express from 'express';
import { parseEnvConfig } from './config/env.js';
import { createLoginIpThrottle } from './middleware/loginThrottle.js';
import { createRequireAuthSession } from './middleware/requireAuthSession.js';
import { defaultAuditLogRepo } from './repositories/auditLogRepository.js';
import { createAuditLogsRouter } from './routes/auditLogs.js';
import { createAuthRouter } from './routes/auth.js';
import { createCmsRouter } from './routes/cmsContent.js';
import healthRouter from './routes/health.js';
import { createPublicRouter } from './routes/public.js';
import { createRolesRouter } from './routes/roles.js';
import { createSettingsRouter } from './routes/settings.js';
import { createUploadsRouter } from './routes/uploads.js';
import { createUsersRouter } from './routes/users.js';
import { createVisitorFormsRouters } from './routes/visitorForms.js';
import { createAuditMiddleware } from './services/auditLogService.js';
import { createAuthSessionService } from './services/authSessionService.js';
import { createEmailDeliveryService } from './services/emailDeliveryService.js';
import { createForgotPasswordService } from './services/forgotPasswordService.js';
import { createOtpService } from './services/otpService.js';
import { logger } from './utils/logger.js';

/**
 * Builds the Express application with CORS, JSON body limits, and API routes.
 */
const toFieldLabel = (path = '') => {
  const leaf = String(path).split('.').pop() || 'Field';
  const words = leaf
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/_/g, ' ')
    .trim()
    .toLowerCase();
  return words ? words.replace(/^./, (c) => c.toUpperCase()) : 'Field';
};

const ensureSentence = (text) => {
  const trimmed = String(text || '').trim();
  if (!trimmed) return '';
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
};

export const formatMongooseValidationError = (err) => {
  const entries = Object.values(err?.errors || {});
  if (entries.length === 0) {
    return ensureSentence(err?.message || 'Please check the entered fields and try again.');
  }
  const sentences = entries.map((fieldErr) => {
    const msg = String(fieldErr?.message || '').trim();
    const label = toFieldLabel(fieldErr?.path);
    if (msg && !/^Path\s+`/i.test(msg) && !/is not a valid enum value for path/i.test(msg)) {
      return ensureSentence(msg);
    }
    if (fieldErr?.kind === 'required') return `${label} is required.`;
    if (fieldErr?.kind === 'maxlength') return `${label} is too long.`;
    if (fieldErr?.kind === 'minlength') return `${label} is too short.`;
    if (fieldErr?.kind === 'min') return `${label} is smaller than the allowed minimum.`;
    if (fieldErr?.kind === 'max') return `${label} is larger than the allowed maximum.`;
    if (fieldErr?.kind === 'enum') return `${label} has an unsupported option.`;
    return `${label} has an invalid value.`;
  });
  return [...new Set(sentences)].join(' ');
};

export function createApp({
  clientUrl,
  trustProxy,
  publicContentService,
  visitorFormsRouters,
  authSessionService,
  forgotPasswordService,
  loginLimiter,
  forgotRequestLimiter,
  rolesRouter,
  usersRouter,
  uploadsRouter,
  cmsRouter,
  settingsRouter,
  auditRepo = defaultAuditLogRepo,
  auditLogsRouter,
} = {}) {
  const app = express();
  const envConfig = parseEnvConfig();
  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-site');
    res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
    if (envConfig.nodeEnv === 'production') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });
  const allowedClientUrl = clientUrl ?? envConfig.clientUrl;
  const enableTrustProxy = trustProxy ?? envConfig.trustProxy;
  if (enableTrustProxy) {
    app.set('trust proxy', 1);
  }
  const authService =
    authSessionService ||
    createAuthSessionService({
      tokenSecret: envConfig.authTokenSecret,
      cookieName: envConfig.authCookieName,
      nodeEnv: envConfig.nodeEnv,
      idleMinutes: envConfig.sessionIdleMinutes,
      maxHours: envConfig.sessionMaxHours,
    });
  const requireAuthSession = createRequireAuthSession(authService);
  const requireAuthAllowPendingPassword = createRequireAuthSession(authService, {
    allowPendingPasswordChange: true,
  });

  app.use(
    cors({
      origin: (origin, callback) => {
        if (origin && allowedClientUrl && origin === allowedClientUrl) {
          return callback(null, true);
        }
        return callback(null, false);
      },
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '100kb' }));
  app.use(createAuditMiddleware({ auditRepo }));
  app.use('/api/health', healthRouter);
  app.use('/api/public', createPublicRouter(publicContentService));
  const emailDeliveryService = createEmailDeliveryService({
    resendApiKey: envConfig.resendApiKey,
    mailFrom: envConfig.mailFrom,
    nodeEnv: envConfig.nodeEnv,
  });
  const otpService = envConfig.authTokenSecret
    ? createOtpService({ secret: envConfig.authTokenSecret, emailDeliveryService })
    : undefined;
  app.use(
    '/api/auth',
    createAuthRouter({
      authSessionService: authService,
      requireAuthSession: requireAuthAllowPendingPassword,
      loginLimiter: loginLimiter || createLoginIpThrottle(),
      ...(forgotRequestLimiter ? { forgotRequestLimiter } : {}),
      forgotPasswordService:
        forgotPasswordService ||
        (otpService ? createForgotPasswordService({ otpService }) : undefined),
    }),
  );
  app.use('/api/roles', rolesRouter || createRolesRouter({ requireAuthSession }));
  app.use(
    '/api/users',
    usersRouter || createUsersRouter({ requireAuthSession, ...(otpService ? { otpService } : {}) }),
  );
  app.use('/api/uploads', uploadsRouter || createUploadsRouter({ requireAuthSession }));
  app.use('/api/cms', cmsRouter || createCmsRouter({ requireAuthSession }));
  app.use('/api/settings', settingsRouter || createSettingsRouter({ requireAuthSession }));
  app.use(
    '/api/audit-logs',
    auditLogsRouter || createAuditLogsRouter({ requireAuthSession, auditRepo }),
  );
  const forms = visitorFormsRouters || createVisitorFormsRouters();
  app.use('/api/enquiries', forms.enquiriesRouter);
  app.use('/api/faq-questions', forms.faqQuestionsRouter);

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use((err, req, res, _next) => {
    if (err?.name === 'ValidationError') {
      return res.status(400).json({ error: formatMongooseValidationError(err) });
    }
    if (err?.name === 'CastError') {
      return res.status(404).json({ error: 'Record not found.' });
    }
    if (err?.code === 11000) {
      return res.status(409).json({ error: 'A record with this unique value already exists.' });
    }
    const status = Number.isInteger(err?.statusCode) ? err.statusCode : 500;
    if (status >= 500) {
      logger.error(`[api] ${req.method} ${req.originalUrl}:`, err?.stack || err?.message || err);
    }
    if (status < 500 && String(req.headers['content-type'] || '').startsWith('multipart/')) {
      res.setHeader('Connection', 'close');
    }
    const message = status >= 500 ? 'Internal server error.' : err.message;
    return res.status(status).json({ error: message });
  });

  return app;
}

export default createApp();
