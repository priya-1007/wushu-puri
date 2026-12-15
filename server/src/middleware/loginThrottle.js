/**
 * Per-IP progressive login throttle & lockout guard after 5 failed attempts in 15 minutes (?17).
 * Keyed solely by IP (never globally locking out the Platform Admin email across unrelated IPs).
 */
export function createLoginIpThrottle({
  maxFailedBeforeLock = 5,
  windowMs = 15 * 60 * 1000,
  nowFn = () => Date.now(),
  delayFn = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  maxDelayMs = 2000,
} = {}) {
  const attemptsByIp = new Map();

  const getRecentFailures = (ipKey, now) => {
    const cutoff = now - windowMs;
    const recent = (attemptsByIp.get(ipKey) || []).filter((ts) => ts > cutoff);
    if (recent.length > 0) attemptsByIp.set(ipKey, recent);
    else attemptsByIp.delete(ipKey);
    return recent;
  };

  const middleware = async (req, res, next) => {
    const ipKey = String(req.ip || req.socket?.remoteAddress || 'unknown');
    const now = nowFn();
    const recent = getRecentFailures(ipKey, now);

    if (recent.length >= maxFailedBeforeLock) {
      const retryAfterSeconds = Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000));
      res.set('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({
        error: 'Too many failed login attempts from this IP. Please try again later.',
      });
    }

    if (recent.length > 0) {
      const backoffMs = Math.min(maxDelayMs, recent.length * 250);
      await delayFn(backoffMs);
    }

    return next();
  };

  middleware.recordFailure = (req) => {
    const ipKey = String(req.ip || req.socket?.remoteAddress || 'unknown');
    const now = nowFn();
    const recent = getRecentFailures(ipKey, now);
    recent.push(now);
    attemptsByIp.set(ipKey, recent);
  };

  middleware.resetForIp = (req) => {
    const ipKey = String(req.ip || req.socket?.remoteAddress || 'unknown');
    attemptsByIp.delete(ipKey);
  };

  middleware.resetAll = () => attemptsByIp.clear();

  return middleware;
}
