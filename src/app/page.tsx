import Link from 'next/link';
import { FileUp, ImagePlus, MessageCircle, FileCode2, Image as ImageIcon, Headset, ArrowRight, FileCheck2, ShieldCheck, IndianRupee, Truck } from 'lucide-react';

const FAQS = [
  { q: 'Which file formats can I upload?', a: 'You can upload DXF, STL, OBJ, 3MF, STEP/STP, IGES, DWG, SVG, or ZIP files — or simply upload a JPG, PNG, WEBP, or PDF image/sketch of what you want made.' },
  { q: 'What if I only have a photo or idea, not a 3D file?', a: 'Choose "Upload an Image", attach your photo or hand sketch, and mention the approximate dimensions. Our team can prepare the 3D design before printing.' },
  { q: 'How is pricing calculated?', a: 'Pricing is based on material mass, print time, design complexity, and finishing. We confirm the final cost with you on WhatsApp or email before printing starts.' },
  { q: 'Do you deliver across India?', a: 'Yes, SkoolLabs packs and ships custom parts Pan-India with tracked courier delivery.' },
];

export default function HomePage() {
  return (
    <div>
      {/* Compact Balanced Hero */}
      <section className="bg-slate-50/70 border-b border-slate-200/80 subtle-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-charcoal-800 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-tealbrand-500" />
                On-Demand 3D Printing &amp; Custom Fabrication — Pan-India
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-charcoal-900 leading-[1.12]">
                Turn Your Ideas Into <span className="text-tealbrand-600">Reality.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Want to get anything made? Upload your DXF, STL, OBJ, 3MF, or CAD file, send a reference image or sketch, or contact us directly — we manufacture and deliver it to your door.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href="/order?mode=cad" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-charcoal-900 text-white text-sm font-semibold hover:bg-charcoal-800 transition">
                  <FileUp className="w-4 h-4 text-tealbrand-400" /> Upload CAD / DXF File
                </Link>
                <Link href="/order?mode=image" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-tealbrand-600 text-white text-sm font-semibold hover:bg-tealbrand-700 transition">
                  <ImagePlus className="w-4 h-4" /> Upload an Image
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-charcoal-900 border border-slate-300 text-sm font-semibold hover:border-tealbrand-600 transition">
                  <MessageCircle className="w-4 h-4 text-tealbrand-600" /> Contact Us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg">
                <img src="/images/hero-printer.jpg" alt="SkoolLabs 3D printing studio" className="w-full h-auto aspect-[16/10] object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Clear Ways to Order */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600">Order Anything Custom</span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-charcoal-900 mt-1">Three Simple Ways to Start Your Order</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-tealbrand-50 text-tealbrand-600 flex items-center justify-center mb-4"><FileCode2 className="w-5 h-5" /></div>
              <h3 className="text-lg font-bold text-charcoal-900">1. Upload a Design / CAD File</h3>
              <p className="text-sm text-slate-600 mt-2">Upload DXF, STL, OBJ, 3MF, STEP, IGES, DWG, or SVG with your material, colour, and quantity preferences.</p>
            </div>
            <Link href="/order?mode=cad" className="mt-5 block text-center py-2.5 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-white text-xs font-semibold">Upload CAD / DXF File →</Link>
          </div>
          <div className="p-6 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-tealbrand-50 text-tealbrand-600 flex items-center justify-center mb-4"><ImageIcon className="w-5 h-5" /></div>
              <h3 className="text-lg font-bold text-charcoal-900">2. Upload an Image or Sketch</h3>
              <p className="text-sm text-slate-600 mt-2">Upload a photo, hand sketch, screenshot, or PDF drawing of what you want made, along with approximate dimensions.</p>
            </div>
            <Link href="/order?mode=image" className="mt-5 block text-center py-2.5 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white text-xs font-semibold">Upload Reference Image →</Link>
          </div>
          <div className="p-6 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-tealbrand-50 text-tealbrand-600 flex items-center justify-center mb-4"><Headset className="w-5 h-5" /></div>
              <h3 className="text-lg font-bold text-charcoal-900">3. Contact Us Directly</h3>
              <p className="text-sm text-slate-600 mt-2">Need help choosing materials, replicating a broken part, or ordering in bulk? Contact our team directly.</p>
            </div>
            <Link href="/contact" className="mt-5 block text-center py-2.5 rounded-xl border border-slate-300 hover:border-tealbrand-600 text-charcoal-900 text-xs font-semibold">Contact Our Team →</Link>
          </div>
        </div>
      </section>

      {/* What We Manufacture */}
      <section className="bg-slate-50 border-y border-slate-200/80 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600">What We Manufacture</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal-900 mt-1">From Engineering Prototypes to Personalised Parts</h2>
            </div>
            <Link href="/order" className="inline-flex items-center gap-1.5 text-sm font-semibold text-tealbrand-700">
              Start your custom order <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { img: '/images/enclosure.jpg', title: 'Enclosures & Prototypes', desc: 'PETG, ABS & precision mounting housings from DXF/STEP/STL.' },
              { img: '/images/gears.jpg', title: 'Mechanical & Spare Parts', desc: 'Gears, brackets, robotics mounts, and broken-part replacements.' },
              { img: '/images/miniature.jpg', title: 'Resin Miniatures & Figurines', desc: 'Ultra-fine 0.05 mm SLA resin prints for collectibles & scale models.' },
              { img: '/images/lamp.jpg', title: 'Custom Decor & Gifts', desc: 'Personalised lamps, desk accessories, trophies, and corporate gifts.' },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl overflow-hidden bg-white border border-slate-200">
                <img src={c.img} alt={c.title} className="w-full aspect-[4/3] object-cover" />
                <div className="p-4">
                  <h3 className="text-sm font-bold text-charcoal-900">{c.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-charcoal-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-400">Simple Process</span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-1 mb-8">How Ordering Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ['01', 'Upload File or Image', 'Upload a DXF, STL, OBJ, STEP, or any CAD file — or upload a photo/sketch.'],
              ['02', 'Pick Specs & Submit', 'Choose material, colour, approximate size, quantity, and delivery details.'],
              ['03', 'Confirm Pricing & Print', 'We review your file/image, confirm exact cost on WhatsApp/Email, and print.'],
              ['04', 'Quality Check & Delivery', 'Every part is inspected, packed safely, and shipped across India.'],
            ].map(([n, t, d]) => (
              <div key={n} className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-tealbrand-500/20 text-tealbrand-300 text-xs font-bold mb-3">{n}</span>
                <h3 className="text-sm font-bold">{t}</h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why SkoolLabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { Icon: FileCheck2, t: 'Any File or Image', d: 'DXF, STL, OBJ, 3MF, STEP, DWG, SVG, or a phone photo.' },
            { Icon: ShieldCheck, t: 'Precision Quality', d: 'Calibrated FDM & SLA resin machines inspected before dispatch.' },
            { Icon: IndianRupee, t: 'Honest Pricing', d: 'Real quotes based on material, print hours, and complexity.' },
            { Icon: Truck, t: 'Pan-India Delivery', d: 'Protective packaging and tracked shipping across India.' },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="p-5 rounded-2xl border border-slate-200 bg-white">
              <div className="w-10 h-10 rounded-xl bg-tealbrand-50 text-tealbrand-600 flex items-center justify-center mb-3"><Icon className="w-5 h-5" /></div>
              <h3 className="text-sm font-bold text-charcoal-900">{t}</h3>
              <p className="text-xs text-slate-600 mt-1.5">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 border-t border-slate-200/80 py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-charcoal-900 mb-6">Frequently Asked Questions</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="rounded-2xl border border-slate-200 bg-white p-5 group">
              <summary className="text-sm font-bold text-charcoal-900 cursor-pointer list-none flex justify-between items-center">
                {f.q}
                <span className="text-tealbrand-600 font-bold group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
