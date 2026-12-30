import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getSessionUser } from '@/lib/adminAuth';
import { reviewSeoRequest } from '@/lib/dataStore';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'private, no-store, no-cache, must-revalidate',
  Pragma: 'no-cache',
};

export async function POST(request, context) {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE_HEADERS });
  }

  const { id } = await context.params;
  try {
    const body = await request.json();
    const action = body?.action === 'reject' ? 'reject' : 'approve';
    const reviewed = await reviewSeoRequest(id, action, user.email);
    if (!reviewed) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404, headers: NO_STORE_HEADERS });
    }
    if (action === 'approve') {
      try {
        revalidatePath('/', 'layout');
      } catch {
        // ignore outside request cache context
      }
    }
    return NextResponse.json({ item: reviewed }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Review failed' }, { status: 400, headers: NO_STORE_HEADERS });
  }
}
