// Product catalogue.
//
// IMPORTANT: price, weight, ingredients, allergens, shelf life, storage and nutrition are
// deliberately `null` until verified by the business. Never fill these in with guesses —
// the UI shows a clear "to be confirmed" state for anything that is null.

export type CategorySlug = "namkeen" | "traditional" | "crispy" | "festive";

export type Category = {
  slug: CategorySlug;
  name: string;
  hindi: string;
  blurb: string;
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  hindi: string;
  category: CategorySlug;
  image: string;
  tagline: string;
  description: string;
  signature?: boolean;

  // --- Verified data only (null = not yet confirmed) ---
  price: number | null; // MRP in INR
  weight: string | null; // e.g. "200 g"
  ingredients: string | null;
  allergens: string | null;
  shelfLife: string | null;
  storage: string | null;
  nutrition: { label: string; value: string }[] | null;
};

export const categories: Category[] = [
  {
    slug: "namkeen",
    name: "Traditional Namkeen",
    hindi: "पारंपरिक नमकीन",
    blurb: "The everyday crunch of an Indian home — for chai, guests and quiet evenings.",
    image: "/brand/products/namkeen-mix.png",
  },
  {
    slug: "traditional",
    name: "Traditional Snacks",
    hindi: "पारंपरिक स्नैक्स",
    blurb: "Recipes that have travelled through generations of family kitchens.",
    image: "/brand/products/mathri.png",
  },
  {
    slug: "festive",
    name: "Festive Specials",
    hindi: "त्योहार विशेष",
    blurb: "The flavours that make a festival feel like home.",
    image: "/brand/products/gujiya.png",
  },
  {
    slug: "crispy",
    name: "Crispy & Chai-Time",
    hindi: "कुरकुरे पल",
    blurb: "Light, crisp companions for the evening cup of chai.",
    image: "/brand/products/potato-chips.png",
  },
];

const unverified = {
  price: null,
  weight: null,
  ingredients: null,
  allergens: null,
  shelfLife: null,
  storage: null,
  nutrition: null,
} satisfies Partial<Product>;

export const products: Product[] = [
  {
    slug: "chakli",
    name: "Chakli",
    hindi: "चकली",
    category: "traditional",
    image: "/brand/products/chakli.png",
    tagline: "Golden spirals with a deep, satisfying crunch.",
    description:
      "The snack that disappears first from every Diwali thaali. Pressed into spirals and fried to a deep golden colour, our chakli is made the way it has always been made in Indian homes.",
    signature: true,
    ...unverified,
  },
  {
    slug: "gujiya",
    name: "Gujiya",
    hindi: "गुजिया",
    category: "festive",
    image: "/brand/products/gujiya.png",
    tagline: "The crescent-shaped sweet of every Holi kitchen.",
    description:
      "A festive favourite with a delicate, flaky shell and a sweet filling — the sweet that tells you a celebration has begun.",
    signature: true,
    ...unverified,
  },
  {
    slug: "bhujia",
    name: "Bhujia",
    hindi: "भुजिया",
    category: "namkeen",
    image: "/brand/products/bhujia.png",
    tagline: "Fine, crisp strands with a gentle spice.",
    description:
      "The namkeen every Indian pantry keeps within reach. Fine and crisp, with a warmth that pairs with chai, poha or simply a quiet afternoon.",
    signature: true,
    ...unverified,
  },
  {
    slug: "mathri",
    name: "Mathri",
    hindi: "मठरी",
    category: "traditional",
    image: "/brand/products/mathri.png",
    tagline: "Flaky, savoury rounds made for chai.",
    description:
      "The tea-time companion of North Indian homes — flaky, savoury and just a little rustic, exactly as it should be.",
    signature: true,
    ...unverified,
  },
  {
    slug: "bhel-mix",
    name: "Bhel Mix",
    hindi: "भेल मिक्स",
    category: "namkeen",
    image: "/brand/products/bhel-mix.png",
    tagline: "A crunchy base for your evening bhel.",
    description:
      "Everything you need for a bowl of bhel at home. Toss it together with whatever your family loves and serve it fresh.",
    signature: true,
    ...unverified,
  },
  {
    slug: "masala-peanuts",
    name: "Masala Peanuts",
    hindi: "मसाला मूंगफली",
    category: "namkeen",
    image: "/brand/products/masala-peanuts.webp",
    tagline: "Coated, crunchy and impossible to stop at one.",
    description:
      "A spiced coating around a crunchy peanut — the snack that always finds its way to the table when friends drop by.",
    signature: true,
    ...unverified,
  },
  {
    slug: "namkeen-mix",
    name: "Namkeen Mix",
    hindi: "नमकीन मिक्स",
    category: "namkeen",
    image: "/brand/products/namkeen-mix.png",
    tagline: "A bit of everything, the way homes like it.",
    description:
      "A homestyle mixture with a little of everything in every handful — salty, crunchy and comforting.",
    signature: true,
    ...unverified,
  },
  {
    slug: "mithi-saloni",
    name: "Mithi Saloni",
    hindi: "मीठी सलोनी",
    category: "festive",
    image: "/brand/products/mithi-saloni.png",
    tagline: "A gently sweet take on a family classic.",
    description:
      "The sweet sibling of our saloni — flaky, lightly sweet and made for festive tables and long conversations.",
    signature: true,
    ...unverified,
  },
  {
    slug: "saloni",
    name: "Saloni",
    hindi: "सलोनी",
    category: "traditional",
    image: "/brand/products/saloni.png",
    tagline: "Flaky, savoury and made for sharing.",
    description:
      "A crisp, layered savoury snack that has been part of family gatherings for as long as anyone can remember.",
    ...unverified,
  },
  {
    slug: "soya-sticks",
    name: "Soya Sticks",
    hindi: "सोया स्टिक्स",
    category: "traditional",
    image: "/brand/products/soya-sticks.png",
    tagline: "Crisp sticks with a satisfying bite.",
    description: "A crunchy, snackable stick for the moments between meals.",
    ...unverified,
  },
  {
    slug: "potato-chips",
    name: "Potato Chips",
    hindi: "आलू चिप्स",
    category: "crispy",
    image: "/brand/products/potato-chips.png",
    tagline: "Thin, light and homestyle.",
    description: "Thin, light potato chips with the simple, homestyle taste you remember.",
    ...unverified,
  },
  {
    slug: "biscuits",
    name: "Biscuits",
    hindi: "बिस्कुट",
    category: "crispy",
    image: "/brand/products/biscuits.png",
    tagline: "Simple, homestyle biscuits for your chai.",
    description: "Simple biscuits made for dunking into a hot cup of chai.",
    ...unverified,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string | undefined) {
  return categories.find((c) => c.slug === slug);
}

export function productsIn(category: CategorySlug) {
  return products.filter((p) => p.category === category);
}

export const signatureProducts = products.filter((p) => p.signature);

export function formatPrice(price: number | null) {
  if (price === null) return "Price on launch";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
