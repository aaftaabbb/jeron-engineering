"use client";

import ScrollReveal from "./ScrollReveal";

const badges = [
  { value: "2001", label: "Founded", prefix: "Est." },
  { value: "Mfr.", label: "Manufacturer", prefix: "Type" },
  { value: "Custom", label: "Solutions", prefix: "Cap." },
  { value: "On-Time", label: "Delivery", prefix: "SLA" },
];

export default function TrustStrip() {
  return (
    <section className="border-y border-steel-line bg-panel bg-brushed">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4">
          {badges.map((badge, i) => (
            <ScrollReveal key={badge.label} delay={i * 80}>
              <div className={`py-5 px-4 sm:px-6 text-center ${i < 3 ? "sm:border-r border-steel-line" : ""} ${i < 2 ? "border-r border-steel-line" : ""} ${i === 0 ? "border-r border-steel-line sm:border-r" : ""}`}>
                <span className="ds-label block mb-1">{badge.prefix}</span>
                <span className="block font-display font-bold text-ink text-xl sm:text-2xl uppercase tracking-wide leading-none">
                  {badge.value}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-steel mt-1">
                  {badge.label}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
