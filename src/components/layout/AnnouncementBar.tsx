"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { announcements } from "@/data/site";
import { EASE } from "@/components/motion/primitives";

export default function AnnouncementBar() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % announcements.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative flex h-9 items-center justify-center overflow-hidden bg-maroon px-4 text-ivory">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="truncate text-[10px] uppercase tracking-[0.12em] text-ivory/90 sm:text-[11px] sm:tracking-[0.24em]"
          aria-live="polite"
        >
          {announcements[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
