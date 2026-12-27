/**
 * Login progressive throttle & lockout guard:
 * - Tracks failed attempts per (IP + account) and higher-ceiling per-IP bursts so a
 *   stranger attacking another email cannot lock legitimate admins out on the same IP.
 * - Also counts wrong passwords per account across IPs to slow down targeted brute force.
 */
export function createLoginIpThrottle({
  maxFailedBeforeLock = 5,
  maxIpFailures = 25,
  windowMs = 15 * 60 * 1000,
  maxKeys = 10_000,
  nowFn = () => Date.now(),
  delayFn = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  maxDelayMs = 2000,
} = {}) {
  const attemptsByIpEmail = new Map();
  const attemptsByIp = new Map();
  const attemptsByAccount = new Map();

  const pruneRecent = (store, key, now) => {
    const cutoff = now - windowMs;
    const recent = (store.get(key) || []).filter((ts) => ts > cutoff);
    if (recent.length > 0) store.set(key, recent);
    else store.delete(key);
    return recent;
  };

  const setBounded = (store, key, value, now) => {
    if (!store.has(key) && store.size >= maxKeys) {
      const cutoff = now - windowMs;
      for (const [entryKey, list] of store) {
        const recent = list.filter((ts) => ts > cutoff);
        if (recent.length > 0) store.set(entryKey, recent);
        else store.delete(entryKey);
      }
      while (store.size >= maxKeys) {
        const oldestKey = store.keys().next().value;
        if (oldestKey === undefined) break;
        store.delete(oldestKey);
      }
    }
    store.set(key, value);
  };

  const extractKeys = (req) => {
    const ipKey = String(req.ip || req.socket?.remoteAddress || 'unknown');
    const emailKey = String(req.body?.email || '')
      .trim()
      .toLowerCase();
    const pairKey = `${ipKey}::${emailKey || '_none_'}`;
    return { ipKey, emailKey, pairKey };
  };

  const middleware = async (req, res, next) => {
    const { ipKey, emailKey, pairKey } = extractKeys(req);
    const now = nowFn();
    const pairRecent = pruneRecent(attemptsByIpEmail, pairKey, now);
    const ipRecent = pruneRecent(attemptsByIp, ipKey, now);
    const accountRecent = emailKey ? pruneRecent(attemptsByAccount, emailKey, now) : [];

    if (pairRecent.length >= maxFailedBeforeLock || ipRecent.length >= maxIpFailures) {
      const oldest = pairRecent.length >= maxFailedBeforeLock ? pairRecent[0] : ipRecent[0];
      const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
      res.set('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({
        error: 'Too many failed login attempts. Please try again later.',
      });
    }

    const slowCount = Math.max(pairRecent.length, accountRecent.length);
    if (slowCount > 0) {
      const backoffMs = Math.min(maxDelayMs, slowCount * 250);
      await delayFn(backoffMs);
    }

    return next();
  };

  middleware.recordFailure = (req) => {
    const { ipKey, emailKey, pairKey } = extractKeys(req);
    const now = nowFn();

    const pairRecent = pruneRecent(attemptsByIpEmail, pairKey, now);
    pairRecent.push(now);
    setBounded(attemptsByIpEmail, pairKey, pairRecent, now);

    const ipRecent = pruneRecent(attemptsByIp, ipKey, now);
    ipRecent.push(now);
    setBounded(attemptsByIp, ipKey, ipRecent, now);

    if (emailKey) {
      const accountRecent = pruneRecent(attemptsByAccount, emailKey, now);
      accountRecent.push(now);
      setBounded(attemptsByAccount, emailKey, accountRecent, now);
    }
  };

  middleware.resetForIp = (req) => {
    const { emailKey, pairKey } = extractKeys(req);
    attemptsByIpEmail.delete(pairKey);
    if (emailKey) {
      attemptsByAccount.delete(emailKey);
    }
  };

  middleware.getAccountFailureCount = (email) =>
    pruneRecent(
      attemptsByAccount,
      String(email || '')
        .trim()
        .toLowerCase(),
      nowFn(),
    ).length;

  middleware.resetAll = () => {
    attemptsByIpEmail.clear();
    attemptsByIp.clear();
    attemptsByAccount.clear();
  };

  return middleware;
}
