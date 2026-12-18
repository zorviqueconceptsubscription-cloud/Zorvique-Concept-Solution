/**
 * Minimal in-memory sliding-window rate limiter.
 * Good enough for a single server instance. On multi-instance / serverless
 * hosting, limits are per instance — swap for a shared store (e.g. Redis)
 * if abuse becomes a problem.
 */
const buckets = new Map();
const MAX_KEYS = 5000;

export function rateLimit(key, { limit = 5, windowMs = 15 * 60 * 1000 } = {}) {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);

  if (hits.length >= limit) {
    buckets.set(key, hits);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - hits[0])) / 1000) };
  }

  hits.push(now);
  buckets.set(key, hits);

  // Keep memory bounded: drop the oldest keys when the map grows too large.
  if (buckets.size > MAX_KEYS) {
    for (const k of buckets.keys()) {
      buckets.delete(k);
      if (buckets.size <= MAX_KEYS * 0.8) break;
    }
  }
  return { ok: true };
}
