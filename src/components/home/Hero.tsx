"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { site } from "@/data/site";
import { EASE, SplitText } from "@/components/motion/primitives";
import { Motif } from "@/components/icons/brand";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

// On a first visit the CSS brand loader covers the page for ~1.3s; hold the intro until it lifts.
function useIntroDelay() {
  const [delay] = useState(() =>
    typeof document !== "undefined" && !document.documentElement.dataset.seen ? 1.25 : 0
  );
  return delay;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const d = useIntroDelay();

  // Scroll-out: background drifts slower than the page, copy lifts and fades.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const copyY = useTransform(scrollYProgress, [0, 0.7], [0, -90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Pointer-driven depth for the floating card and motifs.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const tiltY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const tiltX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const driftX = useTransform(sx, [-0.5, 0.5], [18, -18]);
  const driftY = useTransform(sy, [-0.5, 0.5], [14, -14]);

  return (
    <section
      ref={ref}
      aria-label="Welcome"
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-chocolate text-ivory"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      {/* Background photograph */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: EASE, delay: d }}
        >
          <Image
            src="/brand/hero/hero-chakli-clean.jpg"
            alt="Golden chakli on a white plate beside bowls of namkeen and bhujia"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[62%_80%] md:object-[70%_center]"
          />
        </motion.div>
      </motion.div>

      {/* Legibility scrims (maroon-tinted, not decorative) */}
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(43,20,14,0.94)_0%,rgba(60,22,28,0.82)_38%,rgba(112,31,50,0.35)_60%,rgba(0,0,0,0)_80%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-chocolate/80 to-transparent md:h-1/3" />
      <div className="absolute inset-0 bg-chocolate/45 md:hidden" />

      {/* Decorative motifs */}
      <motion.div style={{ x: driftX, y: driftY }} className="pointer-events-none absolute -left-16 bottom-24 hidden md:block">
        <motion.div initial={{ opacity: 0, rotate: -30 }} animate={{ opacity: 0.18, rotate: 0 }} transition={{ duration: 2, delay: d + 0.8 }}>
          <Motif className="h-56 w-56 text-gold" />
        </motion.div>
      </motion.div>

      {/* Floating product card — enters with a 3D turn, then follows the pointer */}
      <motion.div
        style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
        className="absolute right-[7%] top-[22%] hidden w-[230px] xl:block"
      >
        <motion.div
          initial={{ opacity: 0, rotateY: -40, y: 60 }}
          animate={{ opacity: 1, rotateY: 0, y: 0 }}
          transition={{ duration: 1.6, ease: EASE, delay: d + 1 }}
          className="rounded-panel bg-ivory/95 p-3 text-chocolate shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"
        >
          <div className="relative aspect-square overflow-hidden rounded-card">
            <Image src="/brand/products/mathri.png" alt="" fill sizes="230px" className="object-cover" />
          </div>
          <div className="flex items-center justify-between px-1 pb-1 pt-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-maroon">Signature</p>
              <p className="font-display text-lg">Mathri</p>
            </div>
            <p lang="hi" className="font-hindi text-maroon/80">मठरी</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Copy */}
      <motion.div style={{ y: copyY, opacity: copyOpacity }} className="relative flex h-full items-center">
        <Container className="pt-24">
          <div className="max-w-2xl">
            <motion.p
              lang="hi"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: d + 0.1 }}
              className="flex items-center gap-4 font-hindi text-lg text-gold md:text-xl"
            >
              <span aria-hidden className="h-px w-10 bg-gold/70" />
              {site.tagline}
            </motion.p>

            <h1 className="mt-6 font-display text-[clamp(3rem,8vw,6.75rem)] leading-[0.98] tracking-[-0.02em]">
              <SplitText text="Har Bite Mein," trigger="mount" delay={d + 0.25} />
              <br />
              <SplitText
                text="Ghar Ka Pyaar."
                trigger="mount"
                delay={d + 0.55}
                className="font-serif text-[1.08em] italic text-gold"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: d + 1 }}
              className="mt-7 max-w-lg text-base leading-relaxed text-ivory/80 md:text-lg"
            >
              Discover the authentic taste of homemade namkeen, traditional snacks, achaar and chutneys — lovingly
              prepared with care and delivered fresh to your doorstep.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: d + 1.2 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <Button href="/shop" variant="light" arrow>
                Explore Our Collection
              </Button>
              <Button href="/our-story" variant="outline-light">
                Our Story
              </Button>
            </motion.div>
          </div>
        </Container>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: d + 1.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        aria-hidden
      >
        <span className="text-[10px] uppercase tracking-[0.32em] text-ivory/60">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-ivory/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-gold"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
