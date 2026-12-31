import { NextResponse } from 'next/server';
import { isCollectionName, readCollection, writeCollection } from '@/lib/cms/collections';
import { generateId, slugify } from '@/lib/cms/store';

type Params = { params: Promise<{ collection: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { collection } = await params;
  if (!isCollectionName(collection)) {
    return NextResponse.json({ error: 'Unknown collection' }, { status: 404 });
  }
  return NextResponse.json({ items: readCollection(collection) });
}

export async function POST(req: Request, { params }: Params) {
  const { collection } = await params;
  if (!isCollectionName(collection) || collection === 'inquiries') {
    return NextResponse.json({ error: 'Collection is not editable' }, { status: 400 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const prefix = collection === 'projects' ? 'proj' : collection === 'services' ? 'svc' : 'tst';
  const item: Record<string, unknown> = {
    ...body,
    id: typeof body.id === 'string' && body.id.trim() ? body.id : generateId(prefix),
  };

  if (collection === 'projects') {
    const title = String(item.title || 'Untitled Project');
    if (!item.slug || String(item.slug).trim() === '') item.slug = slugify(title);
  }

  const items = readCollection(collection);
  items.unshift(item);
  writeCollection(collection, items);

  return NextResponse.json({ success: true, item }, { status: 201 });
}
