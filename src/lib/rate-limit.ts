/**
 * Sliding-window rate limiter held in memory.
 *
 * Good for: a single Node server, local development, and basic abuse protection.
 * Limitation: serverless platforms (e.g. Vercel) run several isolated instances, so each keeps its
 * own counters. For strict global limits, swap `store` for a shared service such as Upstash Redis.
 */
export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  /** Seconds until the oldest request leaves the window (only meaningful when blocked). */
  retryAfterSeconds: number;
}

export function createRateLimiter(options: { limit: number; windowMs: number; maxTrackedKeys?: number }) {
  const { limit, windowMs, maxTrackedKeys = 5000 } = options;
  const store = new Map<string, number[]>();

  return function check(key: string, now: number = Date.now()): RateLimitResult {
    const windowStart = now - windowMs;
    const recent = (store.get(key) ?? []).filter((timestamp) => timestamp > windowStart);

    if (recent.length >= limit) {
      const oldest = recent[0] ?? now;
      store.set(key, recent);
      return { allowed: false, remaining: 0, retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)) };
    }

    recent.push(now);
    store.set(key, recent);

    // Keep memory bounded: drop the oldest-inserted keys once the map grows too large.
    if (store.size > maxTrackedKeys) {
      for (const staleKey of store.keys()) {
        store.delete(staleKey);
        if (store.size <= maxTrackedKeys) break;
      }
    }
    return { allowed: true, remaining: limit - recent.length, retryAfterSeconds: 0 };
  };
}
