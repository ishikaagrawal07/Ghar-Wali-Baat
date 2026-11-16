"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { signatureProducts } from "@/data/products";
import ProductCard from "@/components/shop/ProductCard";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Desktop: the section pins and the product rail travels sideways as you scroll down.
 * Mobile / reduced motion: a native swipeable rail with scroll-snap.
 */
export default function SignatureCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const shift = useRef(0);
  const reduced = useReducedMotion();
  const pinned = !reduced;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      shift.current = desktop ? Math.max(0, track.scrollWidth - window.innerWidth) : 0;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const x = useTransform(smooth, (p) => (pinned ? -p * shift.current : 0));
  const bar = useTransform(smooth, [0, 1], [0.08, 1]);

  return (
    <section
      ref={sectionRef}
      id="collection"
      aria-label="Signature collection"
      className={`relative bg-ivory ${pinned ? "md:h-[320vh]" : ""}`}
    >
      <div className={`overflow-hidden py-20 md:py-0 ${pinned ? "md:sticky md:top-0 md:flex md:h-screen md:items-center" : "md:py-32"}`}>
        {/* Phones: heading sits above a native swipe rail */}
        <div className="mb-10 px-5 sm:px-8 md:hidden">
          <SectionHeading
            eyebrow="Signature Collection"
            title="Recipes we've grown up with,"
            accent="made for your table."
            description="Our most-loved snacks — each one carrying a little of the kitchen it came from."
          />
        </div>

        <motion.div
          ref={trackRef}
          style={{ x }}
          className={`flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:scroll-px-8 sm:gap-6 [scrollbar-width:none] sm:px-8 md:gap-10 lg:px-12 ${
            pinned ? "md:w-max md:snap-none md:overflow-visible md:pb-0" : ""
          }`}
        >
          <div className="hidden shrink-0 flex-col justify-center gap-8 md:flex md:w-[34vw] md:pr-8 lg:w-[30vw]">
            <SectionHeading
              eyebrow="Signature Collection"
              title="Recipes we've grown up with,"
              accent="made for your table."
              description="Our most-loved snacks — each one carrying a little of the kitchen it came from."
            />
            <div className="flex items-center gap-6">
              <Button href="/shop" variant="outline" arrow>
                Shop all
              </Button>
              <div className="hidden h-px w-32 bg-chocolate/15 md:block" aria-hidden>
                <motion.span style={{ scaleX: bar }} className="block h-px origin-left bg-maroon" />
              </div>
            </div>
          </div>

          {signatureProducts.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px -5% 0px 0px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.08 }}
              className={`w-[68vw] shrink-0 snap-start sm:w-[42vw] md:w-[300px] lg:w-[340px] ${
                i % 2 === 1 ? "md:mt-20" : ""
              }`}
            >
              <ProductCard product={p} sizes="(min-width: 1024px) 340px, (min-width: 768px) 300px, 72vw" />
            </motion.div>
          ))}
          <div className="w-px shrink-0 md:w-12" aria-hidden />
        </motion.div>

        <div className="mt-8 px-5 sm:px-8 md:hidden">
          <Button href="/shop" variant="outline" arrow className="w-full">
            Shop all
          </Button>
        </div>
      </div>
    </section>
  );
}
