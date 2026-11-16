"use client";

import { Heart } from "lucide-react";
import { products } from "@/data/products";
import { useBag } from "@/lib/shop-context";
import Button from "@/components/ui/Button";
import ProductCard from "./ProductCard";

export default function WishlistGrid() {
  const { wishlist } = useBag();
  const items = products.filter((p) => wishlist.includes(p.slug));

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-16 text-center">
        <Heart className="h-10 w-10 text-gold" strokeWidth={1} />
        <p className="font-display text-2xl">Nothing saved yet</p>
        <p className="text-chocolate/60">Tap the heart on any snack to keep it here.</p>
        <Button href="/shop" arrow>
          Explore the collection
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-4">
      {items.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
