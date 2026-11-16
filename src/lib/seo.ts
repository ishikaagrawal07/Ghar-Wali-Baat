import type { Metadata } from "next";
import { site } from "@/data/site";

/** Per-page metadata with a canonical URL and matching Open Graph fields. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      ...(image && { images: [image] }),
    },
    twitter: { title: `${title} | ${site.name}`, description, ...(image && { images: [image.url] }) },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
