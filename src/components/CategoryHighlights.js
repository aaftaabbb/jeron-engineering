"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import company from "@/data/company";

const categoryIcons = {
  "caster-bearings": ( // Bearing cross-section
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <circle cx="24" cy="24" r="4" fill="currentColor" opacity="0.7" />
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const rad = (a * Math.PI) / 180;
        return <circle key={a} cx={24 + 15 * Math.cos(rad)} cy={24 + 15 * Math.sin(rad)} r="3" fill="currentColor" opacity="0.5" />;
      })}
    </svg>
  ),
  "fix-caster-pins": ( // Pin profile
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <rect x="20" y="8" width="8" height="32" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <line x1="20" y1="14" x2="28" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <line x1="20" y1="18" x2="28" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <circle cx="24" cy="28" r="2" fill="currentColor" opacity="0.5" />
      <line x1="16" y1="8" x2="16" y2="40" stroke="currentColor" strokeWidth="0.5" opacity="0.2" strokeDasharray="2 2" />
      <line x1="32" y1="8" x2="32" y2="40" stroke="currentColor" strokeWidth="0.5" opacity="0.2" strokeDasharray="2 2" />
    </svg>
  ),
  "revolving-casters": ( // Swivel caster side view
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <circle cx="24" cy="28" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="24" cy="28" r="3" fill="currentColor" opacity="0.5" />
      <line x1="24" y1="18" x2="24" y2="10" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <line x1="18" y1="10" x2="30" y2="10" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <path d="M 20 10 Q 24 14 28 10" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    </svg>
  ),
  "furniture-fittings": ( // L-bracket
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <path d="M 14 36 L 14 14 L 34 14" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <circle cx="14" cy="20" r="2" fill="currentColor" opacity="0.4" />
      <circle cx="14" cy="28" r="2" fill="currentColor" opacity="0.4" />
      <circle cx="22" cy="14" r="2" fill="currentColor" opacity="0.4" />
      <circle cx="30" cy="14" r="2" fill="currentColor" opacity="0.4" />
    </svg>
  ),
  "door-stopper": ( // Door stopper profile
    <svg viewBox="0 0 48 48" className="w-8 h-8">
      <rect x="18" y="30" width="12" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="24" cy="24" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="24" cy="24" r="2" fill="currentColor" opacity="0.5" />
      <line x1="24" y1="30" x2="24" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    </svg>
  ),
};

export default function CategoryHighlights() {
  return (
    <section className="py-14 sm:py-18 lg:py-24 bg-plate bg-hatch">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 bg-safety" />
              <span className="ds-label">Section 02</span>
            </div>
            <h2 className="catalog-heading text-3xl sm:text-4xl lg:text-5xl">
              Product Categories
            </h2>
            <p className="mt-3 text-steel text-sm max-w-lg leading-relaxed">
              Five product lines covering caster assemblies, hardware fittings, and door hardware for industrial and furniture applications.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {company.categories.map((cat, i) => {
            const Icon = categoryIcons[cat.slug];
            return (
              <ScrollReveal key={cat.slug} delay={i * 80}>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="group block bg-panel border border-steel-line p-5 hover:border-shop-green/50 hover:shadow-md transition-all duration-250 relative overflow-hidden"
                >
                  {/* Corner number */}
                  <span className="absolute top-0 right-0 font-mono text-[10px] text-steel/40 tracking-wider px-2 py-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 w-0 h-[2px] bg-shop-green group-hover:w-full transition-all duration-300" />

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-sm bg-plate border border-steel-line flex items-center justify-center text-shop-green shrink-0 group-hover:border-shop-green/40 transition-colors">
                      {Icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-bold text-ink text-sm uppercase tracking-wide group-hover:text-shop-green transition-colors leading-tight">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-steel mt-1 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                    <ArrowRight
                      size={14}
                      className="text-steel group-hover:text-shop-green mt-1 transition-all duration-200 shrink-0 group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}

          {/* Custom Solutions card */}
          <ScrollReveal delay={company.categories.length * 80}>
            <Link
              href="/contact"
              className="group block bg-ink border border-ink p-5 hover:border-shop-green/50 hover:shadow-md transition-all duration-250 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-safety group-hover:w-full transition-all duration-300" />
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-ink-light border border-panel/10 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 48 48" className="w-8 h-8 text-panel/50">
                    <line x1="12" y1="24" x2="36" y2="24" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="24" y1="12" x2="24" y2="36" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-panel text-sm uppercase tracking-wide leading-tight">
                    Custom Solutions
                  </h3>
                  <p className="text-xs text-panel/50 mt-1 leading-relaxed">
                    Non-standard dimensions, materials, or specs manufactured to order.
                  </p>
                </div>
                <ArrowRight
                  size={14}
                  className="text-panel/30 group-hover:text-safety mt-1 transition-all duration-200 shrink-0 group-hover:translate-x-0.5"
                />
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
