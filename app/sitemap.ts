import type { MetadataRoute } from "next";
import { sectors } from "@/lib/data";
import { insights } from "@/lib/insights";
import { SITE_URL } from "@/lib/site";

const lastModified = new Date("2026-12-02T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/insights`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
  const sectorRoutes: MetadataRoute.Sitemap = sectors.map((sector) => ({
    url: `${SITE_URL}/services/${sector.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: sector.slug === "it" ? 0.9 : 0.75,
  }));
  const insightRoutes: MetadataRoute.Sitemap = insights.map((insight) => ({
    url: `${SITE_URL}/insights/${insight.slug}`,
    lastModified: new Date(`${insight.updatedAt}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...staticRoutes, ...sectorRoutes, ...insightRoutes];
}
