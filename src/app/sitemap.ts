import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://satwikgj.vercel.app";
  return [
    { url: base, lastModified: new Date(), priority: 1 },
    { url: `${base}/about`, lastModified: new Date(), priority: 0.9 },
    { url: `${base}/portfolio`, lastModified: new Date(), priority: 0.9 },
  ];
}
