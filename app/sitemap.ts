import type { MetadataRoute } from "next";
import { sectors } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://geevishmangroup.com";
  const staticRoutes = ["", "/about", "/contact", "/privacy", "/terms"].map((route) => ({ url: `${base}${route}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.7 }));
  const sectorRoutes = sectors.map((sector) => ({ url: `${base}/sectors/${sector.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: sector.slug === "it" ? 0.9 : 0.75 }));
  return [...staticRoutes, ...sectorRoutes];
}
