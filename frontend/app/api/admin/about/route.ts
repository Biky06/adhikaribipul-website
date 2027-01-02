import { NextResponse } from 'next/server';
import { getAboutContent, saveAboutContent } from '@/lib/cms/store';
import type { CmsAbout } from '@/lib/cms/types';

export async function GET() {
  return NextResponse.json({ about: getAboutContent() });
}

export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as Partial<CmsAbout>;
    const current = getAboutContent();
    const next: CmsAbout = {
      timeline: Array.isArray(body.timeline) ? body.timeline : current.timeline,
      skillGroups: Array.isArray(body.skillGroups) ? body.skillGroups : current.skillGroups,
      approachSteps: Array.isArray(body.approachSteps) ? body.approachSteps : current.approachSteps,
    };
    saveAboutContent(next);
    return NextResponse.json({ success: true, about: next });
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid about payload' }, { status: 400 });
  }
}
