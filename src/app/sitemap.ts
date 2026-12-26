import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import seoOverridesJson from "@/data/seo-overrides.json";
import { fetchLivePublicDocs, fetchLiveSeoConfig } from "@/lib/seo";

export const dynamic = "force-dynamic";

const SITEMAP_LAST_MODIFIED = new Date().toISOString();

type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

const DEFAULT_ROUTES: Array<{ path: string; changeFrequency: ChangeFreq; priority: number }> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/corporate-training", changeFrequency: "monthly", priority: 1.0 },
  { path: "/corporate-canvas", changeFrequency: "monthly", priority: 1.0 },
  { path: "/docs", changeFrequency: "weekly", priority: 0.9 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy", changeFrequency: "monthly", priority: 0.3 },
  { path: "/cookies", changeFrequency: "monthly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [liveSeo, liveDocs] = await Promise.all([
    fetchLiveSeoConfig(true),
    fetchLivePublicDocs(true),
  ]);

  const docEntries: MetadataRoute.Sitemap = liveDocs.map((doc) => {
    const slugKey = encodeURIComponent(doc.slug || doc.id);
    const parsedDate = new Date(doc.updatedAt || doc.publishedDate || Date.now());
    return {
      url: `${siteConfig.url}/docs/${slugKey}/`,
      lastModified: Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
      changeFrequency:
        doc.category === "News" || doc.category === "Update" ? "weekly" : "monthly",
      priority: doc.featured ? 0.85 : 0.75,
    };
  });

  const overridePages =
    liveSeo?.pages ??
    (
      seoOverridesJson as {
        pages?: Array<{
          path: string;
          indexable?: boolean;
          changeFrequency?: ChangeFreq;
          priority?: number;
        }>;
      }
    )?.pages;

  if (Array.isArray(overridePages) && overridePages.length > 0) {
    const pageEntries: MetadataRoute.Sitemap = overridePages
      .filter((p) => p.indexable !== false)
      .map((p) => {
        const cleanPath = p.path === "/" ? "/" : p.path.endsWith("/") ? p.path : `${p.path}/`;
        return {
          url: `${siteConfig.url}${cleanPath}`,
          lastModified: new Date(),
          changeFrequency: p.changeFrequency || "monthly",
          priority: Number(p.priority ?? 0.7),
        };
      });
    return [...pageEntries, ...docEntries];
  }

  return [
    ...DEFAULT_ROUTES.map(({ path, changeFrequency, priority }) => ({
      url: `${siteConfig.url}${path}/`,
      lastModified: SITEMAP_LAST_MODIFIED,
      changeFrequency,
      priority,
    })),
    ...docEntries,
  ];
}
