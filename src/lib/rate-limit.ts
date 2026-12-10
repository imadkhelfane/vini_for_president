interface RateLimitEntry {
  timestamps: number[];
}

const store = new Map<string, RateLimitEntry>();

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/**
 * Simple in-memory sliding-window rate limiter per client IP.
 * Suitable for protecting the ideas endpoint against burst spam.
 */
export function checkRateLimit(identifier: string): RateLimitResult {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  const entry = store.get(identifier) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => ts > windowStart);

  if (entry.timestamps.length >= MAX_REQUESTS) {
    const oldest = entry.timestamps[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + WINDOW_MS - now) / 1000)
    );
    store.set(identifier, entry);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  entry.timestamps.push(now);
  store.set(identifier, entry);

  // Opportunistic cleanup to keep memory bounded
  if (store.size > 1000) {
    for (const [key, val] of store.entries()) {
      const active = val.timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        store.delete(key);
      }
    }
  }

  return {
    allowed: true,
    remaining: MAX_REQUESTS - entry.timestamps.length,
    retryAfterSeconds: 0,
  };
}
