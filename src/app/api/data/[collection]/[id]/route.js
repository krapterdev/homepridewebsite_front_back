import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createSeoRequest, deleteItem, isValidCollection, readCollection, updateItem } from '@/lib/dataStore';
import { getSessionUser } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'private, no-store, no-cache, must-revalidate',
  Pragma: 'no-cache',
};

function safeRevalidate(collection) {
  if (collection === 'submissions' || collection === 'users' || collection === 'seoRequests') return;
  try {
    revalidatePath('/', 'layout');
  } catch {
    // ignore outside request cache context
  }
}

export async function PUT(request, context) {
  const { collection, id } = await context.params;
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
        const item = await updateItem(collection, id, payload);
        if (!item) return NextResponse.json({ error: 'Item not found' }, { status: 404, headers: NO_STORE_HEADERS });
        safeRevalidate(collection);
        return NextResponse.json({ item }, { headers: NO_STORE_HEADERS });
      }

      if (collection === 'pageSeo' || collection === 'products' || collection === 'projects' || collection === 'siteSettings') {
        const items = await readCollection(collection, { bypassCache: true });
        const current = items.find((x) => String(x.id) === String(id));
        if (!current) return NextResponse.json({ error: 'Item not found' }, { status: 404, headers: NO_STORE_HEADERS });

        const proposedData =
          collection === 'pageSeo' || collection === 'siteSettings'
            ? payload
            : collection === 'products'
              ? { seo: payload.seo, imageAlts: payload.imageAlts }
              : { alt: payload.alt };

        const req = await createSeoRequest({
          targetType: collection,
          targetId: id,
          targetLabel: current.pageName || current.name || id,
          proposedData,
          currentData: current,
          submittedBy: user.email,
        });
        return NextResponse.json({ pendingApproval: true, item: req }, { headers: NO_STORE_HEADERS });
      }

      return NextResponse.json({ error: 'Forbidden for SEO role' }, { status: 403, headers: NO_STORE_HEADERS });
    }

    if (user.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403, headers: NO_STORE_HEADERS });
    }

    const item = await updateItem(collection, id, payload);
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404, headers: NO_STORE_HEADERS });
    }
    safeRevalidate(collection);
    return NextResponse.json({ item }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Invalid payload' }, { status: 400, headers: NO_STORE_HEADERS });
  }
}

export async function DELETE(_request, context) {
  const { collection, id } = await context.params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: 'Unknown collection' }, { status: 404, headers: NO_STORE_HEADERS });
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE_HEADERS });
  }

  if (user.role === 'seo' && collection !== 'blogs' && collection !== 'blogCategories') {
    return NextResponse.json({ error: 'Forbidden for SEO role' }, { status: 403, headers: NO_STORE_HEADERS });
  }

  if (user.role !== 'admin' && user.role !== 'seo') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403, headers: NO_STORE_HEADERS });
  }

  try {
    const ok = await deleteItem(collection, id);
    if (!ok) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404, headers: NO_STORE_HEADERS });
    }
    safeRevalidate(collection);
    return NextResponse.json({ deleted: id }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to delete item' }, { status: 400, headers: NO_STORE_HEADERS });
  }
}
