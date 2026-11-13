"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useBag } from "@/lib/shop-context";

export default function WishButton({
  slug,
  name,
  className = "",
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const { isWished, toggleWish } = useBag();
  const active = isWished(slug);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={() => toggleWish(slug)}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-maroon transition-colors hover:bg-ivory ${className}`}
    >
      <Heart className="h-4 w-4" strokeWidth={1.5} fill={active ? "currentColor" : "none"} aria-hidden />
    </motion.button>
  );
}
