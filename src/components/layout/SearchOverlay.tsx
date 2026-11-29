"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { categories, products } from "@/data/products";
import { useUI } from "@/lib/shop-context";
import { useOverlay } from "@/lib/use-overlay";
import { EASE } from "@/components/motion/primitives";
import Container from "@/components/ui/Container";
import ProductVisual from "@/components/shop/ProductVisual";

export default function SearchOverlay() {
  const { panel, close } = useUI();
  const open = panel === "search";
  useOverlay(open, close);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-chocolate/40" onClick={close} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute inset-x-0 top-0 max-h-[85vh] overflow-y-auto bg-ivory text-chocolate"
          >
            <SearchPanel onClose={close} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products.filter((p) =>
      [p.name, p.hindi, p.tagline, ...(() => { const c = categories.find((c) => c.slug === p.category); return c ? [c.name, c.short, c.hindi] : []; })()]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [q]);

  return (
    <Container className="py-8 md:py-12">
      <div className="flex items-center gap-4 border-b border-chocolate/20 pb-4">
        <Search className="h-5 w-5 text-chocolate/50" strokeWidth={1.5} aria-hidden />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search achaar, chutney, chakli…"
          aria-label="Search products"
          className="flex-1 bg-transparent font-display text-2xl outline-none placeholder:text-chocolate/30 md:text-4xl"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-chocolate/5"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      {q.trim() === "" ? (
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="mr-2 self-center text-xs uppercase tracking-[0.2em] text-chocolate/50">Popular</span>
          {["Achaar", "Lahsun Chutney", "Chakli", "Kairi", "Imli", "Bhujia"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQ(s)}
              className="rounded-full border border-chocolate/15 px-4 py-1.5 text-sm hover:border-maroon hover:text-maroon"
            >
              {s}
            </button>
          ))}
        </div>
      ) : results.length === 0 ? (
        <p className="mt-8 text-chocolate/60">No snacks match “{q}” yet.</p>
      ) : (
        <ul className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {results.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE, delay: i * 0.04 }}
            >
              <Link href={`/shop/${p.slug}`} onClick={onClose} className="group block">
                <div className="relative aspect-square overflow-hidden rounded-card bg-beige">
                  <ProductVisual image={p.image} category={p.category} alt="" sizes="200px" size="thumb" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-2 font-display text-lg">{p.name}</p>
              </Link>
            </motion.li>
          ))}
        </ul>
      )}
    </Container>
  );
}
