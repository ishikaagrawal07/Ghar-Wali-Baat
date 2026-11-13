// Real customer reviews only. Leave empty until genuine reviews are collected —
// the homepage shows a designed empty state while this list is empty.

export type Review = {
  name: string;
  city?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  productSlug?: string;
  verified: boolean; // true only for a confirmed purchase
};

export const reviews: Review[] = [];
