import { NextResponse } from 'next/server';
import { createAdminSupabase } from '@/lib/supabase/admin';
import { notifyContactMessage } from '@/lib/notifications';

export async function POST(req: Request) {
  const body = await req.json();
  const admin = createAdminSupabase();
  const { error } = await admin.from('contact_messages').insert({
    name: body.name,
    phone: body.phone,
    email: body.email,
    message: body.message,
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await notifyContactMessage(body).catch(() => {});
  return NextResponse.json({ ok: true });
}
