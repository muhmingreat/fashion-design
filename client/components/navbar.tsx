'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Logo } from './logo';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Sticky Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(17,24,39,0.85)] backdrop-blur-[12px] border-b border-[rgba(255,255,255,0.06)]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Logo size={32} />
            <div className="flex items-baseline gap-0.5">
              <span className="text-lg font-bold text-[#F9FAFB]">Stitch</span>
              <span className="text-lg font-black text-[#4F46E5]">Spec</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#how-it-works" className="text-[#D1D5DB] hover:text-[#F9FAFB] transition-colors text-sm">
              How it works
            </Link>
            <Link href="/#features" className="text-[#D1D5DB] hover:text-[#F9FAFB] transition-colors text-sm">
              Features
            </Link>
            <Link href="/#for-tailors" className="text-[#D1D5DB] hover:text-[#F9FAFB] transition-colors text-sm">
              For Tailors
            </Link>

            <Link
              href="/dashboard"
              className="btn-primary text-sm h-10 px-5 flex items-center gap-2"
            >
              Get Started
              <span>→</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#D1D5DB] hover:text-[#F9FAFB] transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-[#1F2937] border-t border-[#4B5563] py-4 px-4 animate-slide-down">
            <div className="flex flex-col gap-4">
              <Link
                href="/#how-it-works"
                className="text-[#D1D5DB] hover:text-[#F9FAFB] transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                How it works
              </Link>
              <Link
                href="/#features"
                className="text-[#D1D5DB] hover:text-[#F9FAFB] transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Features
              </Link>
              <Link
                href="/#for-tailors"
                className="text-[#D1D5DB] hover:text-[#F9FAFB] transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                For Tailors
              </Link>
              <Link
                href="/dashboard"
                className="btn-primary text-sm h-10 px-5 flex items-center justify-center gap-2 mt-2"
                onClick={() => setIsOpen(false)}
              >
                Get Started
                <span>→</span>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16" />
    </>
  );
}
