import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, productsIn } from "@/data/products";
import { MaskReveal } from "@/components/motion/primitives";
import Container from "@/components/ui/Container";
import { CollectionVisual } from "@/components/shop/ProductVisual";
import SectionHeading from "@/components/ui/SectionHeading";

// Asymmetric editorial grid: one tall feature, two stacked, one wide banner — one per collection.
const layout = [
  "lg:col-span-7 lg:row-span-2 aspect-[4/5] lg:aspect-auto",
  "lg:col-span-5 aspect-[4/3]",
  "lg:col-span-5 aspect-[4/3]",
  "lg:col-span-12 aspect-[4/3] sm:aspect-[21/9] lg:aspect-[3/1]",
];

export default function CategoryDiscovery() {
  return (
    <section aria-labelledby="categories" className="bg-ivory py-24 md:py-32">
      <Container>
        <div id="categories" className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Our Collections" title="Four kitchens," accent="one taste of home." />
          <Link
            href="/shop"
            className="text-[12px] font-medium uppercase tracking-[0.2em] text-maroon underline-offset-8 hover:underline"
          >
            Browse everything →
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-12">
          {categories.map((c, i) => (
            <MaskReveal key={c.slug} delay={i * 0.1} className={`relative overflow-hidden rounded-card ${layout[i]} ${i === 0 || i === 3 ? "sm:col-span-2" : ""}`}>
              <Link href={`/shop?category=${c.slug}`} className="group relative block h-full w-full">
                <CollectionVisual
                  image={c.image}
                  category={c.slug}
                  sizes={i === 0 ? "(min-width: 1024px) 58vw, 100vw" : i === 3 ? "100vw" : "(min-width: 1024px) 42vw, 50vw"}
                  className={`object-cover transition-transform duration-[1.4s] ease-(--ease-premium) group-hover:scale-[1.06] ${
                    i === 3 ? "object-[center_60%]" : ""
                  }`}
                />
                <div className="absolute inset-0 bg-linear-to-t from-chocolate/90 via-chocolate/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-ivory md:p-8">
                  <div>
                    <p lang="hi" className="font-hindi text-sm text-gold">
                      {c.hindi}
                    </p>
                    <h3 className={`mt-1 font-display leading-tight ${i === 0 ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"}`}>
                      {c.name}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-ivory/75 max-sm:hidden">{c.blurb}</p>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-ivory/60">
                      {productsIn(c.slug).length} recipes
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/40 transition-all duration-500 ease-(--ease-premium) group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-chocolate">
                    <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                  </span>
                </div>
              </Link>
            </MaskReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
