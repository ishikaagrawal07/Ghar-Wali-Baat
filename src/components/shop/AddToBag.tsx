"use client";

import { useState } from "react";
import { useBag, useUI } from "@/lib/shop-context";
import Button from "@/components/ui/Button";
import QuantityStepper from "./QuantityStepper";
import WishButton from "./WishButton";

export default function AddToBag({ slug, name }: { slug: string; name: string }) {
  const [qty, setQty] = useState(1);
  const { add } = useBag();
  const { open, setQuickView } = useUI();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <QuantityStepper value={qty} onChange={setQty} label={name} />
      <Button
        className="flex-1"
        onClick={() => {
          add(slug, qty);
          setQuickView(null);
          open("cart");
        }}
      >
        Add to bag
      </Button>
      <WishButton slug={slug} name={name} className="h-13! w-13! rounded-card! border border-chocolate/15" />
    </div>
  );
}
