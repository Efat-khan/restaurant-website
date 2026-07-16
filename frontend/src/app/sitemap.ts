import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { ROOMS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    "", "rooms", "dining", "experiences", "packages", "gallery",
    "about", "weddings", "corporate", "contact", "booking", "blog", "faq", "privacy", "terms",
  ];
  const base: MetadataRoute.Sitemap = routes.map((path) => ({
    url: `${SITE.url}/${path}`.replace(/\/$/, ""),
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "booking" || path === "rooms" ? 0.9 : 0.7,
  }));

  const rooms: MetadataRoute.Sitemap = ROOMS.map((r) => ({
    url: `${SITE.url}/rooms/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...base, ...rooms];
}
