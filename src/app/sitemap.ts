import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/carte", "/emplacements", "/a-propos"];
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/emplacements" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
