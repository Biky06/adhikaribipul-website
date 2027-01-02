import { NextRequest, NextResponse, after } from 'next/server';
import { getInquiries, getSettings, saveInquiries } from '@/lib/cms/store';
import type { Inquiry } from '@/lib/cms/types';
import { mailConfigured, notifyNewInquiry, sendInquiryAutoReply } from '@/lib/mailer';
import { clientIp, rateLimit } from '@/lib/rateLimit';

export const runtime = 'nodejs';

// Origins allowed to submit the contact form cross-origin — the GitHub Pages
// mirror posts here so inquiries still land in the CMS. Override with a
// comma-separated ALLOWED_ORIGINS env var.
const ALLOWED_ORIGINS = (
  process.env.ALLOWED_ORIGINS ||
  'https://adhikaribipul.com.np,https://www.adhikaribipul.com.np,https://adhikaribipul-site.onrender.com,https://biky06.github.io'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

function corsFor(origin: string | null): Record<string, string> {
  const allow = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsFor(req.headers.get('origin')) });
}

export async function POST(req: NextRequest) {
  const headers = corsFor(req.headers.get('origin'));

  const ip = clientIp(req.headers);
  if (!rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { success: false, error: 'Too many submissions from this address. Please try again later.' },
      { status: 429, headers }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request payload.' },
      { status: 400, headers }
    );
  }

  const { name, email, subject, projectType, budget, message, _hp_company } = body || {};

  // Honeypot trap: silently accept bot submissions without storing them.
  if (_hp_company && String(_hp_company).trim().length > 0) {
    return NextResponse.json(
      { success: true, message: 'Your message has been received.' },
      { headers }
    );
  }

  if (!name || String(name).trim().length < 2) {
    return NextResponse.json(
      { success: false, error: 'Please enter your name (at least 2 characters).' },
      { status: 400, headers }
    );
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
    return NextResponse.json(
      { success: false, error: 'Please enter a valid email address.' },
      { status: 400, headers }
    );
  }

  if (!message || String(message).trim().length < 10) {
    return NextResponse.json(
      { success: false, error: 'Please provide a brief project description (at least 10 characters).' },
      { status: 400, headers }
    );
  }

  const inquiry: Inquiry = {
    id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: String(name),
    email: String(email),
    subject: subject ? String(subject) : 'Project Collaboration Inquiry',
    projectType: projectType ? String(projectType) : 'General Inquiry',
    budget: budget ? String(budget) : 'Flexible / Discussion',
    message: String(message),
    status: 'new',
    createdAt: new Date().toISOString(),
    ipAddress: ip,
    userAgent: req.headers.get('user-agent') || 'unknown',
  };

  const inquiries = getInquiries();
  inquiries.unshift(inquiry);
  saveInquiries(inquiries);

  // Fire the notification after the response so the visitor is not kept waiting.
  const { profile } = getSettings();
  const ownerEmail = process.env.MAIL_TO?.trim() || profile.email;

  after(async () => {
    if (!mailConfigured()) return;
    await notifyNewInquiry(inquiry, ownerEmail);
    if (process.env.MAIL_AUTO_REPLY === 'true') {
      await sendInquiryAutoReply(inquiry, profile.name);
    }
  });

  return NextResponse.json(
    {
      success: true,
      inquiryId: inquiry.id,
      message: 'Thank you for reaching out! Bipul will review your inquiry and reply promptly.',
    },
    { status: 201, headers }
  );
}
