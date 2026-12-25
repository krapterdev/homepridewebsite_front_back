import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createSeoRequest, deleteItem, isValidCollection, readCollection, updateItem } from '@/lib/dataStore';
import { getSessionUser } from '@/lib/adminAuth';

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
    return NextResponse.json({ error: 'Unknown collection' }, { status: 404 });
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const payload = await request.json();

    if (user.role === 'seo') {
      if (collection === 'blogs') {
        const item = await updateItem('blogs', id, payload);
        if (!item) return NextResponse.json({ error: 'Item not found' }, { status: 404 });
        safeRevalidate('blogs');
        return NextResponse.json({ item });
      }

      if (collection === 'pageSeo' || collection === 'products' || collection === 'projects' || collection === 'siteSettings') {
        const items = await readCollection(collection);
        const current = items.find((x) => String(x.id) === String(id));
        if (!current) return NextResponse.json({ error: 'Item not found' }, { status: 404 });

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
        return NextResponse.json({ pendingApproval: true, item: req });
      }

      return NextResponse.json({ error: 'Forbidden for SEO role' }, { status: 403 });
    }

    if (user.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const item = await updateItem(collection, id, payload);
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    safeRevalidate(collection);
    return NextResponse.json({ item });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Invalid payload' }, { status: 400 });
  }
}

export async function DELETE(_request, context) {
  const { collection, id } = await context.params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: 'Unknown collection' }, { status: 404 });
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (user.role === 'seo' && collection !== 'blogs') {
    return NextResponse.json({ error: 'Forbidden for SEO role' }, { status: 403 });
  }

  if (user.role !== 'admin' && user.role !== 'seo') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const ok = await deleteItem(collection, id);
  if (!ok) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }
  safeRevalidate(collection);
  return NextResponse.json({ deleted: id });
}
