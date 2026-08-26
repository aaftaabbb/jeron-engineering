"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import products from "@/data/products";
import company from "@/data/company";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";

const allCategories = [{ slug: "all", name: "All Products" }, ...company.categories];

function ProductsContent() {
  const searchParams = useSearchParams();
  const initial = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initial);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat && cat !== activeCategory) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const activeCategoryName = allCategories.find((c) => c.slug === activeCategory)?.name || "All Products";

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-plate min-h-[60vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page header — catalog binder style */}
        <ScrollReveal>
          <div className="mb-8 border-b-2 border-ink pb-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 bg-safety" />
              <span className="ds-label">Catalog</span>
            </div>
            <h1 className="catalog-heading text-3xl sm:text-4xl lg:text-5xl">
              Product Catalog
            </h1>
            <p className="mt-2 text-steel text-sm max-w-lg">
              Browse our full range — {filtered.length} product{filtered.length !== 1 ? "s" : ""} in {activeCategoryName}.
            </p>
          </div>
        </ScrollReveal>

        {/* Category filter tabs */}
        <ScrollReveal delay={100}>
          <div className="mb-8 -mx-4 px-4 overflow-x-auto">
            <div className="flex gap-0 min-w-max border border-steel-line">
              {allCategories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-5 py-2.5 text-[11px] font-display font-bold uppercase tracking-widest transition-colors border-r border-steel-line last:border-r-0 ${
                    activeCategory === cat.slug
                      ? "bg-ink text-panel"
                      : "bg-panel text-steel hover:text-ink hover:bg-plate-dark"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Results count */}
        <div className="mb-6 flex items-center gap-2">
          <div className="w-6 h-px bg-steel-line" />
          <span className="font-mono text-[10px] text-steel uppercase tracking-[0.15em]">
            {filtered.length} item{filtered.length !== 1 ? "s" : ""} found
          </span>
          <div className="flex-1 h-px bg-steel-line" />
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center border border-steel-line bg-panel">
            <p className="text-steel text-sm">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((product, i) => (
              <ScrollReveal key={product.id} delay={Math.min(i * 50, 300)}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center bg-plate min-h-[60vh]">
          <p className="text-steel text-sm">Loading products...</p>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
