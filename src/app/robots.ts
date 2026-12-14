import type { MetadataRoute } from "next";
import { isOfficialUrl, siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const indexable =
    process.env.NEXT_PUBLIC_SITE_ENV === "production" && isOfficialUrl(siteConfig.officialUrl);

  if (!indexable) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.officialUrl}/sitemap.xml`,
  };
}
