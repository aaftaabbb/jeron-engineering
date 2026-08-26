"use client";

import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import company from "@/data/company";

export default function CTABanner() {
  return (
    <section className="relative bg-ink overflow-hidden">
      {/* Blueprint grid */}
      <div className="absolute inset-0 bg-blueprint opacity-30" />

      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-1 stripe-accent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-safety" />
              <span className="ds-label text-safety">Enquiry</span>
              <div className="w-8 h-px bg-safety" />
            </div>

            <h2 className="catalog-heading text-3xl sm:text-4xl text-panel mb-4">
              Need a Custom Quote?
            </h2>
            <p className="text-panel/50 text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
              We manufacture to your specifications. Contact us for custom dimensions, materials, or volume pricing.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-safety px-8 py-4 text-sm font-display font-bold uppercase tracking-wide text-panel hover:bg-safety-light transition-all duration-200"
              >
                Send Enquiry
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`tel:${company.phone}`}
                className="inline-flex items-center gap-2 border-2 border-panel/15 px-8 py-4 text-sm font-display font-bold uppercase tracking-wide text-panel/80 hover:text-panel hover:border-panel/30 transition-all duration-200"
              >
                <Phone size={14} strokeWidth={2.5} />
                {company.phoneFormatted}
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
