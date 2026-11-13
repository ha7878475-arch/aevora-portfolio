import 'server-only';

import { z } from 'zod';

const optionalUrl = z.preprocess(
  (value) => value === '' ? undefined : value,
  z.string().trim().url().optional()
);

const envSchema = z.object({
  RESEND_API_KEY: z.string().trim().optional(),
  CONTACT_TO_EMAIL: z.string().trim().optional(),
  CONTACT_FROM_EMAIL: z.string().trim().optional(),
  NEXT_PUBLIC_SITE_URL: optionalUrl,
  UPSTASH_REDIS_REST_URL: optionalUrl,
  UPSTASH_REDIS_REST_TOKEN: z.string().trim().optional(),
  CONTACT_AUTOREPLY: z.enum(['true', 'false']).optional().default('false')
});

export const env = envSchema.parse(process.env);

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function emailAddress(value: string) {
  const displayNameAddress = value.match(/<([^<>]+)>/);
  return displayNameAddress?.[1]?.trim() ?? value.trim();
}

export function isEmailConfigured() {
  return Boolean(
    env.RESEND_API_KEY &&
      env.RESEND_API_KEY.trim() &&
      env.CONTACT_TO_EMAIL &&
      env.CONTACT_TO_EMAIL.trim() &&
      env.CONTACT_FROM_EMAIL &&
      env.CONTACT_FROM_EMAIL.trim() &&
      emailRegex.test(env.CONTACT_TO_EMAIL.trim()) &&
      emailRegex.test(emailAddress(env.CONTACT_FROM_EMAIL))
  );
}

export function isUpstashConfigured() {
  return Boolean(env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN);
}
