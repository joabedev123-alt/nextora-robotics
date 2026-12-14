import type { MetadataRoute } from "next";
import { isOfficialUrl, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isOfficialUrl(siteConfig.officialUrl)) return [];
  return [
    {
      url: siteConfig.officialUrl,
      lastModified: new Date(),
    },
  ];
}
