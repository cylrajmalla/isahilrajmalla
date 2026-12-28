import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.sahilrajmalla.com.np",
      lastModified: new Date("2026-12-28"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://www.sahilrajmalla.com.np/Sahil-Raj-Malla-CV.pdf",
      lastModified: new Date("2026-12-28"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
