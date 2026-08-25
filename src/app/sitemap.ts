import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { categories } from "@/lib/data/categories";
import { devices } from "@/lib/data/devices";
import { brands } from "@/lib/data/brands";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteConfig.url}/`, changeFrequency: "daily", priority: 1 },
    { url: `${siteConfig.url}/sell`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteConfig.url}/buy`, changeFrequency: "daily", priority: 0.8 },
    { url: `${siteConfig.url}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteConfig.url}/terms-of-service`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${siteConfig.url}/sell/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const deviceRoutes: MetadataRoute.Sitemap = devices.map((d) => ({
    url: `${siteConfig.url}/sell/${d.category}/${d.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const brandRoutes: MetadataRoute.Sitemap = brands.map((b) => ({
    url: `${siteConfig.url}/brands/${b.slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...deviceRoutes, ...brandRoutes];
}
