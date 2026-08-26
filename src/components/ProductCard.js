import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import company from "@/data/company";

export default function ProductCard({ product }) {
  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in ${product.name} (${product.partNo}). Please share details.`
  );

  return (
    <div className="group bg-panel border border-steel-line overflow-hidden hover:border-shop-green/50 hover:shadow-lg transition-all duration-250">
      {/* Catalog number stamp */}
      <div className="catalog-num">{product.partNo}</div>

      {/* Image area */}
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/3] bg-graph bg-plate-warm overflow-hidden">
          {/* Real product image */}
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
            />
          )}

          {/* Fallback crosshair + placeholder */}
          <div className="absolute inset-0 crosshair" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-ink/5 border border-steel-line/50 flex items-center justify-center mb-2 group-hover:border-shop-green/40 transition-colors">
              <span className="font-display font-bold text-shop-green text-lg">
                {product.partNo.split("-")[0]}
              </span>
            </div>
          </div>

          {/* Bottom ruled line */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-steel-line" />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-shop-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-250" />
        </div>
      </Link>

      {/* Card body — datasheet style */}
      <div className="p-4 pt-3">
        {/* Part number + category row */}
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-mono text-[10px] text-safety uppercase tracking-[0.15em] font-medium">
            {product.partNo}
          </span>
          <span className="ds-label">
            {product.category.replace(/-/g, " ")}
          </span>
        </div>

        {/* Product name */}
        <Link href={`/products/${product.id}`}>
          <h3 className="font-display font-bold text-ink text-[15px] uppercase tracking-wide leading-[1.1] mb-2 group-hover:text-shop-green transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-xs text-steel leading-relaxed mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Specs preview — first 2 specs inline */}
        {product.specs && product.specs.length > 0 && (
          <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3">
            {product.specs.slice(0, 2).map((spec) => (
              <span key={spec.label} className="text-[10px]">
                <span className="text-steel">{spec.label}:</span>{" "}
                <span className="font-mono text-ink font-medium">{spec.value}</span>
              </span>
            ))}
          </div>
        )}

        {/* Price + CTA row */}
        <div className="flex items-center justify-between pt-3 border-t border-steel-line">
          {product.price ? (
            <div>
              <span className="font-mono text-base font-medium text-ink">
                <span className="text-xs text-steel align-top">&#8377;</span>
                {product.price.toLocaleString("en-IN")}
              </span>
              <span className="font-mono text-[10px] text-steel ml-1">/ {product.unit}</span>
            </div>
          ) : (
            <span className="font-mono text-[10px] text-steel uppercase tracking-wider">
              Price on request
            </span>
          )}
          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${company.whatsapp}?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-7 h-7 rounded-sm bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
            >
              <MessageCircle size={13} />
            </a>
            <Link
              href={`/products/${product.id}`}
              className="inline-flex items-center gap-1 text-[11px] font-display font-bold uppercase tracking-wide text-shop-green hover:text-safety transition-colors"
            >
              Details
              <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
