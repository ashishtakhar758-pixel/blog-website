import type { MetadataRoute } from "next";
import { articles } from "../data/articles";

const baseUrl = "https://neuralhood.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/blog", "/categories", "/tools", "/models", "/about", "/search"].map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date("2026-08-25"), changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.8 }));
  return [...pages, ...articles.map((article) => ({ url: `${baseUrl}/blog/${article.slug}`, lastModified: new Date(article.date), changeFrequency: "monthly" as const, priority: article.featured ? 0.9 : 0.7 }))];
}