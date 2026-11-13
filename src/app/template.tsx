"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { EASE } from "@/components/motion/primitives";

// Becomes true after the first client render, so the initial server-rendered page is never
// hidden (good for LCP) while every later navigation gets the fade-and-rise entrance.
let hasNavigated = false;

// Re-mounts on every navigation.
export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hasNavigated;
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
