import { NextResponse } from 'next/server';
import { uploadAsset } from '@/lib/storage';
import { getSessionUser } from '@/lib/adminAuth';

export const runtime = 'nodejs';

export async function POST(request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const folder = String(formData.get('folder') || 'uploads').replace(/[^a-zA-Z0-9_-]/g, '');

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await uploadAsset({
      buffer,
      originalName: file.name,
      contentType: file.type,
      folder: folder || 'uploads',
    });

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Upload failed' }, { status: 400 });
  }
}
