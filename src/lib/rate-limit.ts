import 'server-only';

import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { createHash } from 'node:crypto';
import { env, isUpstashConfigured } from '@/lib/env';

type RateLimitScope = 'ip' | 'email';
type LimitConfig = { limit: number; windowMs: number; window: '10 m' | '1 h' };

const configs: Record<RateLimitScope, LimitConfig> = {
  ip: { limit: 5, windowMs: 10 * 60 * 1000, window: '10 m' },
  email: { limit: 3, windowMs: 60 * 60 * 1000, window: '1 h' }
};
const memory = new Map<string, number[]>();
const upstashLimiters = new Map<RateLimitScope, Ratelimit>();
let requestCount = 0;
let redis: Redis | undefined;

export function hashIdentifier(value: string) {
  return createHash('sha256').update(`aevora-static-salt:${value}`).digest('hex');
}

function getUpstashLimiter(scope: RateLimitScope) {
  if (!isUpstashConfigured()) return undefined;
  if (!redis) {
    const url = env.UPSTASH_REDIS_REST_URL;
    const token = env.UPSTASH_REDIS_REST_TOKEN;
    if (!url || !token) throw new Error('Upstash configuration is incomplete.');
    redis = new Redis({ url, token });
  }
  const existing = upstashLimiters.get(scope);
  if (existing) return existing;

  const config = configs[scope];
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(config.limit, config.window),
    prefix: `aevora:contact:${scope}`
  });
  upstashLimiters.set(scope, limiter);
  return limiter;
}

export async function rateLimit(
  identifier: string,
  scope: RateLimitScope = 'ip'
): Promise<{ success: boolean; retryAfterSeconds: number }> {
  const key = hashIdentifier(identifier);
  const config = configs[scope];
  const limiter = getUpstashLimiter(scope);

  if (limiter) {
    const result = await limiter.limit(key);
    return {
      success: result.success,
      retryAfterSeconds: result.success ? 0 : Math.max(1, Math.ceil((result.reset - Date.now()) / 1000))
    };
  }

  const now = Date.now();
  const storageKey = `${scope}:${key}`;
  const liveTimestamps = (memory.get(storageKey) ?? []).filter((timestamp) => timestamp > now - config.windowMs);
  if (liveTimestamps.length >= config.limit) {
    const retryAfterSeconds = Math.max(1, Math.ceil((liveTimestamps[0] + config.windowMs - now) / 1000));
    memory.set(storageKey, liveTimestamps);
    return { success: false, retryAfterSeconds };
  }

  liveTimestamps.push(now);
  memory.set(storageKey, liveTimestamps);
  requestCount += 1;
  if (requestCount % 100 === 0) {
    const retentionMs = Math.max(configs.ip.windowMs, configs.email.windowMs);
    for (const [storedKey, timestamps] of memory) {
      const retained = timestamps.filter((timestamp) => timestamp > now - retentionMs);
      if (retained.length) memory.set(storedKey, retained);
      else memory.delete(storedKey);
    }
  }

  // In-memory limiting is per-instance and best-effort on serverless deployments.
  return { success: true, retryAfterSeconds: 0 };
}

export function getClientIp(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  return forwarded?.split(',')[0]?.trim() || realIp?.trim() || 'unknown';
}
