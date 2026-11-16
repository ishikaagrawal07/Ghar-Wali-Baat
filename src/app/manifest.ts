import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.taglineLatin}`,
    short_name: "Gharwali बात",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f9f6ef",
    theme_color: "#701f32",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
