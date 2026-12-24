'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(fd.entries())),
    });
    setLoading(false);
    if (res.ok) setSent(true);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600">Need Help?</span>
      <h1 className="text-3xl font-extrabold text-charcoal-900 mt-1 mb-2">Contact SkoolLabs</h1>
      <p className="text-sm text-slate-600 mb-6">Facing any issue, need a part reverse-engineered, or planning a bulk order? Message us directly.</p>

      {sent ? (
        <div className="p-6 rounded-2xl bg-tealbrand-50 border border-tealbrand-200 text-sm font-semibold text-tealbrand-700">
          Message received! Our team will reach out to you shortly.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="name" required placeholder="Your Name *" className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
            <input name="phone" required placeholder="Phone / WhatsApp *" className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
          </div>
          <input name="email" type="email" required placeholder="Email *" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
          <textarea name="message" rows={4} required placeholder="Describe your problem or requirement *" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
          <button disabled={loading} type="submit" className="px-6 py-3 rounded-xl bg-charcoal-900 text-white text-sm font-semibold">
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      )}
    </div>
  );
}
