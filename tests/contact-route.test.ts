import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/email', () => ({
  sendNotificationEmail: vi.fn(async () => ({ ok: true })),
  sendAutoReply: vi.fn(async () => ({ ok: true }))
}));

vi.mock('@/lib/rate-limit', () => ({
  rateLimit: vi.fn(async () => ({ success: true, retryAfterSeconds: 0 })),
  getClientIp: vi.fn(() => '203.0.113.10'),
  hashIdentifier: vi.fn((value: string) => value)
}));

vi.mock('@/lib/env', () => ({
  env: { NEXT_PUBLIC_SITE_URL: 'http://localhost:3000' },
  isEmailConfigured: vi.fn(() => true)
}));

import { GET, POST } from '@/app/api/contact/route';
import { sendNotificationEmail } from '@/lib/email';
import { isEmailConfigured } from '@/lib/env';
import { rateLimit } from '@/lib/rate-limit';

const validPayload = {
  name: 'Hasan Ali',
  email: 'hasan@example.com',
  projectType: 'AI Agent Development',
  budget: 'Under $500',
  message: 'I am looking for an AI workflow solution for my team and would like to learn more.'
};

function request(body: string | Record<string, unknown>, headers: HeadersInit = {}) {
  return new Request('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'http://localhost:3000',
      ...headers
    },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  });
}

describe('contact route', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(isEmailConfigured).mockReturnValue(true);
    vi.mocked(rateLimit).mockResolvedValue({ success: true, retryAfterSeconds: 0 });
    vi.mocked(sendNotificationEmail).mockResolvedValue({ ok: true });
  });

  it('sends a valid request when email is configured', async () => {
    const response = await POST(request(validPayload));
    expect(response.status).toBe(200);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(sendNotificationEmail).toHaveBeenCalledWith(expect.objectContaining({
      email: 'hasan@example.com',
      projectType: 'AI Agent Development'
    }));
  });

  it('returns field errors for invalid payloads', async () => {
    const response = await POST(request({
      name: 'A',
      email: 'bad',
      projectType: 'Unknown',
      message: 'short'
    }));
    const body = await response.json();

    expect(response.status).toBe(422);
    expect(body.errors).toMatchObject({ name: expect.any(String), email: expect.any(String), projectType: expect.any(String), message: expect.any(String) });
  });

  it('returns fake success for a filled honeypot without sending email', async () => {
    const response = await POST(request({ ...validPayload, website: 'https://spam.example' }));
    expect(response.status).toBe(200);
    expect(sendNotificationEmail).not.toHaveBeenCalled();
  });

  it('applies separate IP and email rate limits with Retry-After', async () => {
    vi.mocked(rateLimit)
      .mockResolvedValueOnce({ success: true, retryAfterSeconds: 0 })
      .mockResolvedValueOnce({ success: false, retryAfterSeconds: 120 });
    const response = await POST(request(validPayload));

    expect(response.status).toBe(429);
    expect(response.headers.get('Retry-After')).toBe('120');
    expect(rateLimit).toHaveBeenNthCalledWith(1, '203.0.113.10', 'ip');
    expect(rateLimit).toHaveBeenNthCalledWith(2, 'hasan@example.com', 'email');
  });

  it('returns 501 when email delivery is not configured', async () => {
    vi.mocked(isEmailConfigured).mockReturnValue(false);
    const response = await POST(request(validPayload));

    expect(response.status).toBe(501);
    expect((await response.json()).code).toBe('NOT_CONFIGURED');
    expect(sendNotificationEmail).not.toHaveBeenCalled();
  });

  it('returns 502 when the provider fails', async () => {
    vi.mocked(sendNotificationEmail).mockResolvedValue({ ok: false, reason: 'provider_error' });
    const response = await POST(request(validPayload));
    expect(response.status).toBe(502);
    expect((await response.json()).message).toContain('email service could not accept');
  });

  it('sanitizes header injection attempts before sending', async () => {
    await POST(request({ ...validPayload, name: 'Hasan\r\nBcc: attacker@example.com' }));
    const [sentInput] = vi.mocked(sendNotificationEmail).mock.calls[0];
    expect(sentInput.name).not.toMatch(/[\r\n]/);
    expect(sentInput.name).toContain('Bcc');
  });

  it('rejects invalid origins, content types, JSON and oversized bodies', async () => {
    const wrongOrigin = await POST(request(validPayload, { Origin: 'https://attacker.example' }));
    const wrongType = await POST(new Request('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: '{}'
    }));
    const badJson = await POST(request('{broken'));
    const tooLarge = await POST(request({ message: 'x'.repeat(11_000) }));

    expect(wrongOrigin.status).toBe(403);
    expect(wrongType.status).toBe(415);
    expect(badJson.status).toBe(400);
    expect(tooLarge.status).toBe(413);
  });

  it('returns 405 for non-POST methods', async () => {
    const response = await GET();
    expect(response.status).toBe(405);
    expect(response.headers.get('Allow')).toBe('POST');
  });

  it('accepts the production site origin when the env origin is different', async () => {
    const response = await POST(request('{broken', {
      Origin: 'https://aevora-portfolio-zeta.vercel.app'
    }));

    expect(response.status).toBe(400);
    expect((await response.json()).message).toBe('Invalid JSON payload.');
  });
});
