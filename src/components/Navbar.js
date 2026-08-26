"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import company from "@/data/company";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-panel/95 backdrop-blur-sm border-b border-steel-line shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center bg-ink text-panel font-display font-bold text-xl leading-none relative">
              J
              <div className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-safety" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-ink text-lg uppercase tracking-wide leading-none block">
                {company.shortName}
              </span>
              <span className="block text-[9px] font-mono text-steel uppercase tracking-[0.2em] leading-none mt-0.5">
                Engineering Works
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-xs font-display font-bold uppercase tracking-widest transition-colors relative ${
                  pathname === link.href
                    ? "text-safety"
                    : "text-ink hover:text-shop-green"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <div className="absolute bottom-0 left-2 right-2 h-[2px] bg-safety" />
                )}
              </Link>
            ))}
          </div>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${company.phone}`}
              className="hidden sm:inline-flex items-center gap-2 bg-safety px-5 py-2.5 text-xs font-display font-bold uppercase tracking-widest text-panel hover:bg-safety-light transition-colors"
            >
              <Phone size={13} strokeWidth={2.5} />
              Call Now
            </a>

            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 text-ink hover:text-shop-green transition-colors"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-steel-line bg-panel">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-3 py-3 text-sm font-display font-bold uppercase tracking-widest transition-colors border-l-2 ${
                  pathname === link.href
                    ? "text-safety border-safety bg-safety/5"
                    : "text-ink border-transparent hover:text-shop-green hover:border-shop-green/30"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${company.phone}`}
              className="flex items-center justify-center gap-2 mt-3 bg-safety px-4 py-3 text-sm font-display font-bold uppercase tracking-widest text-panel hover:bg-safety-light transition-colors"
            >
              <Phone size={13} strokeWidth={2.5} />
              Call Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
