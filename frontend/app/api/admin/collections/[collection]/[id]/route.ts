import { NextResponse } from 'next/server';
import { findIndexById, isCollectionName, readCollection, writeCollection } from '@/lib/cms/collections';

type Params = { params: Promise<{ collection: string; id: string }> };

export async function PUT(req: Request, { params }: Params) {
  return updateItem(req, params, true);
}

export async function PATCH(req: Request, { params }: Params) {
  return updateItem(req, params, false);
}

async function updateItem(
  req: Request,
  params: Params['params'],
  replace: boolean
) {
  const { collection, id } = await params;
  if (!isCollectionName(collection)) {
    return NextResponse.json({ error: 'Unknown collection' }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const items = readCollection(collection);
  const index = findIndexById(items, id);
  if (index === -1) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  const existing = items[index] as Record<string, unknown>;
  const updated = replace ? { ...body, id } : { ...existing, ...body, id };
  items[index] = updated;
  writeCollection(collection, items);

  return NextResponse.json({ success: true, item: updated });
}

export async function DELETE(_req: Request, { params }: Params) {
  const { collection, id } = await params;
  if (!isCollectionName(collection)) {
    return NextResponse.json({ error: 'Unknown collection' }, { status: 404 });
  }

  const items = readCollection(collection);
  const index = findIndexById(items, id);
  if (index === -1) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  const [removed] = items.splice(index, 1);
  writeCollection(collection, items);
  return NextResponse.json({ success: true, item: removed });
}
