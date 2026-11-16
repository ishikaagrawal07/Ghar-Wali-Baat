import { BadgeCheck, Star } from "lucide-react";
import { getProduct } from "@/data/products";
import { reviews } from "@/data/reviews";
import { Reveal } from "@/components/motion/primitives";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function CustomerLove() {
  return (
    <section aria-labelledby="customer-love" className="bg-beige py-24 md:py-32">
      <Container>
        <div id="customer-love">
          <SectionHeading eyebrow="Customer Love" title="Good Taste Brings" accent="Everyone Together." />
        </div>

        {reviews.length === 0 ? (
          <Reveal delay={0.2} className="mt-14">
            {/* Designed empty state — real reviews only, never placeholders. */}
            <div className="relative grid gap-6 overflow-hidden rounded-panel md:gap-10 border border-chocolate/10 bg-ivory p-8 md:grid-cols-[auto_1fr_auto] md:items-center md:p-14">
              <span aria-hidden className="font-serif text-[90px] leading-[0.5] text-gold md:text-[160px] md:leading-[0.6]">
                &ldquo;
              </span>
              <div>
                <p className="font-display text-3xl leading-tight md:text-4xl">
                  Our first reviews are <span className="font-serif italic text-maroon">on their way.</span>
                </p>
                <p className="mt-4 max-w-xl leading-relaxed text-chocolate/65">
                  We would rather wait for real words from real homes than fill this space with made-up ones. Tried
                  our snacks? Tell us how they tasted — your review could be the first one here.
                </p>
              </div>
              <Button href="/contact" variant="outline" arrow className="max-md:w-full">
                Share your experience
              </Button>
            </div>
          </Reveal>
        ) : (
          <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
            {reviews.map((r, i) => (
              <Reveal key={i} delay={i * 0.08} className="w-[85vw] shrink-0 snap-start sm:w-[420px]">
                <figure className="flex h-full flex-col rounded-panel bg-ivory p-8">
                  <div className="flex gap-1 text-gold" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4" strokeWidth={1.5} fill={s < r.rating ? "currentColor" : "none"} aria-hidden />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 font-serif text-xl leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
                  <figcaption className="mt-6 border-t border-chocolate/10 pt-4 text-sm">
                    <p className="font-medium">
                      {r.name}
                      {r.city && <span className="font-normal text-chocolate/50"> · {r.city}</span>}
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-xs text-chocolate/55">
                      {r.verified && (
                        <span className="inline-flex items-center gap-1 text-forest">
                          <BadgeCheck className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden /> Verified purchase
                        </span>
                      )}
                      {r.productSlug && <span>{getProduct(r.productSlug)?.name}</span>}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
