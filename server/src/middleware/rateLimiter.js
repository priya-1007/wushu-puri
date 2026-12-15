/**
 * Sliding-window per-IP rate limiter for public form submissions and auth attempts.
 */
export function createIpRateLimiter({
  maxRequests = 5,
  windowMs = 15 * 60 * 1000,
  nowFn = () => Date.now(),
  errorMessage = 'Too many submissions from this IP. Please try again later.',
} = {}) {
  const buckets = new Map();

  const prune = (timestamps, cutoff) => timestamps.filter((ts) => ts > cutoff);

  const middleware = (req, res, next) => {
    const now = nowFn();
    const ipKey = String(req.ip || req.socket?.remoteAddress || 'unknown');
    const cutoff = now - windowMs;
    const recent = prune(buckets.get(ipKey) || [], cutoff);

    if (recent.length >= maxRequests) {
      const retryAfterSeconds = Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000));
      res.set('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({
        error: errorMessage,
        errors: { form: errorMessage },
      });
    }

    recent.push(now);
    buckets.set(ipKey, recent);
    return next();
  };

  middleware.reset = () => buckets.clear();
  return middleware;
}
