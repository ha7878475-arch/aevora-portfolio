import { escapeHtml } from '@/lib/sanitize';

export function renderContactEmailHtml(data: {
  name: string;
  email: string;
  projectType: string;
  budget?: string;
  message: string;
  receivedAt: string;
}) {
  return `
    <div style="font-family:Arial,sans-serif;background:#f6f6f8;padding:32px 0;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:18px;overflow:hidden;">
        <div style="padding:20px 24px;border-bottom:1px solid #ececf0;background:#FBFBFD;">
          <div style="font-size:12px;letter-spacing:0.15em;text-transform:uppercase;color:#6B6B76;">AEVORA</div>
        </div>
        <div style="padding:24px; color:#111114;">
          <h2 style="margin:0 0 12px; font-size:24px;">New AEVORA inquiry</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#6B6B76;width:160px;">Name</td><td>${escapeHtml(data.name)}</td></tr>
            <tr><td style="padding:8px 0;color:#6B6B76;">Email</td><td>${escapeHtml(data.email)}</td></tr>
            <tr><td style="padding:8px 0;color:#6B6B76;">Project Type</td><td>${escapeHtml(data.projectType)}</td></tr>
            <tr><td style="padding:8px 0;color:#6B6B76;">Budget</td><td>${escapeHtml(data.budget ?? 'Not provided')}</td></tr>
            <tr><td style="padding:8px 0;color:#6B6B76;vertical-align:top;">Message</td><td style="white-space:pre-wrap;">${escapeHtml(data.message).replace(/\n/g, '<br />')}</td></tr>
            <tr><td style="padding:8px 0;color:#6B6B76;">Received</td><td>${escapeHtml(data.receivedAt)}</td></tr>
          </table>
        </div>
      </div>
    </div>
  `;
}

export function renderContactEmailText(data: {
  name: string;
  email: string;
  projectType: string;
  budget?: string;
  message: string;
  receivedAt: string;
}) {
  return [
    'New AEVORA inquiry',
    '',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Project Type: ${data.projectType}`,
    `Budget: ${data.budget ?? 'Not provided'}`,
    '',
    'Message:',
    data.message,
    '',
    `Received: ${data.receivedAt}`
  ].join('\n');
}

export function renderAutoReplyHtml(name: string) {
  return `
    <div style="font-family:Arial,sans-serif;background:#f6f6f8;padding:32px 0;">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:18px;padding:32px;color:#111114;">
        <div style="font-size:12px;letter-spacing:0.15em;text-transform:uppercase;color:#6B6B76; margin-bottom:12px;">AEVORA</div>
        <h2 style="margin:0 0 12px; font-size:24px;">Thanks for reaching out</h2>
        <p style="margin:0 0 12px; color:#4b5563;">Hi ${escapeHtml(name)},</p>
        <p style="margin:0 0 12px; color:#4b5563;">Your message has been received. Hasan will reply personally when ready.</p>
      </div>
    </div>
  `;
}

export function renderAutoReplyText(name: string) {
  return `Thanks for reaching out, ${name}.\n\nYour message has been received. Hasan will reply personally when ready.`;
}
