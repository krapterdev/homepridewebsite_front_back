import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/adminAuth';
import { reviewSeoRequest } from '@/lib/dataStore';

export async function POST(request, context) {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const body = await request.json();
    const action = body?.action === 'reject' ? 'reject' : 'approve';
    const reviewed = await reviewSeoRequest(id, action, user.email);
    if (!reviewed) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 });
    }
    return NextResponse.json({ item: reviewed });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Review failed' }, { status: 400 });
  }
}
