import { beforeEach, describe, expect, it, vi } from 'vitest';

const { mockSend } = vi.hoisted(() => ({ mockSend: vi.fn() }));

vi.mock('server-only', () => ({}));
vi.mock('resend', () => ({
  Resend: vi.fn().mockImplementation(() => ({ emails: { send: mockSend } }))
}));
vi.mock('@/lib/env', () => ({
  env: {
    RESEND_API_KEY: 'test-key',
    CONTACT_TO_EMAIL: 'owner@example.com',
    CONTACT_FROM_EMAIL: 'onboarding@resend.dev',
    CONTACT_AUTOREPLY: 'false'
  },
  isEmailConfigured: () => true
}));

import { sendNotificationEmail } from '@/lib/email';

describe('contact email delivery', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('sends a sanitized notification with Reply-To and escaped HTML', async () => {
    mockSend.mockResolvedValue({ data: { id: 'email-id' }, error: null });
    const result = await sendNotificationEmail({
      name: 'Hasan Ali',
      email: 'hasan@example.com',
      projectType: 'AI Agent Development',
      message: 'First line\n<script>alert("x")</script>'
    });

    expect(result).toEqual({ ok: true });
    expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({
      replyTo: 'hasan@example.com',
      to: 'owner@example.com',
      from: 'onboarding@resend.dev',
      text: expect.stringContaining('First line\n<script>'),
      html: expect.stringContaining('&lt;script&gt;')
    }));
    const payload = mockSend.mock.calls[0][0] as { subject: string };
    expect(payload.subject).not.toMatch(/[\r\n]/);
  });

  it('does not report success when the provider returns an error', async () => {
    mockSend.mockResolvedValue({ data: null, error: { name: 'validation_error', message: 'private details' } });
    await expect(sendNotificationEmail({
      name: 'Hasan Ali',
      email: 'hasan@example.com',
      projectType: 'AI Agent Development',
      message: 'This is a test message with enough characters.'
    })).resolves.toEqual({ ok: false, reason: 'provider_error' });
  });

  it('does not report success without a Resend message ID', async () => {
    mockSend.mockResolvedValue({ data: null, error: null });
    await expect(sendNotificationEmail({
      name: 'Hasan Ali',
      email: 'hasan@example.com',
      projectType: 'AI Agent Development',
      message: 'This is a test message with enough characters.'
    })).resolves.toEqual({ ok: false, reason: 'provider_error' });
  });
});
