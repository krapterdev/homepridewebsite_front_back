import { createReadStream } from 'fs';
import { Readable } from 'stream';
import { NextResponse } from 'next/server';
import { resolveMediaFile } from '@/lib/storage';

export const runtime = 'nodejs';

export async function HEAD(request, context) {
  const { key } = await context.params;
  const objectKey = Array.isArray(key) ? key.join('/') : String(key || '');
  if (!objectKey) {
    return new NextResponse(null, { status: 400 });
  }
  const found = await resolveMediaFile(objectKey);
  if (!found) {
    return new NextResponse(null, { status: 404 });
  }
  const { stat, mimeType } = found;
  const etag = `"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Content-Type': mimeType,
      'Content-Length': String(stat.size),
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
      ETag: etag,
      'Last-Modified': stat.mtime.toUTCString(),
    },
  });
}

export async function GET(request, context) {
  const { key } = await context.params;
  const objectKey = Array.isArray(key) ? key.join('/') : String(key || '');

  if (!objectKey) {
    return NextResponse.json({ error: 'Missing file key' }, { status: 400 });
  }

  const found = await resolveMediaFile(objectKey);
  if (!found) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }

  const { fullPath, stat, mimeType } = found;
  const totalSize = stat.size;
  const etag = `"${totalSize.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  const lastModified = stat.mtime.toUTCString();

  if (request.headers.get('if-none-match') === etag) {
    return new NextResponse(null, {
      status: 304,
      headers: {
        ETag: etag,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  }

  const commonHeaders = {
    'Content-Type': mimeType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=31536000, immutable',
    'X-Content-Type-Options': 'nosniff',
    ETag: etag,
    'Last-Modified': lastModified,
  };

  const rangeHeader = request.headers.get('range');
  if (rangeHeader && rangeHeader.startsWith('bytes=')) {
    const [startStr, endStr] = rangeHeader.replace(/^bytes=/, '').split('-');
    const start = startStr ? parseInt(startStr, 10) : 0;
    const end = endStr ? parseInt(endStr, 10) : totalSize - 1;

    if (
      Number.isNaN(start) ||
      Number.isNaN(end) ||
      start < 0 ||
      end >= totalSize ||
      start > end
    ) {
      return new NextResponse(null, {
        status: 416,
        headers: { 'Content-Range': `bytes */${totalSize}` },
      });
    }

    const chunkSize = end - start + 1;
    const stream = Readable.toWeb(createReadStream(fullPath, { start, end }));
    return new NextResponse(stream, {
      status: 206,
      headers: {
        ...commonHeaders,
        'Content-Range': `bytes ${start}-${end}/${totalSize}`,
        'Content-Length': String(chunkSize),
      },
    });
  }

  const stream = Readable.toWeb(createReadStream(fullPath));
  return new NextResponse(stream, {
    status: 200,
    headers: {
      ...commonHeaders,
      'Content-Length': String(totalSize),
    },
  });
}
