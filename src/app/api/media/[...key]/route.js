import { NextResponse } from 'next/server';
import { getPublicAssetUrl } from '@/lib/s3';

export async function GET(_request, context) {
  const { key } = await context.params;
  const objectKey = Array.isArray(key) ? key.join('/') : String(key || '');

  if (!objectKey) {
    return NextResponse.json({ error: 'Missing key' }, { status: 400 });
  }

  return NextResponse.redirect(getPublicAssetUrl(objectKey), {
    status: 301,
    headers: {
      'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000',
      'Vercel-CDN-Cache-Control': 'public, s-maxage=604800, stale-while-revalidate=2592000',
    },
  });
}
