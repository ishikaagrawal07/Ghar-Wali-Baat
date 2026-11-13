"use client";

import { Minus, Plus } from "lucide-react";

export default function QuantityStepper({
  value,
  onChange,
  label,
  min = 1,
  size = "md",
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  min?: number;
  size?: "md" | "sm";
}) {
  const h = size === "sm" ? "h-9" : "h-13";
  const btn = `flex ${h} w-10 items-center justify-center text-chocolate/70 transition-colors hover:text-maroon disabled:opacity-30`;
  return (
    <div className={`inline-flex ${h} items-center rounded-card border border-chocolate/15`}>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label}`}
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
      </button>
      <span className="w-7 text-center text-sm tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.min(99, value + 1))}
        aria-label={`Increase quantity of ${label}`}
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
      </button>
    </div>
  );
}
