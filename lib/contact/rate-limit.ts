/**
 * Sliding-window rate limit, in memory.
 * Limitation (documented in docs/contact-form.md): state is per server instance. On a single
 * Node server that is exact; on multi-instance/serverless hosting it is a best-effort first line,
 * with Resend's idempotency and the form token still applying.
 */
export class RateLimiter {
  private hits = new Map<string, number[]>();

  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
  ) {}

  /** Records an attempt and returns true if it is within the limit. */
  allow(key: string, now = Date.now()): boolean {
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    if (recent.length >= this.limit) {
      this.hits.set(key, recent);
      return false;
    }
    recent.push(now);
    this.hits.set(key, recent);
    if (this.hits.size > 10_000) this.prune(now);
    return true;
  }

  private prune(now: number) {
    for (const [k, v] of this.hits) if (v.every((t) => now - t >= this.windowMs)) this.hits.delete(k);
  }
}

/** 5 submissions per IP per hour. */
export const contactRateLimiter = new RateLimiter(5, 60 * 60 * 1000);
