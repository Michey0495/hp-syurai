import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://hp-syurai.vercel.app";
  const lastModified = new Date("2026-03-30");

  return [
    { url: base, lastModified, changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/menu`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/info`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified, changeFrequency: "monthly", priority: 0.6 },
  ];
}
