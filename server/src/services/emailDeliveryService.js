import { parseEnvConfig } from '../config/env.js';
import { logger as defaultLogger } from '../utils/logger.js';

const RESEND_API_URL = 'https://api.resend.com/emails';

/**
 * Sends OTP verification codes via Resend when configured, or logs safely in local development.
 */
export function createEmailDeliveryService(options = {}) {
  const env = parseEnvConfig();
  const {
    resendApiKey = env.resendApiKey,
    mailFrom = env.mailFrom,
    nodeEnv = env.nodeEnv,
    fetchFn = globalThis.fetch,
    logger = defaultLogger,
  } = options;
  const sendOtpEmail = async ({ to, code, purpose, expiresMinutes = 10 }) => {
    const isEmailChange = purpose === 'email_change';
    const subject = isEmailChange
      ? 'Verify your new email address — Puri District Wushu Association'
      : 'Password Reset Verification Code — Puri District Wushu Association';
    const heading = isEmailChange ? 'Email Address Verification' : 'Password Reset Verification';
    const bodyText = isEmailChange
      ? `Your verification code to confirm this new admin email address is ${code}. It expires in ${expiresMinutes} minutes.`
      : `Your password reset verification code is ${code}. It expires in ${expiresMinutes} minutes. If you did not request this, ignore this email.`;

    if (resendApiKey && mailFrom && typeof fetchFn === 'function') {
      const response = await fetchFn(RESEND_API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: mailFrom,
          to: [to],
          subject,
          text: `${heading}\n\n${bodyText}`,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        throw new Error(`Email delivery failed (${response.status}): ${detail || 'Unknown error'}`);
      }
      return { delivered: true, transport: 'resend' };
    }

    if (nodeEnv !== 'production') {
      logger.info(
        `[DEV OTP - ${purpose}] To: ${to} | Code: ${code} (expires in ${expiresMinutes}m)`,
      );
      return { delivered: true, transport: 'dev-console' };
    }

    throw new Error('Transactional email service is not configured on the server.');
  };

  return { sendOtpEmail };
}
