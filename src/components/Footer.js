import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import company from "@/data/company";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-panel/80 mt-auto relative">
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-shop-green" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-10 w-10 items-center justify-center bg-panel text-ink font-display font-bold text-xl leading-none relative">
                J
                <div className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-safety" />
              </div>
              <div>
                <span className="font-display font-bold text-panel text-lg uppercase tracking-wide leading-none block">
                  {company.shortName}
                </span>
                <span className="block text-[9px] font-mono text-panel/40 uppercase tracking-[0.2em] leading-none mt-0.5">
                  Engineering Works
                </span>
              </div>
            </div>
            <p className="text-xs text-panel/50 max-w-xs leading-relaxed">
              Manufacturer and supplier of precision-engineered caster bearings, pins, revolving casters, furniture fittings, and door stoppers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-panel uppercase tracking-widest text-[11px] mb-4 pb-2 border-b border-panel/10">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "Products" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-panel/50 hover:text-safety transition-colors font-mono"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display font-bold text-panel uppercase tracking-widest text-[11px] mb-4 pb-2 border-b border-panel/10">
              Categories
            </h3>
            <ul className="space-y-2">
              {company.categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="text-xs text-panel/50 hover:text-safety transition-colors font-mono"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-panel uppercase tracking-widest text-[11px] mb-4 pb-2 border-b border-panel/10">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone size={12} className="text-safety mt-0.5 shrink-0" />
                <div>
                  <a
                    href={`tel:${company.phone}`}
                    className="text-xs text-panel/70 hover:text-safety transition-colors font-mono"
                  >
                    {company.phoneFormatted}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={12} className="text-safety mt-0.5 shrink-0" />
                <span className="text-xs text-panel/50">{company.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={12} className="text-safety mt-0.5 shrink-0" />
                <span className="text-xs text-panel/50">{company.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-panel/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] text-panel/30 font-mono uppercase tracking-wider">
            &copy; {year} {company.name}. All rights reserved.
          </p>
          <p className="text-[10px] text-panel/20 font-mono uppercase tracking-wider">
            GST Registered &middot; Est. {company.founded} &middot; {company.location.split(",")[1]?.trim() || "Maharashtra"}
          </p>
        </div>
      </div>
    </footer>
  );
}
