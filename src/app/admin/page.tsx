'use client';

import { useEffect, useState } from 'react';
import { Download, MessageCircle } from 'lucide-react';

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch('/api/admin/orders');
    if (res.ok) {
      const data = await res.json();
      setOrders(data.orders || []);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function updateOrder(id: string, status: string, quoted_price_inr: number | null, tracking_number: string) {
    await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status, quoted_price_inr, tracking_number }),
    });
    load();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <span className="px-2.5 py-1 rounded bg-charcoal-900 text-tealbrand-400 text-xs font-bold uppercase">Private Admin</span>
          <h1 className="text-2xl font-extrabold text-charcoal-900 mt-1">Incoming Custom Orders</h1>
        </div>
      </div>

      {loading ? <p className="text-sm text-slate-500">Loading orders...</p> : orders.map((o) => {
        const cleanPhone = (o.customer_phone || '').replace(/[^0-9]/g, '');
        const waText = encodeURIComponent(`Hi ${o.customer_name}, regarding your SkoolLabs order ${o.order_code} (${o.title}): `);
        return (
          <div key={o.id} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold text-charcoal-900">{o.order_code} — {o.title}</div>
              <div className="flex items-center gap-2">
                {o.downloadUrl && (
                  <a href={o.downloadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-tealbrand-50 text-tealbrand-700 font-semibold">
                    <Download className="w-3.5 h-3.5" /> Download {o.file_name}
                  </a>
                )}
                {cleanPhone && (
                  <a href={`https://wa.me/${cleanPhone}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-600 text-white font-semibold">
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Customer
                  </a>
                )}
              </div>
            </div>
            <p className="text-slate-600">Customer: <strong>{o.customer_name}</strong> • {o.customer_phone} • {o.customer_email} • {o.city_pin}</p>
            <p className="text-slate-500">{o.material} • {o.color} • Qty {o.quantity} • {o.dimensions_mm || 'Per file'} • Notes: {o.notes || 'None'}</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                updateOrder(
                  o.id,
                  String(fd.get('status')),
                  fd.get('price') ? Number(fd.get('price')) : null,
                  String(fd.get('tracking') || '')
                );
              }}
              className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1"
            >
              <select name="status" defaultValue={o.status} className="px-3 py-2 rounded-lg border border-slate-300 bg-white font-semibold">
                {['Received', 'Reviewing', 'Confirmed', 'Printing', 'Shipped', 'Delivered', 'Cancelled'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <input name="price" type="number" defaultValue={o.quoted_price_inr || ''} placeholder="Price (INR)" className="px-3 py-2 rounded-lg border border-slate-300" />
              <input name="tracking" type="text" defaultValue={o.tracking_number || ''} placeholder="Courier Tracking ID" className="px-3 py-2 rounded-lg border border-slate-300" />
              <button type="submit" className="px-4 py-2 rounded-lg bg-charcoal-900 text-white font-semibold">Save Update</button>
            </form>
          </div>
        );
      })}
    </div>
  );
}
