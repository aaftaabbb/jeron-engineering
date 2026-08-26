"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import ProductCard from "./ProductCard";
import { getFeaturedProducts } from "@/data/products";

export default function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section className="py-14 sm:py-18 lg:py-24 bg-plate">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 bg-safety" />
                <span className="ds-label">Section 04</span>
              </div>
              <h2 className="catalog-heading text-3xl sm:text-4xl lg:text-5xl">
                Featured Products
              </h2>
              <p className="mt-3 text-steel text-sm">
                Selected items from our catalog.
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wide text-shop-green hover:text-safety transition-colors border-b border-shop-green/30 pb-0.5 hover:border-safety/30"
            >
              View Full Catalog
              <ArrowRight size={12} />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 80}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wide text-shop-green hover:text-safety transition-colors"
          >
            View Full Catalog
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  );
}
