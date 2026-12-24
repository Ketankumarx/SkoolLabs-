'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, UploadCloud, User } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/skoollabs-logo.png"
              alt="SkoolLabs Official Logo"
              className="h-12 w-auto object-contain shrink-0"
            />
            <span className="hidden sm:flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-tight text-charcoal-900">
                Skool<span className="text-tealbrand-600">Labs</span>
              </span>
              <span className="text-[10px] font-medium tracking-wider uppercase text-slate-400">
                Custom 3D Printing
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/" className="px-3.5 py-2 text-sm font-medium rounded-lg text-charcoal-900 hover:text-tealbrand-600 hover:bg-slate-50">
              Home
            </Link>
            <Link href="/order" className="px-3.5 py-2 text-sm font-medium rounded-lg text-slate-600 hover:text-tealbrand-600 hover:bg-slate-50">
              Place an Order
            </Link>
            <Link href="/#how-it-works" className="px-3.5 py-2 text-sm font-medium rounded-lg text-slate-600 hover:text-tealbrand-600 hover:bg-slate-50">
              How It Works
            </Link>
            <Link href="/contact" className="px-3.5 py-2 text-sm font-medium rounded-lg text-slate-600 hover:text-tealbrand-600 hover:bg-slate-50">
              Contact Us
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/order"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-tealbrand-600 text-white text-sm font-semibold hover:bg-tealbrand-700 transition"
            >
              <UploadCloud className="w-4 h-4" /> Order Now
            </Link>
            <Link
              href="/my-orders"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-charcoal-900 text-sm font-medium hover:border-charcoal-900 transition"
            >
              <User className="w-4 h-4" /> My Orders
            </Link>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-charcoal-800"
              aria-label="Toggle Menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg">
          <Link href="/" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm font-medium text-charcoal-900 hover:bg-slate-50">Home</Link>
          <Link href="/order" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Place an Order</Link>
          <Link href="/#how-it-works" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">How It Works</Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Contact Us</Link>
          <Link href="/my-orders" onClick={() => setOpen(false)} className="block text-center mt-2 px-4 py-2.5 rounded-lg bg-charcoal-900 text-white text-sm font-medium">My Orders / Login</Link>
        </div>
      )}
    </header>
  );
}
