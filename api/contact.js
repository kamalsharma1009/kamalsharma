const RESEND_API_URL = 'https://api.resend.com/emails';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_CATEGORIES = new Set([
  'Job Opportunity',
  'Freelance Project',
  'Collaboration',
  'Technical Discussion',
  'Other',
]);

// Best-effort per-instance sliding-window rate limiter (5 requests / 15 min per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateStore = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateStore.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateStore.set(ip, timestamps);
  return false;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildOwnerEmailHtml({ name, email, category, subject, message, timestamp }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCategory = escapeHtml(category);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');
  const safeTime = escapeHtml(timestamp);

  return `
<!doctype html>
<html>
  <body style="margin:0;padding:24px;background-color:#080606;color:#F4F0ED;font-family:Arial,Helvetica,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background-color:#100809;border:1px solid #350609;">
      <tr>
        <td style="padding:22px 26px;border-bottom:2px solid #B51220;">
          <div style="font-size:11px;letter-spacing:2px;color:#E31B2D;text-transform:uppercase;font-weight:bold;">
            OPERATION KS // PORTFOLIO INQUIRY
          </div>
          <h1 style="margin:8px 0 0;font-size:22px;color:#F4F0ED;letter-spacing:0.5px;">
            ${safeSubject}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:22px 26px;">
          <table width="100%" cellpadding="6" cellspacing="0" style="font-size:13px;color:#E8DDC6;border-collapse:collapse;">
            <tr>
              <td style="width:140px;color:#8A8181;text-transform:uppercase;font-size:11px;">Visitor Name</td>
              <td style="color:#F4F0ED;font-weight:bold;">${safeName}</td>
            </tr>
            <tr>
              <td style="color:#8A8181;text-transform:uppercase;font-size:11px;">Visitor Email</td>
              <td><a href="mailto:${safeEmail}" style="color:#E31B2D;text-decoration:none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="color:#8A8181;text-transform:uppercase;font-size:11px;">Category</td>
              <td style="color:#E8DDC6;">${safeCategory}</td>
            </tr>
            <tr>
              <td style="color:#8A8181;text-transform:uppercase;font-size:11px;">Timestamp</td>
              <td style="color:#8A8181;">${safeTime}</td>
            </tr>
          </table>
          <div style="margin-top:20px;padding:16px;background-color:#080606;border-left:3px solid #B51220;color:#F4F0ED;font-size:14px;line-height:1.65;">
            ${safeMessage}
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 26px;border-top:1px solid #261416;font-size:11px;color:#8A8181;">
          Reply directly to this email to respond to ${safeName}.
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();
}

function buildVisitorConfirmationHtml({ name }) {
  const safeName = escapeHtml(name);
  return `
<!doctype html>
<html>
  <body style="margin:0;padding:24px;background-color:#080606;color:#F4F0ED;font-family:Arial,Helvetica,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;margin:0 auto;background-color:#100809;border:1px solid #350609;">
      <tr>
        <td style="padding:22px 26px;border-bottom:2px solid #B51220;">
          <div style="font-size:11px;letter-spacing:2px;color:#E31B2D;text-transform:uppercase;font-weight:bold;">
            KS. — KAMAL SHARMA
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 26px;font-size:14px;line-height:1.7;color:#F4F0ED;">
          <p style="margin:0 0 14px;">Hello ${safeName},</p>
          <p style="margin:0 0 14px;color:#E8DDC6;">
            Thank you for reaching out through my portfolio.<br />
            Your message has been successfully received. I'll review your inquiry and get back to you as soon as possible.
          </p>
          <p style="margin:22px 0 0;color:#F4F0ED;">
            Regards,<br />
            <strong>Kamal Sharma</strong><br />
            <span style="color:#8A8181;font-size:12px;">Software Developer</span>
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();
}

async function sendResendEmail(apiKey, payload) {
  const response = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`Resend API error (${response.status}): ${detail}`);
  }
  return response.json();
}

export default async function handler(req, res) {
  // Restrict CORS to same origin or configured ALLOWED_ORIGIN
  const allowedOrigin = process.env.ALLOWED_ORIGIN;
  if (allowedOrigin && req.headers.origin) {
    if (req.headers.origin !== allowedOrigin) {
      return res.status(403).json({ error: 'Forbidden origin.' });
    }
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Vary', 'Origin');
  }

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL || 'kamalsharma.100904@gmail.com';
  const fromEmail = process.env.FROM_EMAIL;

  if (!apiKey || !fromEmail) {
    return res.status(503).json({
      error: 'Email service is not configured yet. Missing RESEND_API_KEY or FROM_EMAIL.',
    });
  }

  const clientIp =
    String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.headers['x-real-ip'] ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    res.setHeader('Retry-After', '900');
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes before sending another message.',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload.' });
    }
  }

  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'Invalid request body.' });
  }

  // Honeypot spam check
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(400).json({ error: 'Invalid submission.' });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const rawCategory = typeof body.category === 'string' ? body.category.trim() : '';
  const category = ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : 'Other';

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ error: 'Full name must be between 2 and 100 characters.' });
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (subject.length < 2 || subject.length > 160) {
    return res.status(400).json({ error: 'Subject must be between 2 and 160 characters.' });
  }

  if (message.length < 10 || message.length > 4000) {
    return res.status(400).json({ error: 'Message must be between 10 and 4000 characters.' });
  }

  const timestamp = new Date().toISOString();

  try {
    // 1. Send notification email to Kamal Sharma
    await sendResendEmail(apiKey, {
      from: fromEmail,
      to: [contactEmail],
      reply_to: email,
      subject: `[PORTFOLIO INQUIRY] — ${name} — ${subject}`,
      html: buildOwnerEmailHtml({ name, email, category, subject, message, timestamp }),
      text: `New Portfolio Inquiry\n\nName: ${name}\nEmail: ${email}\nCategory: ${category}\nSubject: ${subject}\nTimestamp: ${timestamp}\n\n${message}`,
    });

    // 2. Send automatic confirmation email to visitor
    try {
      await sendResendEmail(apiKey, {
        from: fromEmail,
        to: [email],
        reply_to: contactEmail,
        subject: 'Your message has reached Kamal Sharma.',
        html: buildVisitorConfirmationHtml({ name }),
        text: `Hello ${name},\n\nThank you for reaching out through my portfolio.\nYour message has been successfully received. I'll review your inquiry and get back to you as soon as possible.\n\nRegards,\nKamal Sharma\nSoftware Developer`,
      });
    } catch (confirmErr) {
      // If using Resend's sandbox sender (onboarding@resend.dev) without a verified domain,
      // Resend blocks external recipient confirmation emails while still delivering to the owner.
      console.warn('Visitor confirmation email skipped/failed:', confirmErr.message);
    }

    return res.status(200).json({ ok: true, message: 'Message delivered successfully.' });
  } catch (err) {
    console.error('Contact email delivery error:', err);
    return res.status(502).json({
      error: 'Unable to send your message right now. Please try again or email directly.',
    });
  }
}
