import { NextResponse } from 'next/server';
import { createServerSupabase } from '@/lib/supabase/server';
import { createAdminSupabase } from '@/lib/supabase/admin';
import { notifyNewOrder } from '@/lib/notifications';

export async function POST(req: Request) {
  try {
    const fd = await req.formData();
    const file = fd.get('file') as File | null;
    if (!file) return NextResponse.json({ error: 'File is required' }, { status: 400 });

    const supabaseUserClient = await createServerSupabase();
    const { data: { user } } = await supabaseUserClient.auth.getUser();

    const admin = createAdminSupabase();
    const orderCode = `SKL-${Math.floor(100000 + Math.random() * 899999)}`;
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `${orderCode}/${Date.now()}_${safeName}`;

    const bytes = Buffer.from(await file.arrayBuffer());
    const { error: uploadErr } = await admin.storage
      .from('custom-uploads')
      .upload(storagePath, bytes, { contentType: file.type || 'application/octet-stream' });

    if (uploadErr) {
      return NextResponse.json({ error: `Upload failed: ${uploadErr.message}` }, { status: 500 });
    }

    const record = {
      order_code: orderCode,
      user_id: user?.id || null,
      title: String(fd.get('title') || 'Custom 3D Print'),
      upload_type: String(fd.get('upload_type') || 'CAD / 3D File'),
      file_path: storagePath,
      file_name: file.name,
      file_size_bytes: file.size,
      material: String(fd.get('material') || 'Not sure — Recommend best'),
      color: String(fd.get('color') || 'Matte Black / Charcoal'),
      dimensions_mm: String(fd.get('dimensions_mm') || ''),
      quantity: Number(fd.get('quantity') || 1),
      customer_name: String(fd.get('customer_name') || ''),
      customer_email: String(fd.get('customer_email') || ''),
      customer_phone: String(fd.get('customer_phone') || ''),
      city_pin: String(fd.get('city_pin') || ''),
      notes: String(fd.get('notes') || ''),
    };

    const { error: dbErr } = await admin.from('custom_orders').insert(record);
    if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });

    await notifyNewOrder(record).catch(() => {});

    return NextResponse.json({ orderCode });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
  }
}
