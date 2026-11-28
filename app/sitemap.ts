import type { MetadataRoute } from "next";
import { sectors } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

const lastModified = new Date("2026-11-28T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/contact", "/privacy", "/terms"].map((route) => ({ url: `${SITE_URL}${route}`, lastModified, changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.7 }));
  const sectorRoutes = sectors.map((sector) => ({ url: `${SITE_URL}/sectors/${sector.slug}`, lastModified, changeFrequency: "monthly" as const, priority: sector.slug === "it" ? 0.9 : 0.75 }));
  return [...staticRoutes, ...sectorRoutes];
}
