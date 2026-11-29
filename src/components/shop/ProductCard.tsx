"use client";

import Link from "next/link";
import { Eye, Plus } from "lucide-react";
import { formatPrice, productsIn, type Product } from "@/data/products";
import { useBag, useUI } from "@/lib/shop-context";
import ProductVisual from "./ProductVisual";
import WishButton from "./WishButton";

export default function ProductCard({
  product,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 80vw",
}: {
  product: Product;
  sizes?: string;
}) {
  const { add } = useBag();
  const { open, setQuickView } = useUI();
  const href = `/shop/${product.slug}`;

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-beige">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden
          className="absolute inset-0 transition-transform duration-[1.2s] ease-(--ease-premium) group-hover:scale-[1.06]"
        >
          {/* Photo when we have one; otherwise the pantry label shows the Hindi name */}
          <ProductVisual
            image={product.image}
            category={product.category}
            hindi={product.hindi}
            serial={productsIn(product.category).findIndex((p) => p.slug === product.slug) + 1}
            alt={`${product.name} by Gharwali बात`}
            sizes={sizes}
          />
        </Link>
        <WishButton slug={product.slug} name={product.name} className="absolute right-2 top-2 max-sm:h-8! max-sm:w-8! sm:right-3 sm:top-3" />
        <button
          type="button"
          onClick={() => setQuickView(product.slug)}
          className="absolute inset-x-3 bottom-3 flex h-11 translate-y-2 items-center justify-center gap-2 rounded-card bg-ivory/95 text-[11px] font-medium uppercase tracking-[0.2em] text-chocolate opacity-0 transition-all duration-500 ease-(--ease-premium) hover:bg-ivory focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden"
        >
          <Eye className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          Quick view
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-3 sm:pt-5">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-display text-base leading-snug text-chocolate sm:text-xl">
            <Link href={href} className="after:absolute after:inset-0 after:content-[''] md:after:hidden">
              {product.name}
            </Link>
          </h3>
          {/* The pantry label already carries the Hindi name */}
          {product.image && (
            <span lang="hi" className="font-hindi text-sm leading-snug text-maroon/80 max-sm:hidden">
              {product.hindi}
            </span>
          )}
        </div>
        <p className="mb-5 mt-2 text-sm leading-relaxed text-chocolate/65 max-sm:hidden">{product.tagline}</p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-chocolate/10 pt-3 max-sm:mt-3 sm:gap-3 sm:pt-4">
          <p className="text-xs text-chocolate/80 sm:text-[13px]">
            <span className={product.price === null ? "italic text-chocolate/55" : "font-medium"}>
              {formatPrice(product.price)}
            </span>
            {product.weight && <span className="ml-2 text-chocolate/50">· {product.weight}</span>}
          </p>
          <button
            type="button"
            onClick={() => {
              add(product.slug);
              open("cart");
            }}
            className="relative z-10 inline-flex h-9 shrink-0 items-center gap-2 rounded-card border border-chocolate/20 px-2.5 sm:h-10 sm:px-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-chocolate transition-colors duration-300 hover:border-maroon hover:bg-maroon hover:text-ivory"
            aria-label={`Add ${product.name} to bag`}
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
            <span className="max-sm:sr-only">Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
