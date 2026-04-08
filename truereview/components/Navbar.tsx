'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'About', href: '/#about' },
  { label: 'FAQs', href: '/faqs' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-md bg-[#1B4D3E]/85' : 'bg-[#1B4D3E]'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="6" fill="#F5A623" />
            <path d="M14 6 L18 11 H16 V17 H18 L14 22 L10 17 H12 V11 H10 Z" fill="#1A1A1A" />
          </svg>
          <span className="font-epilogue font-bold text-white text-xl">TrueReview</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-inter text-white/80 hover:text-white transition-colors text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>

        <Link
          href="/analyze"
          className="hidden md:inline-flex items-center gap-2 bg-[#F5A623] text-[#1A1A1A] font-epilogue font-bold text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
        >
          Analyze Now
        </Link>

        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            {menuOpen
              ? <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              : <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#1B4D3E] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-inter text-white/80 text-sm hover:text-white transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/analyze"
            className="inline-flex items-center justify-center bg-[#F5A623] text-[#1A1A1A] font-epilogue font-bold text-sm px-5 py-2.5 rounded-full"
            onClick={() => setMenuOpen(false)}
          >
            Analyze Now
          </Link>
        </div>
      )}
    </nav>
  );
}
