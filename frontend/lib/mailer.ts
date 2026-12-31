import nodemailer from 'nodemailer';
import type { Inquiry } from './cms/types';

type MailProvider = 'resend' | 'smtp';

function resendKey(): string | undefined {
  return process.env.RESEND_API_KEY?.trim() || undefined;
}

function smtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  return {
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user, pass },
  };
}

function activeProvider(): MailProvider | null {
  if (resendKey()) return 'resend';
  if (smtpConfig()) return 'smtp';
  return null;
}

export function mailConfigured(): boolean {
  return activeProvider() !== null;
}

function fromAddress(): string {
  return (
    process.env.MAIL_FROM?.trim() ||
    process.env.SMTP_USER?.trim() ||
    'no-reply@adhikaribipul.com.np'
  );
}

interface MailInput {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

async function sendViaResend(input: MailInput): Promise<void> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress(),
      to: [input.to],
      subject: input.subject,
      html: input.html,
      text: input.text,
      ...(input.replyTo ? { reply_to: input.replyTo } : {}),
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  }
}

async function sendViaSmtp(input: MailInput): Promise<void> {
  const config = smtpConfig();
  if (!config) throw new Error('SMTP is not configured');

  const transport = nodemailer.createTransport(config);
  await transport.sendMail({
    from: fromAddress(),
    to: input.to,
    subject: input.subject,
    html: input.html,
    text: input.text,
    replyTo: input.replyTo,
  });
}

export async function sendMail(input: MailInput): Promise<boolean> {
  const provider = activeProvider();
  if (!provider) {
    console.warn(
      '[mail] Skipped: set RESEND_API_KEY, or SMTP_HOST + SMTP_USER + SMTP_PASS to enable email.'
    );
    return false;
  }

  try {
    if (provider === 'resend') await sendViaResend(input);
    else await sendViaSmtp(input);
    return true;
  } catch (err) {
    console.error(`[mail] Send failed via ${provider}:`, err);
    return false;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Emails the studio owner whenever a new inquiry lands. */
export async function notifyNewInquiry(inquiry: Inquiry, ownerEmail: string): Promise<boolean> {
  const rows: Array<[string, string]> = [
    ['Name', inquiry.name],
    ['Email', inquiry.email],
    ['Project type', inquiry.projectType],
    ['Budget', inquiry.budget],
    ['Subject', inquiry.subject],
  ];

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#101418">
      <h2 style="margin:0 0 4px">New project inquiry</h2>
      <p style="margin:0 0 20px;color:#5b6472">Submitted via adhikaribipul.com.np</p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:20px">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:8px 0;color:#5b6472;width:130px">${label}</td><td style="padding:8px 0;font-weight:600">${escapeHtml(value)}</td></tr>`
          )
          .join('')}
      </table>
      <div style="padding:16px;background:#f4f6f8;border-radius:10px;white-space:pre-wrap">${escapeHtml(
        inquiry.message
      )}</div>
      <p style="margin:20px 0 0;color:#5b6472;font-size:13px">
        Reply directly to this email to respond to ${escapeHtml(inquiry.name)}.
      </p>
    </div>`;

  const text = [
    'New project inquiry',
    '',
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Project type: ${inquiry.projectType}`,
    `Budget: ${inquiry.budget}`,
    `Subject: ${inquiry.subject}`,
    '',
    inquiry.message,
  ].join('\n');

  return sendMail({
    to: ownerEmail,
    replyTo: inquiry.email,
    subject: `New inquiry — ${inquiry.name} (${inquiry.projectType})`,
    html,
    text,
  });
}

/** Optional courtesy copy so the sender knows the message landed. */
export async function sendInquiryAutoReply(inquiry: Inquiry, ownerName: string): Promise<boolean> {
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#101418">
      <h2 style="margin:0 0 12px">Thanks, ${escapeHtml(inquiry.name.split(' ')[0])}.</h2>
      <p style="margin:0 0 16px;line-height:1.6">
        Your message reached ${escapeHtml(ownerName)}. Here is a copy for your records — you will
        get a personal reply shortly.
      </p>
      <div style="padding:16px;background:#f4f6f8;border-radius:10px;white-space:pre-wrap">${escapeHtml(
        inquiry.message
      )}</div>
    </div>`;

  const text = `Thanks, ${inquiry.name.split(' ')[0]}.\n\nYour message reached ${ownerName}:\n\n${inquiry.message}`;

  return sendMail({
    to: inquiry.email,
    replyTo: process.env.MAIL_TO?.trim() || fromAddress(),
    subject: 'We received your message — Bipul Adhikari',
    html,
    text,
  });
}
