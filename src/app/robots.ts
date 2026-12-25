import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import seoOverridesJson from "@/data/seo-overrides.json";
import { fetchLiveSeoConfig } from "@/lib/seo";

export const dynamic = "force-dynamic";

const DEFAULT_AI_CRAWLERS = [
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Claude-Web",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "cohere-ai",
].map((userAgent) => ({ userAgent, allow: true }));

export default async function robots(): Promise<MetadataRoute.Robots> {
  const liveSeo = await fetchLiveSeoConfig(true);
  const overrideBots =
    liveSeo?.geo?.aiCrawlers ??
    (
      seoOverridesJson as { geo?: { aiCrawlers?: Array<{ userAgent: string; allow: boolean }> } }
    )?.geo?.aiCrawlers;
  const crawlers =
    Array.isArray(overrideBots) && overrideBots.length > 0 ? overrideBots : DEFAULT_AI_CRAWLERS;

  return {
    rules: [
      ...crawlers.map((bot) => ({
        userAgent: bot.userAgent,
        ...(bot.allow ? { allow: "/", disallow: "/api/" } : { disallow: "/" }),
      })),
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
