import { describe, expect, it, vi } from 'vitest';
import { randomUUID } from 'node:crypto';

vi.mock('server-only', () => ({}));
vi.mock('@/lib/env', () => ({
  env: {},
  isUpstashConfigured: () => false
}));

import { hashIdentifier, rateLimit } from '@/lib/rate-limit';

describe('contact rate limits', () => {
  it('hashes identifiers and applies independent IP and email windows', async () => {
    const identifier = `limit-check-${randomUUID()}`;
    expect(hashIdentifier(identifier)).not.toContain(identifier);

    const ipResults = [];
    for (let attempt = 0; attempt < 6; attempt += 1) {
      ipResults.push(await rateLimit(identifier, 'ip'));
    }
    expect(ipResults.slice(0, 5).every((result) => result.success)).toBe(true);
    expect(ipResults[5]).toMatchObject({ success: false });

    const emailResults = [];
    for (let attempt = 0; attempt < 4; attempt += 1) {
      emailResults.push(await rateLimit(identifier, 'email'));
    }
    expect(emailResults.slice(0, 3).every((result) => result.success)).toBe(true);
    expect(emailResults[3]).toMatchObject({ success: false });
  });
});
