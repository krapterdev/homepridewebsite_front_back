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

const NO_STORE_HEADERS = {
  'Cache-Control': 'private, no-store, no-cache, must-revalidate',
  Pragma: 'no-cache',
};

export async function GET(request, context) {
  const { collection } = await context.params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: 'Unknown collection' }, { status: 404, headers: NO_STORE_HEADERS });
  }

  const user = await getSessionUser();
  if (PRIVATE_COLLECTIONS.has(collection)) {
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE_HEADERS });
    }
    if (user.role !== 'admin' && !SEO_READABLE.has(collection)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403, headers: NO_STORE_HEADERS });
    }
  }

  const isFresh =
    Boolean(user) ||
    request.nextUrl?.searchParams?.get('fresh') === '1' ||
    request.nextUrl?.searchParams?.has('_t');

  const items = await readCollection(collection, { bypassCache: isFresh });
  const dbErr = getLastDbError();
  const isPrivate = PRIVATE_COLLECTIONS.has(collection);
  const headers =
    isPrivate || dbErr || isFresh
      ? { ...NO_STORE_HEADERS }
      : {
          'Cache-Control': 'public, max-age=60, s-maxage=3600, stale-while-revalidate=86400',
        };
  if (dbErr) {
    headers['X-DB-Error'] = dbErr.slice(0, 200);
  }
  return NextResponse.json({ items }, { headers });
}

export async function POST(request, context) {
  const { collection } = await context.params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: 'Unknown collection' }, { status: 404, headers: NO_STORE_HEADERS });
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE_HEADERS });
  }

  try {
    const payload = await request.json();

    if (user.role === 'seo') {
      if (collection === 'blogs' || collection === 'blogCategories') {
        const item = await createItem(collection, payload);
        safeRevalidate(collection);
        return NextResponse.json({ item }, { status: 201, headers: NO_STORE_HEADERS });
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
        return NextResponse.json({ pendingApproval: true, item: req }, { status: 201, headers: NO_STORE_HEADERS });
      }
      return NextResponse.json({ error: 'Forbidden for SEO role' }, { status: 403, headers: NO_STORE_HEADERS });
    }

    if (user.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403, headers: NO_STORE_HEADERS });
    }

    const item = await createItem(collection, payload);
    safeRevalidate(collection);
    return NextResponse.json({ item }, { status: 201, headers: NO_STORE_HEADERS });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Invalid payload' }, { status: 400, headers: NO_STORE_HEADERS });
  }
}
