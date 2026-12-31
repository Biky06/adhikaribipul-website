import { NextResponse } from 'next/server';
import { getSettings, saveSettings } from '@/lib/cms/store';
import type { CmsSettings } from '@/lib/cms/types';

export async function GET() {
  return NextResponse.json({ settings: getSettings() });
}

export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as Partial<CmsSettings>;
    const current = getSettings();
    const next: CmsSettings = {
      seo: { ...current.seo, ...(body.seo || {}) },
      profile: { ...current.profile, ...(body.profile || {}) },
      availability: { ...current.availability, ...(body.availability || {}) },
    };
    saveSettings(next);
    return NextResponse.json({ success: true, settings: next });
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid settings payload' }, { status: 400 });
  }
}
