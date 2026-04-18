import { RateLimitError } from "@/lib/errors/app-error";

type RateLimitBucket = {
  count: number;
  expiresAt: number;
};

const memoryStore = new Map<string, RateLimitBucket>();

export interface RateLimitOptions {
  key: string;
  limit: number;
  windowInMs: number;
}

export function assertRateLimit({ key, limit, windowInMs }: RateLimitOptions) {
  const now = Date.now();
  const existing = memoryStore.get(key);

  if (!existing || existing.expiresAt < now) {
    memoryStore.set(key, {
      count: 1,
      expiresAt: now + windowInMs,
    });
    return;
  }

  if (existing.count >= limit) {
    throw new RateLimitError();
  }

  existing.count += 1;
  memoryStore.set(key, existing);
}
