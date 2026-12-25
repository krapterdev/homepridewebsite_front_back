import nodemailer from 'nodemailer';

function getTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.hostinger.com';
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER || 'enquiry@homepride.in';
  const pass = process.env.SMTP_PASS || '';

  if (!pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

const FORM_LABELS = {
  contact: 'Contact Us Form',
  dealer: 'Become a Dealer Form',
  partner: 'Become a Partner Form',
  job: 'Job Application Form',
  newsletter: 'Newsletter Subscription',
};

export async function sendFormEmail({ type, data }) {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, reason: 'SMTP_PASS not configured' };
  }

  const fromEmail = process.env.SMTP_USER || 'enquiry@homepride.in';
  const toEmail = process.env.ENQUIRY_TO_EMAIL || 'enquiry@homepride.in';
  const label = FORM_LABELS[type] || `${type} Form`;

  const rowsHtml = Object.entries(data || {})
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;text-transform:capitalize;">${k}</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">${String(v ?? '')}</td></tr>`
    )
    .join('');

  await transporter.sendMail({
    from: `"Home Pride Website" <${fromEmail}>`,
    to: toEmail,
    replyTo: data?.email ? String(data.email) : undefined,
    subject: `[Home Pride] New ${label} Submission`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;">
        <h2 style="color:#e31e24;">New ${label}</h2>
        <p>Received on ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
        <table style="border-collapse:collapse;width:100%;margin-top:12px;">
          ${rowsHtml}
        </table>
      </div>
    `,
  });

  return { sent: true };
}
