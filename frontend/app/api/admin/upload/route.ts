import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Files must be written to disk, so this route only runs on a Node host.
export const runtime = 'nodejs';

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
};

export async function POST(req: NextRequest) {
  let file: File | null = null;
  try {
    const form = await req.formData();
    const value = form.get('file');
    if (value instanceof File) file = value;
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid upload request.' }, { status: 400 });
  }

  if (!file) {
    return NextResponse.json({ success: false, error: 'No image was selected.' }, { status: 400 });
  }

  const extension = ALLOWED[file.type];
  if (!extension) {
    return NextResponse.json(
      { success: false, error: 'Only JPG, PNG, WebP, GIF or AVIF images are allowed.' },
      { status: 400 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json({ success: false, error: 'Image must be 5 MB or smaller.' }, { status: 400 });
  }

  try {
    const dir = path.join(process.cwd(), 'public', 'uploads');
    fs.mkdirSync(dir, { recursive: true });

    const name = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}.${extension}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(path.join(dir, name), buffer);

    return NextResponse.json({ success: true, path: `/uploads/${name}` });
  } catch (err) {
    console.error('[CMS] Failed to store uploaded image:', err);
    return NextResponse.json({ success: false, error: 'Unable to save the image on this server.' }, { status: 500 });
  }
}
