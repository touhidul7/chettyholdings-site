const WINDOW_MS = 60 * 60 * 1000;
const IP_LIMIT = 10;
const EMAIL_LIMIT = 3;

type Bucket = {
  count: number;
  resetAtMs: number;
};

const ipBuckets = new Map<string, Bucket>();
const emailBuckets = new Map<string, Bucket>();

export type RateLimitResult =
  | { allowed: true }
  | { allowed: false; reason: "ip" | "email" };

export function checkRequestRateLimit(input: {
  ip: string;
  normalizedEmail: string;
}): RateLimitResult {
  const now = Date.now();

  // Light cleanup to avoid unbounded memory in long-lived dev processes.
  if (ipBuckets.size > 2000 || emailBuckets.size > 2000) {
    cleanupExpiredBuckets(ipBuckets, now);
    cleanupExpiredBuckets(emailBuckets, now);
  }

  const ipResult = touchBucket(ipBuckets, input.ip, IP_LIMIT, now);
  if (!ipResult.allowed) return { allowed: false, reason: "ip" };

  const emailResult = touchBucket(emailBuckets, input.normalizedEmail, EMAIL_LIMIT, now);
  if (!emailResult.allowed) return { allowed: false, reason: "email" };

  return { allowed: true };
}

function touchBucket(
  store: Map<string, Bucket>,
  key: string,
  limit: number,
  now: number,
): { allowed: boolean } {
  const existing = store.get(key);
  if (!existing || existing.resetAtMs <= now) {
    store.set(key, { count: 1, resetAtMs: now + WINDOW_MS });
    return { allowed: true };
  }

  if (existing.count >= limit) {
    return { allowed: false };
  }

  existing.count += 1;
  store.set(key, existing);
  return { allowed: true };
}

function cleanupExpiredBuckets(store: Map<string, Bucket>, now: number) {
  for (const [key, bucket] of store.entries()) {
    if (bucket.resetAtMs <= now) {
      store.delete(key);
    }
  }
}
