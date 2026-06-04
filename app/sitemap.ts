import type { MetadataRoute } from "next";

import { publicSiteUrl } from "@/lib/public-site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: publicSiteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: publicSiteUrl + "/products/family-budget-ai",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: publicSiteUrl + "/articles/family-budget-ai",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
