import { NextResponse } from 'next/server';
import { createServerSupabase } from '@/lib/supabase/server';
import { createAdminSupabase } from '@/lib/supabase/admin';

async function verifyAdmin() {
  const supabase = await createServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  return profile?.role === 'admin';
}

export async function GET() {
  if (!(await verifyAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const admin = createAdminSupabase();
  const { data: orders, error } = await admin
    .from('custom_orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const withUrls = await Promise.all(
    (orders || []).map(async (o) => {
      const { data } = await admin.storage.from('custom-uploads').createSignedUrl(o.file_path, 3600);
      return { ...o, downloadUrl: data?.signedUrl || null };
    })
  );

  return NextResponse.json({ orders: withUrls });
}

export async function PATCH(req: Request) {
  if (!(await verifyAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const { id, status, quoted_price_inr, tracking_number } = await req.json();
  const admin = createAdminSupabase();
  const { error } = await admin
    .from('custom_orders')
    .update({ status, quoted_price_inr, tracking_number })
    .eq('id', id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
