'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { UploadCloud, FileCode2, ImagePlus, CheckCircle2, Send } from 'lucide-react';

function OrderFormInner() {
  const params = useSearchParams();
  const [mode, setMode] = useState<'cad' | 'image'>(params.get('mode') === 'image' ? 'image' : 'cad');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [orderCode, setOrderCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingFormData, setPendingFormData] = useState<FormData | null>(null);

  const onFileChange = (f: File | null) => {
    setFile(f);
    if (f && f.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(f));
    } else {
      setPreviewUrl('');
    }
  };

  function handleReviewClick(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (!file) {
      setError('Please attach a CAD/DXF file or reference image.');
      return;
    }
    const fd = new FormData(e.currentTarget);
    fd.set('upload_type', mode === 'image' ? 'Reference Image' : 'CAD / 3D File');
    fd.set('file', file);
    setPendingFormData(fd);
    setShowConfirmModal(true);
  }

  async function handleFinalSubmit() {
    if (!pendingFormData) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', { method: 'POST', body: pendingFormData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not submit order');
      setShowConfirmModal(false);
      setOrderCode(data.orderCode);
    } catch (err: any) {
      setShowConfirmModal(false);
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (orderCode) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="p-8 rounded-2xl bg-tealbrand-50 border border-tealbrand-200 space-y-4">
          <div className="flex items-center gap-2 text-tealbrand-700 font-bold text-lg">
            <CheckCircle2 className="w-6 h-6" /> Order Request Received!
          </div>
          <p className="text-sm text-charcoal-800">
            Your Order ID is <strong className="font-mono bg-white px-2.5 py-1 rounded border border-tealbrand-200">{orderCode}</strong>. Our team will inspect your uploaded file/image and contact you within <strong>12 hours</strong> on WhatsApp/Email with the final price and dispatch timeline.
          </p>
          <div className="flex gap-3 pt-2">
            <Link href="/my-orders" className="px-4 py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-semibold">Track in My Orders</Link>
            <button type="button" onClick={() => { setOrderCode(null); setFile(null); setPreviewUrl(''); setPendingFormData(null); }} className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-xs font-semibold">Place Another Order</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600">Custom Manufacturing Order</span>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900 mt-1 mb-6">Place Your Custom Order</h1>

      <form onSubmit={handleReviewClick} className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button type="button" onClick={() => setMode('cad')} className={`p-3.5 rounded-xl text-left transition ${mode === 'cad' ? 'border-2 border-tealbrand-600 bg-tealbrand-50/70' : 'border border-slate-200'}`}>
            <div className="flex items-center gap-2 text-sm font-bold"><FileCode2 className="w-4 h-4 text-tealbrand-600" /> Upload CAD / 3D File</div>
            <p className="text-[11px] text-slate-600 mt-0.5">DXF, STL, OBJ, 3MF, STEP, IGES, DWG, SVG, ZIP</p>
          </button>
          <button type="button" onClick={() => setMode('image')} className={`p-3.5 rounded-xl text-left transition ${mode === 'image' ? 'border-2 border-tealbrand-600 bg-tealbrand-50/70' : 'border border-slate-200'}`}>
            <div className="flex items-center gap-2 text-sm font-bold"><ImagePlus className="w-4 h-4 text-tealbrand-600" /> Upload Image / Sketch</div>
            <p className="text-[11px] text-slate-600 mt-0.5">JPG, PNG, WEBP, PDF photo or drawing</p>
          </button>
        </div>

        <label className="block border-2 border-dashed border-slate-300 hover:border-tealbrand-500 rounded-2xl p-6 text-center bg-slate-50/70 cursor-pointer">
          <input
            type="file"
            className="hidden"
            accept={mode === 'cad' ? '.dxf,.stl,.obj,.3mf,.step,.stp,.iges,.igs,.dwg,.svg,.zip' : '.png,.jpg,.jpeg,.webp,.pdf,image/*'}
            onChange={(e) => onFileChange(e.target.files?.[0] || null)}
          />
          <UploadCloud className="w-7 h-7 text-tealbrand-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-charcoal-900">{file ? `Selected: ${file.name}` : 'Click to choose your file or image'}</p>
          <p className="text-xs text-slate-500 mt-1">Max 50 MB — stored privately for your order only</p>
        </label>

        {previewUrl && (
          <img src={previewUrl} alt="Uploaded preview" className="w-28 h-28 object-cover rounded-xl border border-slate-200" />
        )}

        <div>
          <label className="block text-xs font-semibold mb-1.5">What do you want us to make? *</label>
          <input name="title" required placeholder="e.g., Custom bracket, replacement gear, enclosure..." className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">Material</label>
            <select name="material" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
              <option>Not sure — Recommend best</option>
              <option>PLA+ (Standard Matte)</option>
              <option>PETG (Strong &amp; Functional)</option>
              <option>ABS (Industrial Grade)</option>
              <option>SLA Resin (Ultra-Fine Detail)</option>
              <option>TPU (Flexible)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Colour</label>
            <select name="color" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
              <option>Matte Black / Charcoal</option>
              <option>Arctic White</option>
              <option>SkoolLabs Teal</option>
              <option>Slate Grey</option>
              <option>Custom (Mention in notes)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Quantity *</label>
            <input name="quantity" type="number" min="1" defaultValue="1" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">Dimensions (mm, optional)</label>
            <input name="dimensions_mm" placeholder="e.g., 120 x 80 x 15 mm" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">City &amp; PIN Code *</label>
            <input name="city_pin" required placeholder="e.g., Panipat, 132103" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">Full Name *</label>
            <input name="customer_name" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Phone / WhatsApp *</label>
            <input name="customer_phone" type="tel" required placeholder="+91" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Email *</label>
            <input name="customer_email" type="email" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5">Additional Instructions</label>
          <textarea name="notes" rows={3} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
        </div>

        {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

        <button disabled={submitting} type="submit" className="w-full py-3.5 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50">
          <Send className="w-4 h-4 text-tealbrand-400" />
          Place Custom Order
        </button>
      </form>

      {/* Focused Review & Confirm Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/75 backdrop-blur-sm px-4">
          <div className="w-full max-w-md rounded-2xl bg-charcoal-950 text-white border border-slate-800 shadow-2xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-tealbrand-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-400">
                Review &amp; Confirm Order Request
              </span>
            </div>

            <div className="p-4 rounded-xl bg-tealbrand-500/10 border border-tealbrand-400/40 space-y-1.5">
              <h2 className="text-base font-extrabold text-white leading-snug">
                No upfront payment today. Pricing is finalized after our team reviews your model.
              </h2>
              <p className="text-xs font-semibold text-tealbrand-300">
                We will contact you within 12 hours with your final quote.
              </p>
            </div>

            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <p>
                Because every custom 3D print is unique, our team inspects your model for <strong className="text-white">geometry, material weight, supports, and print time</strong> to give you an accurate, fair quote—never an automated guess.
              </p>
              <p>
                Once you confirm below, your request enters our review queue. Your order will only be finalized for printing after you approve the quote we send. Please ensure your <strong className="text-white">mobile number &amp; email</strong> are accurate so we can reach you promptly.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setShowConfirmModal(false)}
                className="w-full sm:w-1/2 py-3 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-semibold transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleFinalSubmit}
                className="w-full sm:w-1/2 py-3 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-500 text-white text-xs font-bold transition-colors disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Confirm Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm text-slate-500">Loading order form...</div>}>
      <OrderFormInner />
    </Suspense>
  );
}