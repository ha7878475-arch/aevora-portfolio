function stripControlCharacters(value: string) {
  return Array.from(value)
    .filter((char) => {
      const code = char.charCodeAt(0);
      return !(code === 0 || (code >= 1 && code <= 31) || code === 127);
    })
    .join('');
}

export function sanitizeText(value: string) {
  return stripControlCharacters(String(value ?? ''))
    .replace(/[\r\n\t]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sanitizeName(value: string) {
  return sanitizeText(value).replace(/[|\\/<>]/g, '');
}

export function sanitizeSubject(value: string) {
  return sanitizeText(value).replace(/[\r\n]/g, ' ').slice(0, 100);
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeMessage(value: string) {
  const normalized = String(value ?? '').replace(/\r\n?/g, '\n');
  const cleaned = Array.from(normalized)
    .filter((character) => {
      const code = character.charCodeAt(0);
      return code === 10 || code === 9 || code >= 32 && code !== 127;
    })
    .join('');
  return cleaned.replace(/\t/g, ' ').trim();
}

export function toHtmlMessage(value: string) {
  return escapeHtml(value).replace(/\n/g, '<br />');
}
