"use client";

// Shared scroll/motion primitives. Every animation on the site is built from these so the
// timing and easing stay consistent — slow, soft, editorial. Nothing bouncy.

import { ReactNode, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Fade + rise when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Stagger container: children using `staggerItem` animate one after another. */
export function Stagger({
  children,
  className,
  gap = 0.12,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/**
 * Word-by-word headline reveal. Each word rises out of a mask.
 * `trigger="mount"` animates immediately (hero); default waits for the viewport.
 */
export function SplitText({
  text,
  className,
  wordClassName,
  delay = 0,
  trigger = "view",
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  trigger?: "view" | "mount";
}) {
  const words = text.split(" ");
  const animateProps =
    trigger === "mount"
      ? { animate: "show" as const }
      : { whileInView: "show" as const, viewport: VIEWPORT };

  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      {...animateProps}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: delay } } }}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top">
          <motion.span
            className={`inline-block ${wordClassName ?? ""}`}
            variants={{
              hidden: { y: "110%", opacity: 0 },
              show: { y: "0%", opacity: 1, transition: { duration: 1, ease: EASE } },
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Vertical parallax: children drift against the scroll. Wrap an image that is a bit taller than its frame. */
export function Parallax({
  children,
  range = 60,
  className,
  clip = true,
}: {
  children: ReactNode;
  range?: number;
  className?: string;
  /** false = the whole frame drifts (collages); true = the image drifts inside a fixed frame. */
  clip?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-range, range]);

  return (
    <div ref={ref} className={`relative ${clip ? "overflow-hidden" : ""} ${className ?? ""}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[var(--parallax-bleed,80px)]">
        {children}
      </motion.div>
    </div>
  );
}

/** Image wipe: the frame opens from the bottom edge when it enters the viewport. */
export function MaskReveal({
  children,
  className,
  delay = 0,
  from = "bottom",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "bottom" | "left" | "right";
}) {
  const hidden = {
    bottom: "inset(100% 0% 0% 0%)",
    left: "inset(0% 100% 0% 0%)",
    right: "inset(0% 0% 0% 100%)",
  }[from];

  return (
    <motion.div
      className={className}
      initial={{ clipPath: hidden }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={VIEWPORT}
      transition={{ duration: 1.4, ease: EASE, delay }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.8, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** A gold hairline that draws itself from left to right. */
export function DrawRule({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left bg-current ${className ?? ""}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.2, ease: EASE, delay }}
    />
  );
}

/** Line-art SVG whose strokes draw on when visible. Pass plain path `d` strings. */
export function LineArt({
  paths,
  className,
  delay = 0,
  viewBox = "0 0 64 64",
}: {
  paths: string[];
  className?: string;
  delay?: number;
  viewBox?: string;
}) {
  return (
    <motion.svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: 1.6, ease: EASE, delay: delay + i * 0.15 },
            },
          }}
        />
      ))}
    </motion.svg>
  );
}
