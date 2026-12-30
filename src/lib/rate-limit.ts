const hits = new Map<string, number[]>();

/** Rolling-window rate limiter (in-memory; fine for a single-instance site). */
export function rateLimited(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000,
  now: number = Date.now(),
): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export function resetRateLimit() {
  hits.clear();
}
