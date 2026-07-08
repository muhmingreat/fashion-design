'use client';

import Link from 'next/link';
import { Logo } from './logo';

export function Footer() {
  return (
    <footer className="border-t border-[#4B5563] py-12 px-4 md:px-6 bg-[#111827]">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Left */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-2">
              <Logo size={28} />
              <span className="text-sm font-bold text-[#F9FAFB]">
                Stitch<span className="text-[#4F46E5]">Spec</span>
              </span>
            </div>
            <p className="text-sm text-[#9CA3AF] max-w-xs">
              From inspiration image to tailor-ready brief.
            </p>
          </div>

          {/* Right - Link Groups */}
          <div className="grid grid-cols-3 gap-8">
            {/* Product */}
            <div>
              <h4 className="text-xs font-semibold text-[#D1D5DB] uppercase tracking-wider mb-3">Product</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-sm text-[#9CA3AF] hover:text-[#D1D5DB] transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/" className="text-sm text-[#9CA3AF] hover:text-[#D1D5DB] transition-colors">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-xs font-semibold text-[#D1D5DB] uppercase tracking-wider mb-3">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-sm text-[#9CA3AF] hover:text-[#D1D5DB] transition-colors">
                    Docs
                  </Link>
                </li>
                <li>
                  <Link href="/" className="text-sm text-[#9CA3AF] hover:text-[#D1D5DB] transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-xs font-semibold text-[#D1D5DB] uppercase tracking-wider mb-3">Company</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-sm text-[#9CA3AF] hover:text-[#D1D5DB] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/" className="text-sm text-[#9CA3AF] hover:text-[#D1D5DB] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-[#374151] text-xs text-[#9CA3AF]">
          <div>
            © {new Date().getFullYear()} StitchSpec. All rights reserved.
          </div>
          <div>
            Made for tailors. Built with AI.
          </div>
        </div>
      </div>
    </footer>
  );
}
