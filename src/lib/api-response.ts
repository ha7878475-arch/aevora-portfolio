import { NextResponse } from 'next/server';

export type ApiErrorCode = 'VALIDATION_ERROR' | 'RATE_LIMITED' | 'NOT_CONFIGURED' | 'SEND_FAILED' | 'BAD_REQUEST' | 'FORBIDDEN' | 'INTERNAL_ERROR';

export type ApiSuccess = { ok: true };
export type ApiError = {
  ok: false;
  code: ApiErrorCode;
  message: string;
  errors?: Record<string, string>;
};

type ApiErrorOptions = {
  errors?: Record<string, string>;
  retryAfterSeconds?: number;
};

export function jsonOk() {
  return NextResponse.json({ ok: true } as ApiSuccess, { headers: { 'Cache-Control': 'no-store' } });
}

export function jsonError(code: ApiErrorCode, message: string, status: number, options?: ApiErrorOptions) {
  const body: ApiError = { ok: false, code, message, ...(options?.errors ? { errors: options.errors } : {}) };
  return NextResponse.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...(status === 429 ? { 'Retry-After': String(options?.retryAfterSeconds ?? 600) } : {}),
      ...(status === 405 ? { Allow: 'POST' } : {})
    }
  });
}
