import { env, isEmailConfigured } from '@/lib/env';
import { jsonError, jsonOk } from '@/lib/api-response';
import { getClientIp, hashIdentifier, rateLimit } from '@/lib/rate-limit';
import { contactSchema, formatZodErrors } from '@/lib/validation';
import { sanitizeMessage, sanitizeName, sanitizeText } from '@/lib/sanitize';
import { sendAutoReply, sendNotificationEmail } from '@/lib/email';
import { logger } from '@/lib/logger';
import { site } from '@/data/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_SIZE = 10 * 1024;
const allowedLocalOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function methodNotAllowed() {
  return jsonError('BAD_REQUEST', 'Method not allowed.', 405);
}

export async function POST(request: Request) {
  const requestId = request.headers.get('x-request-id') ?? undefined;
  try {
    const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
    if (contentType !== 'application/json') {
      return jsonError('BAD_REQUEST', 'Request must be sent as JSON.', 415);
    }

    const origin = request.headers.get('origin');
    if (origin) {
      const configuredOrigin = new URL(env.NEXT_PUBLIC_SITE_URL ?? site.url).origin;
      const allowedOrigins = new Set([configuredOrigin, new URL(site.url).origin]);
      if (process.env.NODE_ENV === 'development') {
        allowedLocalOrigins.forEach((localOrigin) => allowedOrigins.add(localOrigin));
      }
      if (!allowedOrigins.has(origin)) {
        return jsonError('FORBIDDEN', 'Origin not allowed.', 403);
      }
    }

    const text = await request.text();
    if (new TextEncoder().encode(text).byteLength > MAX_BODY_SIZE) {
      return jsonError('BAD_REQUEST', 'Payload is too large.', 413);
    }

    let body: unknown;
    try {
      body = JSON.parse(text || '{}');
    } catch {
      return jsonError('BAD_REQUEST', 'Invalid JSON payload.', 400);
    }
    if (!isRecord(body)) {
      return jsonError('BAD_REQUEST', 'Payload must be a JSON object.', 400);
    }

    if (typeof body.website === 'string' && body.website.trim() !== '') {
      logger('info', 'honeypot_triggered', {
        ipHash: hashIdentifier(getClientIp(request)),
        projectType: typeof body.projectType === 'string' ? body.projectType : undefined,
        requestId
      });
      return jsonOk();
    }

    const ip = getClientIp(request);
    const ipLimit = await rateLimit(ip, 'ip');
    if (!ipLimit.success) {
      return jsonError('RATE_LIMITED', 'Too many requests. Please try again later.', 429, {
        retryAfterSeconds: ipLimit.retryAfterSeconds
      });
    }

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const emailLimit = await rateLimit(email || 'unknown-email', 'email');
    if (!emailLimit.success) {
      return jsonError('RATE_LIMITED', 'Too many requests from this email. Please try again later.', 429, {
        retryAfterSeconds: emailLimit.retryAfterSeconds
      });
    }

    const parsed = contactSchema.safeParse({
      name: typeof body.name === 'string' ? body.name : '',
      email,
      projectType: typeof body.projectType === 'string' ? body.projectType : '',
      budget: typeof body.budget === 'string' ? body.budget : '',
      message: typeof body.message === 'string' ? body.message : '',
      website: typeof body.website === 'string' ? body.website : ''
    });

    if (!parsed.success) {
      return jsonError('VALIDATION_ERROR', 'Please correct the highlighted fields.', 422, {
        errors: formatZodErrors(parsed.error)
      });
    }

    const userInput = {
      name: sanitizeName(parsed.data.name),
      email: sanitizeText(parsed.data.email).toLowerCase(),
      projectType: sanitizeText(parsed.data.projectType),
      budget: parsed.data.budget ? sanitizeText(parsed.data.budget) : undefined,
      message: sanitizeMessage(parsed.data.message)
    };

    if (!isEmailConfigured()) {
      return jsonError('NOT_CONFIGURED', "Direct sending isn't set up yet. Please use the email fallback.", 501);
    }

    const notification = await sendNotificationEmail(userInput);
    if (!notification.ok) {
      logger('error', 'contact_send_failed', {
        providerErrorCode: notification.reason,
        projectType: userInput.projectType,
        requestId
      });
      return jsonError('SEND_FAILED', 'The email service could not accept your message. Please try again or email directly.', 502);
    }

    await sendAutoReply({ name: userInput.name, email: userInput.email });
    return jsonOk();
  } catch (error) {
    logger('error', 'contact_route_exception', {
      status: 500,
      providerErrorCode: error instanceof Error ? error.name : 'unknown',
      requestId
    });
    return jsonError('INTERNAL_ERROR', 'Something went wrong. Please try again later.', 500);
  }
}

export async function GET() {
  return methodNotAllowed();
}

export async function PUT() {
  return methodNotAllowed();
}

export async function PATCH() {
  return methodNotAllowed();
}

export async function DELETE() {
  return methodNotAllowed();
}

export async function OPTIONS() {
  return methodNotAllowed();
}

export async function HEAD() {
  return methodNotAllowed();
}
