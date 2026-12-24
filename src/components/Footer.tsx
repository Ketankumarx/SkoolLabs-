import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-slate-300 border-t border-slate-800 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="p-1 rounded-xl bg-white inline-flex items-center justify-center shrink-0">
                <img src="/skoollabs-logo.png" alt="SkoolLabs Official Logo" className="h-11 w-auto object-contain" />
              </span>
              <span className="text-lg font-extrabold text-white">
                Skool<span className="text-tealbrand-500">Labs</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Custom 3D printing and on-demand fabrication from your DXF/CAD files or reference images.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/" className="hover:text-tealbrand-400">Home</Link></li>
              <li><Link href="/order" className="hover:text-tealbrand-400">Place an Order</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-tealbrand-400">How It Works</Link></li>
              <li><Link href="/contact" className="hover:text-tealbrand-400">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Customer Account</h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/my-orders" className="hover:text-tealbrand-400">Track My Orders</Link></li>
              <li><Link href="/order?mode=cad" className="hover:text-tealbrand-400">Upload DXF / CAD File</Link></li>
              <li><Link href="/order?mode=image" className="hover:text-tealbrand-400">Upload Reference Image</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Founders</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <span className="font-semibold text-white">Ketan Kumar</span>
                <br />
                <a href="mailto:ketanpanchal669@gmail.com" className="hover:text-tealbrand-400 transition-colors">
                  ketanpanchal669@gmail.com
                </a>
              </li>
              <li>
                <span className="font-semibold text-white">Shivam Kumar</span>
                <br />
                <a href="mailto:whosunny447@gmail.com" className="hover:text-tealbrand-400 transition-colors">
                  whosunny447@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Ready to Build?</h3>
            <p className="text-xs text-slate-400 mb-3">Upload a DXF, STL, STEP file or any reference image to get started.</p>
            <Link href="/order" className="inline-block px-4 py-2 rounded-lg bg-tealbrand-600 hover:bg-tealbrand-500 text-white text-xs font-semibold">
              Place Custom Order
            </Link>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SkoolLabs. All rights reserved.</p>
          <p>Custom 3D Printing &amp; Fabrication — India</p>
        </div>
      </div>
    </footer>
  );
}