/**
 * Sliding-window rate limiter kept in memory.
 *
 * Best effort on Vercel: each server instance has its own memory, so a determined sender spread
 * across instances can exceed the limit a little. It still stops the common case (one client
 * hammering the form). For a strict shared limit, swap the Map for Upstash/Vercel KV.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();

  return {
    /** True if `key` may act now; the hit is recorded only when allowed. */
    take(key: string, now = Date.now()): boolean {
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }
      recent.push(now);
      hits.set(key, recent);
      // Keep memory bounded: drop keys whose hits have all expired.
      if (hits.size > 5000) {
        for (const [k, ts] of hits) if (ts.every((t) => now - t >= windowMs)) hits.delete(k);
      }
      return true;
    },
  };
}
