// Product catalogue, organised into four collections ("Ghar Ke Namkeen", "Ghar Ka Chatpata",
// "Ghar Ka Achaar", "Ghar Ki Chutney").
//
// IMPORTANT: price, weight, ingredients, allergens, shelf life, storage and nutrition are
// deliberately `null` until verified by the business. Never fill these in with guesses —
// the UI shows a clear "to be confirmed" state for anything that is null.
//
// Images: achaar & chutney photos live at public/brand/products/<collection>/<slug>.jpg (wired
// automatically by `pantry()`). Any product with `image: null` renders a designed pantry-label card.

export type CategorySlug = "namkeen" | "chatpata" | "achaar" | "chutney";

export type Category = {
  slug: CategorySlug;
  name: string; // "Ghar Ka Achaar"
  short: string; // "Achaar" — nav, chips
  hindi: string;
  noun: string; // Devanagari word used as a large typographic motif
  blurb: string;
  image: string | null;
};

export type Product = {
  slug: string;
  name: string;
  hindi: string;
  category: CategorySlug;
  image: string | null;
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
    name: "Ghar Ke Namkeen",
    short: "Namkeen",
    hindi: "घर के नमकीन",
    noun: "नमकीन",
    blurb: "The everyday crunch of an Indian home — for chai, for guests and for quiet evenings.",
    image: "/brand/products/namkeen-mix.png",
  },
  {
    slug: "chatpata",
    name: "Ghar Ka Chatpata",
    short: "Snacks",
    hindi: "घर का चटपटा",
    noun: "चटपटा",
    blurb: "Chakli, mathri, saloni and festive favourites — the snacks that made every visit special.",
    image: "/brand/products/mathri.png",
  },
  {
    slug: "achaar",
    name: "Ghar Ka Achaar",
    short: "Achaar",
    hindi: "घर का अचार",
    noun: "अचार",
    blurb: "Pickles from kitchens across India — the jar that makes every thali complete.",
    image: "/brand/products/achaar/panchranga-achaar.jpg",
  },
  {
    slug: "chutney",
    name: "Ghar Ki Chutney",
    short: "Chutney",
    hindi: "घर की चटनी",
    noun: "चटनी",
    blurb: "Chhoti si chutney, badi si swad ki baat — recipes from every corner of India.",
    image: "/brand/products/chutney/rajasthani-lahsun-chutney.jpg",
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

const story: Record<CategorySlug, string> = {
  namkeen: "",
  chatpata: "",
  achaar:
    "Made the way pickles have always been made in Indian homes — patiently, and meant to be shared at every meal.",
  chutney:
    "A small spoonful that changes the whole plate — the kind of chutney every family swears by.",
};

/** Compact constructor for the pantry lines (achaar & chutney). */
function pantry(category: "achaar" | "chutney", name: string, hindi: string, tagline: string): Product {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return {
    slug,
    name,
    hindi,
    category,
    image: `/brand/products/${category}/${slug}.jpg`,
    tagline,
    description: story[category],
    ...unverified,
  };
}

const snacks: Product[] = [
  {
    slug: "chakli",
    name: "Chakli",
    hindi: "चकली",
    category: "chatpata",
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
    category: "chatpata",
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
    category: "chatpata",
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
    category: "chatpata",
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
    category: "chatpata",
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
    category: "namkeen",
    image: "/brand/products/soya-sticks.png",
    tagline: "Crisp sticks with a satisfying bite.",
    description: "A crunchy, snackable stick for the moments between meals.",
    ...unverified,
  },
  {
    slug: "potato-chips",
    name: "Potato Chips",
    hindi: "आलू चिप्स",
    category: "namkeen",
    image: "/brand/products/potato-chips.png",
    tagline: "Thin, light and homestyle.",
    description: "Thin, light potato chips with the simple, homestyle taste you remember.",
    ...unverified,
  },
  {
    slug: "biscuits",
    name: "Biscuits",
    hindi: "बिस्कुट",
    category: "chatpata",
    image: "/brand/products/biscuits.png",
    tagline: "Simple, homestyle biscuits for your chai.",
    description: "Simple biscuits made for dunking into a hot cup of chai.",
    ...unverified,
  },
];

const achaar: Product[] = [
  pantry("achaar", "Rajasthani Kairi Achaar", "राजस्थानी कैरी अचार", "Raw mango pickle with the bold spice of a Rajasthani kitchen."),
  pantry("achaar", "Punjabi Achaar", "पंजाबी अचार", "A hearty Punjabi-style pickle, made for a stack of hot parathas."),
  pantry("achaar", "Khatta Meetha Nimbu Achaar", "खट्टा मीठा नींबू अचार", "Lemon pickle that balances sweet and sour in every bite."),
  pantry("achaar", "Bharwa Hari Mirch Achaar", "भरवां हरी मिर्च अचार", "Stuffed green chillies with a fiery, generous masala."),
  pantry("achaar", "Lahsuni Achaar", "लहसुनी अचार", "Garlic pickle with a deep, warming bite."),
  pantry("achaar", "Aam Ki Launji", "आम की लौंजी", "A sweet-spiced mango relish from summer kitchens."),
  pantry("achaar", "Gujarati Methia Keri", "गुजराती मेथिया केरी", "Gujarat's beloved raw mango pickle with methi."),
  pantry("achaar", "Kesar Aam Chhundo", "केसर आम छुंदो", "Grated Kesar mango, sweet and gently spiced — a Gujarati classic."),
  pantry("achaar", "Amla Masala Achaar", "आंवला मसाला अचार", "Indian gooseberry in a tangy, spiced masala."),
  pantry("achaar", "Panchranga Achaar", "पंचरंगा अचार", "A colourful mixed pickle — five flavours in one jar."),
  pantry("achaar", "Chatpata Adrak Achaar", "चटपटा अदरक अचार", "Zingy ginger pickle with a chatpata kick."),
];

const chutney: Product[] = [
  pantry("chutney", "Rajasthani Lahsun Chutney", "राजस्थानी लहसुन चटनी", "Fiery garlic chutney from the heart of Rajasthan."),
  pantry("chutney", "Indori Tikhi Lahsun Chutney", "इंदौरी तीखी लहसुन चटनी", "Indore's sharp, spicy garlic chutney."),
  pantry("chutney", "Marwari Lal Mirch Chutney", "मारवाड़ी लाल मिर्च चटनी", "Red chilli chutney with true Marwari heat."),
  pantry("chutney", "Gujarati Khajur Imli Chutney", "गुजराती खजूर इमली चटनी", "Dates and tamarind — sweet, tangy and made for chaat."),
  pantry("chutney", "Khatta Meetha Imli Chutney", "खट्टी मीठी इमली चटनी", "The sweet-sour tamarind chutney of every Indian chaat."),
  pantry("chutney", "Desi Moongfali Chutney", "देसी मूंगफली चटनी", "A nutty, rustic peanut chutney with a homely warmth."),
  pantry("chutney", "Hari Mirch Thecha", "हरी मिर्च ठेचा", "Coarsely pounded green chilli thecha, bold and rustic."),
  pantry("chutney", "Lehsun Moongfali Chutney", "लहसुन मूंगफली चटनी", "Garlic and peanut, pounded together into something irresistible."),
  pantry("chutney", "Madrasi Curry Patta Chutney", "मद्रासी करी पत्ता चटनी", "Curry leaf chutney with a South Indian soul."),
];

export const products: Product[] = [...snacks, ...achaar, ...chutney];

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
