"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, X } from "lucide-react";
import { formatPrice, getProduct } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { useBag, useUI } from "@/lib/shop-context";
import { useOverlay } from "@/lib/use-overlay";
import { EASE } from "@/components/motion/primitives";
import Button from "@/components/ui/Button";
import QuantityStepper from "@/components/shop/QuantityStepper";
import ProductVisual from "@/components/shop/ProductVisual";

export default function CartDrawer() {
  const { panel, close } = useUI();
  const { cart, count, setQty } = useBag();
  const open = panel === "cart";
  useOverlay(open, close);

  const lines = Object.entries(cart)
    .map(([slug, qty]) => ({ product: getProduct(slug), qty }))
    .filter((l): l is { product: NonNullable<ReturnType<typeof getProduct>>; qty: number } => !!l.product);

  const allPriced = lines.every((l) => l.product.price !== null);
  const subtotal = lines.reduce((sum, l) => sum + (l.product.price ?? 0) * l.qty, 0);
  const wa = whatsappLink(
    `Hi Gharwali बात! I'd like to order:\n${lines.map((l) => `• ${l.product.name} × ${l.qty}`).join("\n")}`
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-chocolate/40" onClick={close} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute inset-y-0 right-0 flex w-[min(100vw,440px)] flex-col bg-ivory text-chocolate"
          >
            <div className="flex h-[72px] items-center justify-between border-b border-chocolate/10 px-6">
              <p className="font-display text-xl">
                Your bag <span className="text-sm text-chocolate/50">({count})</span>
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close bag"
                autoFocus
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-chocolate/5"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <ShoppingBag className="h-10 w-10 text-gold" strokeWidth={1} />
                <p className="font-display text-2xl">Your bag is waiting</p>
                <p className="text-sm text-chocolate/60">A little ghar ka swaad is only a click away.</p>
                <Button href="/shop" onClick={close} arrow>
                  Explore the collection
                </Button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-chocolate/10 overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {lines.map(({ product, qty }) => (
                      <motion.li
                        key={product.slug}
                        layout
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="flex gap-4 py-5"
                      >
                        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-card bg-beige">
                          <ProductVisual image={product.image} category={product.category} alt="" sizes="80px" size="thumb" />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link href={`/shop/${product.slug}`} onClick={close} className="font-display text-lg leading-tight">
                              {product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => setQty(product.slug, 0)}
                              className="text-[11px] uppercase tracking-[0.16em] text-chocolate/50 hover:text-maroon"
                            >
                              Remove
                            </button>
                          </div>
                          <p className="mt-1 text-xs italic text-chocolate/55">{formatPrice(product.price)}</p>
                          <div className="mt-auto pt-3">
                            <QuantityStepper
                              size="sm"
                              value={qty}
                              min={0}
                              label={product.name}
                              onChange={(n) => setQty(product.slug, n)}
                            />
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="space-y-4 border-t border-chocolate/10 px-6 py-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-chocolate/70">Subtotal</span>
                    <span className="font-display text-xl">
                      {allPriced ? formatPrice(subtotal) : <span className="text-base italic text-chocolate/55">Confirmed at launch</span>}
                    </span>
                  </div>
                  {/* TODO: wire to the real checkout once payments are integrated. */}
                  {wa ? (
                    <Button href={wa} className="w-full">
                      Order on WhatsApp
                    </Button>
                  ) : (
                    <Button className="w-full" disabled>
                      Checkout opens soon
                    </Button>
                  )}
                  <p className="text-center text-xs text-chocolate/50">
                    Online checkout is launching soon. Your bag is saved on this device.
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
