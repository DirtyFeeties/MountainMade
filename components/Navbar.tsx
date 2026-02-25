"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const leftLinks = [
  { href: "/weddings", label: "Weddings" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const rightLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/packages", label: "Packages" },
  { href: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showToTop, setShowToTop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      setShowToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Main navbar */}
      <nav
        aria-label="Main navigation"
        className={`sticky top-0 z-40 w-full bg-brand-cream transition-shadow duration-300 ${
          scrolled ? "shadow-sm" : ""
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-6 py-4 grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Left nav links — desktop */}
          <div className="hidden md:flex items-center gap-8">
            {leftLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="link-underline text-[11px] tracking-[0.18em] uppercase font-body text-brand-charcoal"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Logo */}
          <Link
            href="/"
            className="font-display text-3xl tracking-[0.1em] text-brand-charcoal text-center justify-self-center"
          >
            MountainMade
          </Link>

          {/* Right nav links — desktop */}
          <div className="hidden md:flex items-center justify-end gap-8">
            {rightLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="link-underline text-[11px] tracking-[0.18em] uppercase font-body text-brand-charcoal"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden ml-auto text-brand-charcoal"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-brand-cream flex flex-col items-center justify-center gap-10">
          <button
            className="absolute top-5 right-6 text-brand-charcoal"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="4" y1="4" x2="20" y2="20" />
              <line x1="20" y1="4" x2="4" y2="20" />
            </svg>
          </button>
          {[...leftLinks, ...rightLinks].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-3xl tracking-[0.08em] text-brand-charcoal uppercase"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}

      {/* Scroll to top button */}
      {showToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-1 text-brand-mid hover:text-brand-charcoal transition-colors"
          aria-label="Scroll to top"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="18 15 12 9 6 15" />
          </svg>
          <span className="text-[9px] tracking-[0.18em] uppercase font-body">To Top</span>
        </button>
      )}
    </>
  );
}
