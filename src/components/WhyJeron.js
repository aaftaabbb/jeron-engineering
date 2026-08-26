"use client";

import { Cog, ShieldCheck, Wrench, IndianRupee } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import company from "@/data/company";

const icons = [Cog, ShieldCheck, Wrench, IndianRupee];

export default function WhyJeron() {
  return (
    <section className="py-14 sm:py-18 lg:py-24 bg-panel bg-brushed">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 bg-safety" />
              <span className="ds-label">Section 03</span>
            </div>
            <h2 className="catalog-heading text-3xl sm:text-4xl lg:text-5xl">
              Why Jeron
            </h2>
            <p className="mt-3 text-steel text-sm max-w-lg">
              What sets us apart as a manufacturer.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-steel-line">
          {company.valueProps.map((prop, i) => {
            const Icon = icons[i] || Cog;
            return (
              <ScrollReveal key={prop.title} delay={i * 100}>
                <div className={`p-6 border-b sm:border-b-0 border-steel-line ${i < 3 ? "sm:border-r" : ""}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-[10px] text-steel/40 tracking-wider">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="w-10 h-10 rounded-sm bg-ink flex items-center justify-center">
                      <Icon size={18} className="text-safety" />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-ink text-sm uppercase tracking-wide mb-2 leading-tight">
                    {prop.title}
                  </h3>
                  <p className="text-xs text-steel leading-relaxed">
                    {prop.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
