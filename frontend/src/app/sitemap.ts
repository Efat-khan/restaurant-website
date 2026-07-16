import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "", "rooms", "dining", "experiences", "packages", "gallery",
    "about", "contact", "booking", "blog", "faq", "privacy", "terms",
  ];
  const now = new Date();
  return routes.map((path) => ({
    url: `${SITE.url}/${path}`.replace(/\/$/, ""),
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "booking" || path === "rooms" ? 0.9 : 0.7,
  }));
}
