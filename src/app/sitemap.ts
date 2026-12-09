import type { MetadataRoute } from "next";

import { getAllLabs } from "@/lib/labs";
import { site } from "@/lib/site";

const LAST_UPDATED = new Date("2026-12-09");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/labs", "/about", "/contact", "/cv"].map((route) => ({
    url: `${site.url}${route}`,
    lastModified: LAST_UPDATED,
    changeFrequency: route === "/labs" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/labs" ? 0.9 : route === "/cv" ? 0.8 : 0.7,
  }));

  const labRoutes = getAllLabs().map((lab) => ({
    url: `${site.url}/labs/${lab.meta.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...labRoutes];
}
