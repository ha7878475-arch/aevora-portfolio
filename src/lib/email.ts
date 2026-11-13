import 'server-only';

import { Resend } from 'resend';
import { env, isEmailConfigured } from '@/lib/env';
import { renderAutoReplyHtml, renderAutoReplyText, renderContactEmailHtml, renderContactEmailText } from '@/lib/email-templates';
import { logger } from '@/lib/logger';
import { sanitizeSubject } from '@/lib/sanitize';

let resendClient: Resend | null = null;

function getResendClient() {
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;
  resendClient ??= new Resend(apiKey);
  return resendClient;
}

async function withTimeout<T>(promise: Promise<T>) {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timeout = setTimeout(() => reject(new Error('Email request timed out.')), 10_000);
      })
    ]);
  } finally {
    if (timeout) clearTimeout(timeout);
  }
}

function providerErrorCode(error: unknown) {
  if (typeof error === 'object' && error !== null && 'name' in error && typeof error.name === 'string') {
    return error.name.slice(0, 60);
  }
  return 'provider_error';
}

export async function sendNotificationEmail(input: {
  name: string;
  email: string;
  projectType: string;
  budget?: string;
  message: string;
}) {
  const from = env.CONTACT_FROM_EMAIL;
  const to = env.CONTACT_TO_EMAIL;
  if (!isEmailConfigured() || !from || !to) {
    return { ok: false as const, reason: 'not_configured' as const };
  }

  const client = getResendClient();
  if (!client) return { ok: false as const, reason: 'not_configured' as const };

  const receivedAt = new Date().toISOString();
  const subject = `New AEVORA inquiry — ${sanitizeSubject(input.projectType)} from ${sanitizeSubject(input.name)}`.slice(0, 100);

  try {
    const result = await withTimeout(client.emails.send({
      from,
      to,
      replyTo: input.email,
      subject,
      text: renderContactEmailText({ ...input, receivedAt }),
      html: renderContactEmailHtml({ ...input, receivedAt }),
      tags: [{ name: 'category', value: 'contact-form' }]
    }));

    if (result.error || !result.data?.id) {
      logger('error', 'email_send_failed', {
        providerErrorCode: result.error ? providerErrorCode(result.error) : 'missing_message_id'
      });
      return { ok: false as const, reason: 'provider_error' as const };
    }

    return { ok: true as const };
  } catch (error) {
    logger('error', 'email_send_failed', { providerErrorCode: providerErrorCode(error) });
    return { ok: false as const, reason: 'provider_error' as const };
  }
}

export async function sendAutoReply(input: { name: string; email: string }) {
  if (env.CONTACT_AUTOREPLY !== 'true') return { ok: true as const };
  const from = env.CONTACT_FROM_EMAIL;
  const client = getResendClient();
  if (!from || !client) return { ok: false as const, reason: 'not_configured' as const };

  try {
    const result = await withTimeout(client.emails.send({
      from,
      to: input.email,
      subject: 'Thanks for reaching out',
      text: renderAutoReplyText(input.name),
      html: renderAutoReplyHtml(input.name)
    }));
    if (result.error || !result.data?.id) {
      logger('warn', 'auto_reply_failed', {
        providerErrorCode: result.error ? providerErrorCode(result.error) : 'missing_message_id'
      });
      return { ok: false as const, reason: 'provider_error' as const };
    }
    return { ok: true as const };
  } catch (error) {
    logger('warn', 'auto_reply_failed', { providerErrorCode: providerErrorCode(error) });
    return { ok: false as const, reason: 'provider_error' as const };
  }
}
