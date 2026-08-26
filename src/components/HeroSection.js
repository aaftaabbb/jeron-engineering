"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import company from "@/data/company";

const BEARING_BALLS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * 30 * Math.PI) / 180;
  const r = 102;
  const x = Math.round((200 + r * Math.cos(angle)) * 100) / 100;
  const y = Math.round((200 + r * Math.sin(angle)) * 100) / 100;
  return { x, y };
});

function BearingTechnicalDrawing() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden="true">
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(61,90,76,0.08)" strokeWidth="0.5" />
        </pattern>
      </defs>

      <rect width="400" height="400" fill="url(#grid)" />

      {/* Outer ring — bearing race */}
      <circle cx="200" cy="200" r="170" fill="none" stroke="#3D5A4C" strokeWidth="2.5" opacity="0.3" />
      <circle cx="200" cy="200" r="158" fill="none" stroke="#3D5A4C" strokeWidth="0.75" opacity="0.15" strokeDasharray="4 4" />
      <circle cx="200" cy="200" r="145" fill="none" stroke="#3D5A4C" strokeWidth="1.5" opacity="0.35" />
      <circle cx="200" cy="200" r="140" fill="none" stroke="#3D5A4C" strokeWidth="0.5" opacity="0.12" />

      {/* Inner race */}
      <circle cx="200" cy="200" r="65" fill="none" stroke="#3D5A4C" strokeWidth="1.5" opacity="0.35" />
      <circle cx="200" cy="200" r="55" fill="none" stroke="#3D5A4C" strokeWidth="0.75" opacity="0.2" strokeDasharray="3 3" />
      <circle cx="200" cy="200" r="45" fill="none" stroke="#3D5A4C" strokeWidth="2.5" opacity="0.3" />

      {/* Center hub */}
      <circle cx="200" cy="200" r="20" fill="#3D5A4C" opacity="0.9" />
      <circle cx="200" cy="200" r="11" fill="#EDEBE4" />
      <circle cx="200" cy="200" r="7" fill="none" stroke="#3D5A4C" strokeWidth="1" opacity="0.5" />

      {/* Ball bearings — rotating group */}
      <g className="animate-slow-spin" style={{ transformOrigin: "200px 200px" }}>
        {BEARING_BALLS.map((ball, i) => (
          <g key={i}>
            <circle cx={ball.x} cy={ball.y} r="12" fill="#14181C" opacity="0.75" />
            <circle cx={ball.x} cy={ball.y} r="10" fill="none" stroke="#3D5A4C" strokeWidth="1.5" opacity="0.6" />
            <circle cx={ball.x - 2.5} cy={ball.y - 2.5} r="3.5" fill="#EDEBE4" opacity="0.12" />
          </g>
        ))}
      </g>

      {/* Dimension annotation lines */}
      <line x1="200" y1="25" x2="200" y2="5" stroke="#C4451C" strokeWidth="0.75" opacity="0.6" />
      <line x1="200" y1="375" x2="200" y2="395" stroke="#C4451C" strokeWidth="0.75" opacity="0.6" />
      <line x1="25" y1="200" x2="5" y2="200" stroke="#C4451C" strokeWidth="0.75" opacity="0.6" />
      <line x1="375" y1="200" x2="395" y2="200" stroke="#C4451C" strokeWidth="0.75" opacity="0.6" />

      {/* Dimension text */}
      <text x="200" y="16" textAnchor="middle" fill="#C4451C" opacity="0.5" fontSize="7" fontFamily="monospace" letterSpacing="1">&#8633;340</text>
      <text x="388" y="197" textAnchor="end" fill="#C4451C" opacity="0.5" fontSize="7" fontFamily="monospace" letterSpacing="1">&#8633;340</text>

      {/* Corner brackets */}
      <path d="M 30 55 L 30 30 L 55 30" fill="none" stroke="#C4451C" strokeWidth="0.75" opacity="0.4" />
      <path d="M 370 55 L 370 30 L 345 30" fill="none" stroke="#C4451C" strokeWidth="0.75" opacity="0.4" />
      <path d="M 30 345 L 30 370 L 55 370" fill="none" stroke="#C4451C" strokeWidth="0.75" opacity="0.4" />
      <path d="M 370 345 L 370 370 L 345 370" fill="none" stroke="#C4451C" strokeWidth="0.75" opacity="0.4" />

      {/* Drawing label */}
      <text x="200" y="390" textAnchor="middle" fill="#C4451C" opacity="0.45" fontSize="8" fontFamily="monospace" letterSpacing="3">
        DWG: CB-SERIES
      </text>
    </svg>
  );
}

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { setLoaded(true); return; }
    const timer = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const stagger = (delay) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
  });

  return (
    <section className="relative overflow-hidden bg-ink">
      {/* Blueprint grid overlay */}
      <div className="absolute inset-0 bg-blueprint opacity-40" />

      {/* Top hazard stripe */}
      <div className="absolute top-0 left-0 right-0 h-1.5 stripe-accent" />

      {/* Corner registration marks */}
      <div className="absolute top-5 left-5 w-8 h-8 border-t-2 border-l-2 border-shop-green/30 hidden lg:block" />
      <div className="absolute top-5 right-5 w-8 h-8 border-t-2 border-r-2 border-shop-green/30 hidden lg:block" />
      <div className="absolute bottom-5 left-5 w-8 h-8 border-b-2 border-l-2 border-shop-green/30 hidden lg:block" />
      <div className="absolute bottom-5 right-5 w-8 h-8 border-b-2 border-r-2 border-shop-green/30 hidden lg:block" />

      {/* Vertical side text */}
      <div className="absolute left-5 top-1/2 -translate-y-1/2 -rotate-90 origin-center hidden xl:block">
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-panel/15 whitespace-nowrap">
          Jeron Engineering Works &middot; Technical Reference
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 xl:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left — Content */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div style={stagger(0)}>
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-10 h-px bg-safety" />
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-safety font-medium">
                  Est. {company.founded} &middot; {company.location.split(",")[0]}
                </span>
              </div>
            </div>

            <h1
              className="font-display font-bold text-panel uppercase mb-6"
              style={{
                ...stagger(0.1),
                fontSize: "clamp(2.8rem, 6vw + 1rem, 5.5rem)",
                lineHeight: 0.88,
                letterSpacing: "0.02em",
              }}
            >
              <span className="block">{company.intro.headline.split(" ").slice(0, 2).join(" ")}</span>
              <span className="block text-shop-green-light mt-1">
                {company.intro.headline.split(" ").slice(2).join(" ")}
              </span>
            </h1>

            <p
              className="text-panel/55 text-base sm:text-lg leading-relaxed max-w-md mb-10"
              style={stagger(0.2)}
            >
              {company.intro.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-12" style={stagger(0.3)}>
              <Link
                href="/products"
                className="group inline-flex items-center gap-2.5 bg-safety px-8 py-4 text-sm font-display font-bold uppercase tracking-wide text-panel hover:bg-safety-light transition-all duration-200"
              >
                View Products
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`tel:${company.phone}`}
                className="inline-flex items-center gap-2 border-2 border-panel/15 px-8 py-4 text-sm font-display font-bold uppercase tracking-wide text-panel/80 hover:text-panel hover:border-panel/30 hover:bg-white/5 transition-all duration-200"
              >
                <Phone size={14} strokeWidth={2.5} />
                Call Now
              </a>
            </div>

            {/* Stats row */}
            <div className="flex items-stretch border-t border-panel/10 pt-6" style={stagger(0.4)}>
              {[
                { val: "24+", label: "Years" },
                { val: "5", label: "Product Lines" },
                { val: "100%", label: "In-House" },
              ].map((stat, i) => (
                <div key={stat.label} className="flex items-stretch">
                  <div className="px-4 sm:px-6 text-center">
                    <span className="block font-display font-bold text-panel text-2xl sm:text-3xl leading-none">
                      {stat.val}
                    </span>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-panel/30 mt-1.5">
                      {stat.label}
                    </span>
                  </div>
                  {i < 2 && <div className="w-px bg-panel/10" />}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Technical Drawing */}
          <div
            className="lg:col-span-6 xl:col-span-7 flex items-center justify-center relative"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "scale(1)" : "scale(0.9)",
              transition: "opacity 1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s, transform 1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s",
            }}
          >
            <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[440px] lg:h-[440px] xl:w-[500px] xl:h-[500px]">
              <BearingTechnicalDrawing />

              {/* Floating info tags */}
              <div className="absolute top-4 right-4 sm:top-8 sm:right-8 bg-ink-light border border-shop-green/30 px-3 py-2 hidden sm:block">
                <span className="ds-label block text-shop-green-light">Type</span>
                <span className="font-mono text-xs text-panel/80">Ball Bearing</span>
              </div>
              <div className="absolute bottom-8 left-4 sm:left-8 bg-ink-light border border-shop-green/30 px-3 py-2 hidden sm:block">
                <span className="ds-label block text-shop-green-light">Series</span>
                <span className="font-mono text-xs text-panel/80">CB-2 / CB-4 / CB-6</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-shop-green/30 to-transparent" />
    </section>
  );
}
