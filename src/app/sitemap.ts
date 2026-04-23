import type { MetadataRoute } from "next";

const routes = [
  "",
  "/product",
  "/solutions",
  "/compare",
  "/pricing",
  "/customers",
  "/resources",
  "/about",
  "/contact"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://www.socialmetrics.ai${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8
  }));
}
