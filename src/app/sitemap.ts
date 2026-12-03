import type { MetadataRoute } from "next";

import { site } from "@/config/site";

/** Only routes that exist are listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/tentang`, changeFrequency: "yearly", priority: 0.8 },
    { url: `${site.url}/pengalaman`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/pendidikan`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/proyek`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/kontak`, changeFrequency: "yearly", priority: 0.6 },
  ];

  return entries;
}
