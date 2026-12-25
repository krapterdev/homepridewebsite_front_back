import { NextResponse } from 'next/server';
import { createItem } from '@/lib/dataStore';
import { sendFormEmail } from '@/lib/mailer';

export async function POST(request) {
  try {
    const body = await request.json();
    const type = String(body?.type || 'contact');
    const data = body?.data && typeof body.data === 'object' ? body.data : body;

    const entry = await createItem('submissions', { type, data });

    let emailResult = { sent: false };
    try {
      emailResult = await sendFormEmail({ type, data });
    } catch (mailErr) {
      console.error('Hostinger SMTP send error:', mailErr);
    }

    return NextResponse.json({ ok: true, id: entry.id, email: emailResult }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to submit form' }, { status: 400 });
  }
}
