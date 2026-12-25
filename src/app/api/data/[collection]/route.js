import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createItem, createSeoRequest, getLastDbError, isValidCollection, readCollection } from '@/lib/dataStore';
import { getSessionUser } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

const PRIVATE_COLLECTIONS = new Set(['submissions', 'users', 'seoRequests', 'siteSettings']);
const SEO_READABLE = new Set(['blogs', 'products', 'categories', 'projects', 'pageSeo', 'siteSettings']);

function safeRevalidate(collection) {
  if (collection === 'submissions' || collection === 'users' || collection === 'seoRequests') return;
  try {
    revalidatePath('/', 'layout');
  } catch {
    // ignore outside request cache context
  }
}

export async function GET(_request, context) {
  const { collection } = await context.params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: 'Unknown collection' }, { status: 404 });
  }

  if (PRIVATE_COLLECTIONS.has(collection)) {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'admin' && !SEO_READABLE.has(collection)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
  }

  const items = await readCollection(collection);
  const dbErr = getLastDbError();
  const isPrivate = PRIVATE_COLLECTIONS.has(collection);
  const headers =
    isPrivate || dbErr
      ? { 'Cache-Control': 'private, no-store' }
      : {
          'Cache-Control': 'public, max-age=60, s-maxage=3600, stale-while-revalidate=86400',
          'CDN-Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
          'Vercel-CDN-Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        };
  if (dbErr) {
    headers['X-DB-Error'] = dbErr.slice(0, 200);
  }
  return NextResponse.json({ items }, { headers });
}

export async function POST(request, context) {
  const { collection } = await context.params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: 'Unknown collection' }, { status: 404 });
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const payload = await request.json();

    if (user.role === 'seo') {
      if (collection === 'blogs' || collection === 'blogCategories') {
        const item = await createItem(collection, payload);
        safeRevalidate(collection);
        return NextResponse.json({ item }, { status: 201 });
      }
      if (collection === 'pageSeo') {
        const req = await createSeoRequest({
          targetType: 'pageSeo',
          targetId: 'new',
          targetLabel: payload.pageName || payload.pagePath || 'New Page SEO',
          proposedData: payload,
          currentData: {},
          submittedBy: user.email,
        });
        return NextResponse.json({ pendingApproval: true, item: req }, { status: 201 });
      }
      return NextResponse.json({ error: 'Forbidden for SEO role' }, { status: 403 });
    }

    if (user.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const item = await createItem(collection, payload);
    safeRevalidate(collection);
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Invalid payload' }, { status: 400 });
  }
}
