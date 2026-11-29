"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories, productsIn, type CategorySlug } from "@/data/products";
import { EASE, Reveal } from "@/components/motion/primitives";
import ProductCard from "@/components/shop/ProductCard";
import { LineMark } from "@/components/shop/ProductVisual";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const PREVIEW = 8;

/** Tabbed browser across the four collections — the homepage's "whole pantry" view. */
export default function PantryExplorer({ initial = "achaar" }: { initial?: CategorySlug }) {
  const [active, setActive] = useState<CategorySlug>(initial);
  const current = categories.find((c) => c.slug === active)!;
  const items = productsIn(active);

  return (
    <section aria-labelledby="pantry" className="bg-ivory py-24 md:py-32">
      <Container>
        <div id="pantry" className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="The Gharwali Pantry" title="Something for every" accent="plate and every mood." />
          <Reveal delay={0.2}>
            <p className="max-w-md text-base leading-relaxed text-chocolate/70 md:text-[17px] lg:ml-auto">
              From the crunch of namkeen to a spoonful of achaar — everything an Indian kitchen keeps close, now from
              ours to yours.
            </p>
          </Reveal>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Collections"
          className="mt-10 grid grid-cols-4 gap-1.5 md:mt-16 md:flex md:gap-0 md:border-b md:border-chocolate/15"
        >
          {categories.map((c) => {
            const on = c.slug === active;
            return (
              <button
                key={c.slug}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls="pantry-panel"
                onClick={() => setActive(c.slug)}
                className={`relative flex shrink-0 items-center justify-center gap-3 rounded-full border px-2 py-2.5 text-left md:justify-start transition-colors duration-300 md:flex-1 md:rounded-none md:border-0 md:px-2 md:pb-6 md:pt-2 ${
                  on ? "border-maroon bg-maroon text-ivory md:bg-transparent md:text-maroon" : "border-chocolate/15 text-chocolate/60 hover:text-maroon"
                }`}
              >
                <LineMark category={c.slug} className="hidden h-10 w-10 shrink-0 md:block" />
                <span>
                  <span className="block whitespace-nowrap font-display text-sm md:text-xl">
                    <span className="md:hidden">{c.short}</span>
                    <span className="max-md:hidden">{c.name}</span>
                  </span>
                  <span lang="hi" className="hidden font-hindi text-sm opacity-70 md:block">
                    {c.hindi} · {productsIn(c.slug).length}
                  </span>
                </span>
                {on && (
                  <motion.span
                    layoutId="pantry-tab"
                    transition={{ duration: 0.5, ease: EASE }}
                    className="absolute inset-x-0 -bottom-px hidden h-0.5 bg-maroon md:block"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div id="pantry-panel" role="tabpanel" aria-label={current.name} className="mt-10 md:mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <p className="mb-8 max-w-2xl font-serif text-xl italic leading-snug text-chocolate/80 md:text-2xl">
                {current.blurb}
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
                {items.slice(0, PREVIEW).map((p, i) => (
                  <motion.div
                    key={p.slug}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.05 * i }}
                  >
                    <ProductCard product={p} sizes="(min-width: 1024px) 25vw, 50vw" />
                  </motion.div>
                ))}
              </div>
              <div className="mt-12 flex justify-center">
                <Button href={`/shop?category=${current.slug}`} variant="outline" arrow className="max-sm:w-full">
                  {items.length > PREVIEW ? `View all ${items.length} — ${current.short}` : `Shop ${current.name}`}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
