import { describe, expect, it } from 'vitest';
import { escapeHtml, sanitizeMessage, sanitizeName, sanitizeSubject } from '@/lib/sanitize';

describe('contact input sanitization', () => {
  it('preserves message line breaks while removing other control characters', () => {
    expect(sanitizeMessage('  First line\r\nSecond\tline\u0000  ')).toBe('First line\nSecond line');
  });

  it('removes line breaks from header fields', () => {
    expect(sanitizeName('Hasan\r\nBcc: attacker@example.com')).toBe('HasanBcc: attacker@example.com');
    expect(sanitizeSubject('Project\r\nInjected')).toBe('ProjectInjected');
  });

  it('escapes all HTML-sensitive characters', () => {
    expect(escapeHtml(`<script a="b">&'`)).toBe('&lt;script a=&quot;b&quot;&gt;&amp;&#39;');
  });
});
