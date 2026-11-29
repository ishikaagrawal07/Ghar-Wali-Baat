import type { MetadataRoute } from "next";
import { categories, products } from "@/data/products";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "weekly") => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1),
    page("/shop", 0.9),
    ...categories.map((c) => page(`/shop?category=${c.slug}`, 0.8)),
    ...products.map((p) => ({ ...page(`/shop/${p.slug}`, 0.8), ...(p.image && { images: [`${site.url}${p.image}`] }) })),
    page("/our-story", 0.6, "monthly"),
    page("/contact", 0.5, "monthly"),
    // Policy, FAQ, account and wishlist pages are noindex until they have real content.
  ];
}
