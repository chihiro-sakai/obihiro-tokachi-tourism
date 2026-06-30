import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `/${locale}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: locale === "ja" ? 1 : 0.8,
  }));
}
