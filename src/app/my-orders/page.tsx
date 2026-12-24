'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function MyOrdersPage() {
  const supabase = createClient();
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [msg, setMsg] = useState('');

  async function loadUserAndOrders() {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
    if (user?.email) {
      const { data } = await supabase
        .from('custom_orders')
        .select('*')
        .eq('customer_email', user.email)
        .order('created_at', { ascending: false });
      setOrders(data || []);
    }
  }

  useEffect(() => { loadUserAndOrders(); }, []);

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    setMsg('');
    const res = mode === 'login'
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              phone: phone,
            },
          },
        });
    if (res.error) setMsg(res.error.message);
    else { setMsg('Success!'); loadUserAndOrders(); }
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
          <div className="flex gap-2">
            <button type="button" onClick={() => setMode('login')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${mode === 'login' ? 'bg-charcoal-900 text-white' : 'bg-slate-100'}`}>Login</button>
            <button type="button" onClick={() => setMode('signup')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${mode === 'signup' ? 'bg-charcoal-900 text-white' : 'bg-slate-100'}`}>Sign Up</button>
          </div>
          <form onSubmit={handleAuth} className="space-y-3">
            {mode === 'signup' && (
              <>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </>
            )}
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
            {msg && <p className="text-xs text-tealbrand-700 font-semibold">{msg}</p>}
            <button type="submit" className="w-full py-3 rounded-xl bg-charcoal-900 text-white text-sm font-semibold">
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-charcoal-900">My Orders</h1>
          <p className="text-xs text-slate-500">{user.email}</p>
        </div>
        <button onClick={async () => { await supabase.auth.signOut(); setUser(null); }} className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold">Sign Out</button>
      </div>
      {orders.length === 0 ? (
        <p className="text-sm text-slate-500">No orders found for this email yet.</p>
      ) : (
        orders.map((o) => (
          <div key={o.id} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2 text-xs">
            <div className="flex justify-between font-bold text-charcoal-900">
              <span>{o.order_code} — {o.title}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-tealbrand-50 text-tealbrand-700">{o.status}</span>
            </div>
            <p className="text-slate-600">{o.file_name} • {o.material} • {o.color} • Qty {o.quantity}</p>
          </div>
        ))
      )}
    </div>
  );
}