import { NextResponse } from 'next/server';
import {
  getContactContent,
  getHomeContent,
  getNovaContent,
  saveContactContent,
  saveHomeContent,
  saveNovaContent,
} from '@/lib/cms/store';
import { defaultContact, defaultHome, defaultNova } from '@/lib/cms/defaults';
import type { CmsContact, CmsHome, CmsNova } from '@/lib/cms/types';

type Params = { params: Promise<{ page: string }> };

const EDITABLE_PAGES = ['home', 'contact', 'nova'] as const;
type EditablePage = (typeof EDITABLE_PAGES)[number];

function isEditablePage(value: string): value is EditablePage {
  return (EDITABLE_PAGES as readonly string[]).includes(value);
}

function normalize(page: EditablePage, body: unknown) {
  const input = (body ?? {}) as Record<string, unknown>;

  if (page === 'home') {
    const next: CmsHome = { ...defaultHome };
    for (const key of Object.keys(defaultHome) as Array<keyof CmsHome>) {
      if (typeof input[key] === 'string') next[key] = input[key] as string;
    }
    return next;
  }

  if (page === 'contact') {
    const current = getContactContent();
    const next: CmsContact = {
      faqs: Array.isArray(input.faqs) ? (input.faqs as CmsContact['faqs']) : current.faqs,
      budgetRanges: Array.isArray(input.budgetRanges)
        ? (input.budgetRanges as string[]).filter((b) => typeof b === 'string')
        : current.budgetRanges,
    };
    return next;
  }

  const current = getNovaContent();
  const provider = input.provider === 'gemini' || input.provider === 'openai' ? input.provider : current.provider;
  const next: CmsNova = {
    eyebrow: typeof input.eyebrow === 'string' ? input.eyebrow : current.eyebrow,
    title: typeof input.title === 'string' ? input.title : current.title,
    titleAccent: typeof input.titleAccent === 'string' ? input.titleAccent : current.titleAccent,
    subtitle: typeof input.subtitle === 'string' ? input.subtitle : current.subtitle,
    inputPlaceholder:
      typeof input.inputPlaceholder === 'string' ? input.inputPlaceholder : current.inputPlaceholder,
    quickTopics: Array.isArray(input.quickTopics)
      ? (input.quickTopics as CmsNova['quickTopics'])
      : current.quickTopics,
    welcomeMessage:
      typeof input.welcomeMessage === 'string' ? input.welcomeMessage : current.welcomeMessage,
    welcomeFollowUps: Array.isArray(input.welcomeFollowUps)
      ? (input.welcomeFollowUps as string[]).filter((f) => typeof f === 'string')
      : current.welcomeFollowUps,
    provider,
    model: typeof input.model === 'string' && input.model.trim() ? input.model.trim() : defaultNova.model,
  };
  return next;
}

export async function GET(_req: Request, { params }: Params) {
  const { page } = await params;
  if (!isEditablePage(page)) {
    return NextResponse.json({ error: 'Unknown page' }, { status: 404 });
  }
  const content = page === 'home' ? getHomeContent() : page === 'contact' ? getContactContent() : getNovaContent();
  return NextResponse.json({ page: content });
}

export async function PUT(req: Request, { params }: Params) {
  const { page } = await params;
  if (!isEditablePage(page)) {
    return NextResponse.json({ error: 'Unknown page' }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  try {
    const next = normalize(page, body);
    const saved =
      page === 'home'
        ? saveHomeContent(next as CmsHome)
        : page === 'contact'
          ? saveContactContent(next as CmsContact)
          : saveNovaContent(next as CmsNova);
    return NextResponse.json({ success: true, page: saved });
  } catch {
    return NextResponse.json({ success: false, error: 'Unable to save page content' }, { status: 400 });
  }
}
