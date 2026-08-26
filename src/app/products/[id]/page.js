import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";
import products, { getProductById } from "@/data/products";
import company from "@/data/company";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const category = company.categories.find((c) => c.slug === product.category);
  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in ${product.name} (${product.partNo}). Please share details.`
  );

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-plate min-h-[60vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-[10px] font-mono uppercase tracking-[0.15em] text-steel">
          <Link href="/products" className="hover:text-shop-green transition-colors">
            Catalog
          </Link>
          <span className="mx-2 text-steel/40">/</span>
          {category && (
            <>
              <Link
                href={`/products?category=${product.category}`}
                className="hover:text-shop-green transition-colors"
              >
                {category.name}
              </Link>
              <span className="mx-2 text-steel/40">/</span>
            </>
          )}
          <span className="text-safety">{product.partNo}</span>
        </nav>

        {/* Product layout — spec sheet style */}
        <div className="bg-panel border border-steel-line">
          {/* Header bar — catalog reference */}
          <div className="bg-ink px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-mono text-safety text-xs font-medium tracking-wider">
                {product.partNo}
              </span>
              <div className="w-px h-3 bg-panel/15" />
              <span className="font-mono text-[10px] text-panel/40 uppercase tracking-wider">
                {category?.name || product.category}
              </span>
            </div>
            <span className="font-mono text-[10px] text-panel/30 uppercase tracking-wider hidden sm:block">
              Technical Data Sheet
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left — Image area */}
            <div className="bg-graph bg-plate-warm aspect-square lg:aspect-auto lg:min-h-[400px] flex items-center justify-center relative border-b lg:border-b-0 lg:border-r border-steel-line overflow-hidden">
              {/* Real product image */}
              {product.image && (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              )}

              {/* Fallback placeholder */}
              <div className="crosshair absolute inset-0" />
              <div className="flex flex-col items-center text-center p-6 relative z-10">
                <div className="w-28 h-28 rounded-full bg-ink/5 border-2 border-steel-line/50 flex items-center justify-center mb-4">
                  <span className="font-display font-bold text-shop-green text-4xl">
                    {product.partNo.split("-")[0]}
                  </span>
                </div>
                <span className="font-mono text-xs text-steel uppercase tracking-wider">
                  {product.partNo}
                </span>
                <p className="text-[10px] text-steel/40 mt-2 font-mono uppercase tracking-wider">
                  Product image pending
                </p>
              </div>
            </div>

            {/* Right — Data sheet */}
            <div className="p-6 sm:p-8">
              {/* Product name */}
              <h1 className="font-display font-bold text-ink text-2xl sm:text-3xl uppercase tracking-wide leading-[0.92] mb-4">
                {product.name}
              </h1>

              {/* Price block */}
              <div className="bg-plate border border-steel-line p-4 mb-6">
                {product.price ? (
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-medium text-ink">
                      <span className="text-sm text-steel align-top">&#8377;</span>
                      {product.price.toLocaleString("en-IN")}
                    </span>
                    <span className="font-mono text-xs text-steel">/ {product.unit}</span>
                  </div>
                ) : (
                  <span className="font-mono text-sm text-steel uppercase tracking-wider">
                    Price on request — contact for quote
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-ink/80 text-sm leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Specifications table */}
              {product.specs && product.specs.length > 0 && (
                <div className="mb-6">
                  <h2 className="font-display font-bold text-ink text-xs uppercase tracking-widest mb-3 pb-2 border-b border-steel-line">
                    Specifications
                  </h2>
                  <div className="border border-steel-line divide-y divide-steel-line">
                    {product.specs.map((spec, i) => (
                      <div
                        key={spec.label}
                        className={`flex items-center justify-between px-4 py-3 ${
                          i % 2 === 0 ? "bg-panel" : "bg-plate-warm"
                        }`}
                      >
                        <span className="text-xs text-steel">{spec.label}</span>
                        <span className="font-mono text-sm text-ink font-medium">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 pt-5 border-t border-steel-line">
                <a
                  href={`https://wa.me/${company.whatsapp}?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] px-6 py-3 text-sm font-display font-bold uppercase tracking-wide text-white hover:bg-[#1DA851] transition-colors"
                >
                  <MessageCircle size={16} />
                  Enquire via WhatsApp
                </a>
                <a
                  href={`tel:${company.phone}`}
                  className="inline-flex items-center gap-2 border-2 border-ink/15 px-6 py-3 text-sm font-display font-bold uppercase tracking-wide text-ink hover:bg-ink/5 transition-colors"
                >
                  <Phone size={14} />
                  Call to Enquire
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Back link */}
        <div className="mt-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-widest text-shop-green hover:text-safety transition-colors"
          >
            <ArrowLeft size={12} />
            Back to Catalog
          </Link>
        </div>
      </div>
    </section>
  );
}
