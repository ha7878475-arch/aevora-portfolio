import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/validation';

describe('contactSchema', () => {
  it('accepts a valid payload', () => {
    const valid = {
      name: 'Hasan Ali',
      email: 'hasan@example.com',
      projectType: 'AI Agent Development',
      budget: 'Under $500',
      message: 'I would like help building an AI workflow for my team.',
      website: ''
    };

    expect(contactSchema.parse(valid)).toMatchObject(valid);
    expect(contactSchema.parse({ ...valid, email: '  HASAN@example.com ' }).email).toBe('hasan@example.com');
    expect(contactSchema.parse({ ...valid, website: 'filled honeypot' }).website).toBe('filled honeypot');
  });

  it('rejects short name and invalid email', () => {
    const result = contactSchema.safeParse({
      name: 'A',
      email: 'invalid',
      projectType: 'AI Agent Development',
      message: 'Too short.'
    });

    expect(result.success).toBe(false);
  });

  it('rejects short or long messages and unknown project type', () => {
    expect(contactSchema.safeParse({
      name: 'Hasan',
      email: 'hasan@example.com',
      projectType: 'Unknown type',
      message: 'Too short.'
    }).success).toBe(false);

    const tooLong = 'x'.repeat(2001);
    expect(contactSchema.safeParse({
      name: 'Hasan',
      email: 'hasan@example.com',
      projectType: 'Workflow Automation',
      message: tooLong
    }).success).toBe(false);
  });

  it('rejects budget options that are not configured', () => {
    expect(contactSchema.safeParse({
      name: 'Hasan',
      email: 'hasan@example.com',
      projectType: 'Workflow Automation',
      budget: 'Unlimited',
      message: 'I would like help building an AI workflow for my team.'
    }).success).toBe(false);
  });
});
