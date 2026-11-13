"use client";

import { ReactNode } from "react";
import { motion } from "motion/react";
import { staggerItem } from "@/components/motion/primitives";

/** A child of <Stagger> — usable from server components. */
export default function StaggerCell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}
