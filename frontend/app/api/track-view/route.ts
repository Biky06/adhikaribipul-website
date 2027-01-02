import { NextRequest, NextResponse } from 'next/server';
import { recordPageView } from '@/lib/cms/store';
import { clientIp, rateLimit } from '@/lib/rateLimit';

export const runtime = 'nodejs';

// Public endpoint: records a single page view for the admin traffic counter.
export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  // Cap per-address to keep the counter meaningful and blunt simple abuse.
  if (!rateLimit(`view:${ip}`, 60, 60 * 60 * 1000)) {
    return NextResponse.json({ success: true, throttled: true });
  }

  try {
    const analytics = recordPageView();
    return NextResponse.json({ success: true, totalViews: analytics.totalViews });
  } catch {
    // Never surface counter failures to visitors.
    return NextResponse.json({ success: false });
  }
}
