import { NextResponse } from "next/server";
import { fetchLiveSeoConfig } from "@/lib/seo";
import { siteConfig } from "@/data/siteConfig";

export const dynamic = "force-dynamic";

const FALLBACK_LLMS_TXT = `# ${siteConfig.name}

> ${siteConfig.primaryTagline} — ${siteConfig.brandStatement}

- Website: ${siteConfig.url}/
- Contact Email: ${siteConfig.contact.emailPlaceholder}
- Phone: ${siteConfig.contact.phonePlaceholder}
`;

export async function GET() {
  const liveSeo = await fetchLiveSeoConfig(true);
  const body =
    typeof liveSeo?.geo?.llmsTxt === "string" && liveSeo.geo.llmsTxt.trim().length > 20
      ? `${liveSeo.geo.llmsTxt.trimEnd()}\n`
      : FALLBACK_LLMS_TXT;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
