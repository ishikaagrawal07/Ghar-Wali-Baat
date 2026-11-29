import Image from "next/image";
import { getCategory, type CategorySlug } from "@/data/products";

// Line art per collection — the same hand-drawn language as the promise icons.
const art: Record<CategorySlug, string[]> = {
  achaar: [
    // cloth-covered pickle jar, tied at the neck, with a label
    "M14 18c5-6 31-6 36 0l-3 4H17Z",
    "M20 22h24v3H20Z",
    "M19 25c-3 2-5 5-5 9v16a8 8 0 0 0 8 8h20a8 8 0 0 0 8-8V34c0-4-2-7-5-9",
    "M24 36h16v11H24Z",
    "M30 10c0-3 4-3 4 0",
  ],
  chutney: [
    // shallow bowl, spoon and a leaf
    "M8 36 A24 22 0 0 0 56 36 Z",
    "M4 36h56",
    "M38 32 52 10",
    "M50 8a3 3 0 1 1 4 4",
    "M14 30c3-7 11-8 14-2-4 3-10 4-14 2Z",
  ],
  namkeen: [
    "M10 32 A22 22 0 0 0 54 32 Z",
    "M5 32h54",
    "M24 22c-3-4 3-6 0-10",
    "M32 20c-3-4 3-6 0-10",
    "M40 22c-3-4 3-6 0-10",
  ],
  chatpata: [
    "M10 32 A22 22 0 0 0 54 32 Z",
    "M5 32h54",
    "M26 26a6 6 0 1 1 6 6",
    "M38 18l6 6-6 6-6-6Z",
  ],
};

export function LineMark({ category, className }: { category: CategorySlug; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {art[category].map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/**
 * Designed stand-in for a product photograph: an ivory "pantry label" with a gold double rule,
 * line art and the product name. Used automatically whenever a product has no image yet.
 */
export function PantryLabel({
  category,
  name,
  hindi,
  size = "card",
  serial,
}: {
  category: CategorySlug;
  name?: string;
  hindi?: string;
  size?: "card" | "thumb";
  serial?: number;
}) {
  if (size === "thumb") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-beige text-maroon">
        <LineMark category={category} className="h-1/2 w-1/2" />
      </div>
    );
  }
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-beige px-6 text-center text-maroon [container-type:inline-size]">
      <span aria-hidden className="absolute inset-3 border border-gold/45 sm:inset-4" />
      <span aria-hidden className="absolute inset-[18px] border border-gold/20 sm:inset-[22px]" />
      {serial !== undefined && (
        <p className="absolute inset-x-0 top-7 font-serif text-sm italic text-gold sm:top-9 sm:text-base">
          {getCategory(category)?.short} · No. {String(serial).padStart(2, "0")}
        </p>
      )}
      <LineMark category={category} className="relative h-14 w-14 sm:h-20 sm:w-20" />
      {name && <p className="relative mt-3 max-w-[85%] font-display text-base leading-snug text-chocolate sm:mt-5 sm:text-xl">{name}</p>}
      {hindi && (
        <p lang="hi" className="relative mt-3 max-w-[80%] font-hindi text-sm leading-snug text-maroon sm:mt-4 sm:text-lg">
          {hindi}
        </p>
      )}
      <span className="absolute inset-x-0 bottom-7 text-[9px] uppercase tracking-[0.28em] text-chocolate/40 sm:bottom-9 sm:text-[10px]">
        Gharwali बात
      </span>
    </div>
  );
}

/** Product photo when available, otherwise the pantry label. Fills its (relative) parent. */
export default function ProductVisual({
  image,
  category,
  name,
  hindi,
  alt,
  sizes,
  className = "object-cover",
  preload,
  size = "card",
  serial,
}: {
  image: string | null;
  category: CategorySlug;
  name?: string;
  hindi?: string;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  size?: "card" | "thumb";
  serial?: number;
}) {
  if (image) return <Image src={image} alt={alt} fill sizes={sizes} preload={preload} className={className} />;
  return (
    <div role="img" aria-label={alt} className="absolute inset-0">
      <PantryLabel category={category} name={size === "card" ? name : undefined} hindi={size === "card" ? hindi : undefined} size={size} serial={serial} />
    </div>
  );
}

/** Collection artwork for tiles without a photograph: maroon ground, gold line art, large Devanagari motif. */
export function CollectionArt({ category }: { category: CategorySlug }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-maroon text-gold [container-type:size]">
      <span
        aria-hidden
        lang="hi"
        className="pointer-events-none absolute -right-[4cqw] top-1/2 -translate-y-1/2 font-hindi text-[min(48cqh,30cqw)] leading-none text-ivory/[0.07]"
      >
        {getCategory(category)?.noun}
      </span>
      <span aria-hidden className="absolute inset-4 border border-gold/30" />
      <span aria-hidden className="absolute inset-6 border border-gold/15" />
      <LineMark category={category} className="absolute right-[10%] top-[14%] h-[30cqh] max-h-40 w-[30cqh] max-w-40 opacity-80" />
    </div>
  );
}

/** Collection cover: photograph when available, otherwise CollectionArt. */
export function CollectionVisual({
  image,
  category,
  sizes,
  className = "object-cover",
}: {
  image: string | null;
  category: CategorySlug;
  sizes: string;
  className?: string;
}) {
  if (image) return <Image src={image} alt="" fill sizes={sizes} className={className} />;
  return <CollectionArt category={category} />;
}
