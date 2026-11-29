"use client";

import Link from "next/link";
import { useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { formatPrice, getCategory, getProduct, productsIn } from "@/data/products";
import { useUI } from "@/lib/shop-context";
import { useOverlay } from "@/lib/use-overlay";
import { EASE } from "@/components/motion/primitives";
import AddToBag from "@/components/shop/AddToBag";
import ProductVisual from "@/components/shop/ProductVisual";

export default function QuickView() {
  const { quickView, setQuickView } = useUI();
  const product = quickView ? getProduct(quickView) : undefined;
  const close = useCallback(() => setQuickView(null), [setQuickView]);
  useOverlay(!!product, close);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-chocolate/50" onClick={close} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-panel bg-ivory text-chocolate md:grid-cols-2"
          >
            <div className="relative aspect-square bg-beige">
              <ProductVisual image={product.image} category={product.category} name={product.name} hindi={product.hindi} serial={productsIn(product.category).findIndex((p) => p.slug === product.slug) + 1} alt={product.name} sizes="(min-width: 768px) 450px, 100vw" />
            </div>
            <div className="flex flex-col p-6 md:p-10">
              <button
                type="button"
                onClick={close}
                aria-label="Close quick view"
                autoFocus
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 hover:bg-beige"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <p className="text-[11px] uppercase tracking-[0.24em] text-maroon">{getCategory(product.category)?.name}</p>
              <h2 className="mt-3 font-display text-4xl">{product.name}</h2>
              <p lang="hi" className="mt-1 font-hindi text-lg text-maroon/80">
                {product.hindi}
              </p>
              <p className="mt-5 leading-relaxed text-chocolate/70">{product.description}</p>
              <p className="mt-6 text-sm">
                <span className={product.price === null ? "italic text-chocolate/55" : "font-display text-2xl"}>
                  {formatPrice(product.price)}
                </span>
                <span className="ml-3 text-chocolate/50">{product.weight ?? "Net weight to be confirmed"}</span>
              </p>
              <div className="mt-8">
                <AddToBag slug={product.slug} name={product.name} />
              </div>
              <Link
                href={`/shop/${product.slug}`}
                onClick={close}
                className="mt-6 text-[12px] font-medium uppercase tracking-[0.2em] text-maroon underline-offset-8 hover:underline"
              >
                Explore product →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
