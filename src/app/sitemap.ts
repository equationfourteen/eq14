import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/corporate-training",
    "/corporate-canvas",
    "/programs",
    "/about",
    "/events",
    "/insights",
    "/work",
    "/contact",
    "/people",
    "/strategy",
    "/innovation",
    "/execution",
  ];

  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}/`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority:
      route === "" ||
      route === "/corporate-training" ||
      route === "/corporate-canvas"
        ? 1.0
        : 0.7,
  }));
}
