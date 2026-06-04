import type { MetadataRoute } from "next";

import { publicSiteHostname, publicSiteUrl } from "@/lib/public-site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/studio", "/api/", "/checkout"],
    },
    host: publicSiteHostname,
    sitemap: `${publicSiteUrl}/sitemap.xml`,
  };
}
