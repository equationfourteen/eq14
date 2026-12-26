import { NextResponse } from "next/server";
import { fetchLivePublicDocs, fetchLiveSeoConfig } from "@/lib/seo";
import { siteConfig } from "@/data/siteConfig";

export const dynamic = "force-dynamic";

const FALLBACK_LLMS_TXT = `# ${siteConfig.name}

> ${siteConfig.primaryTagline} — ${siteConfig.brandStatement}

- Website: ${siteConfig.url}/
- Contact Email: ${siteConfig.contact.emailPlaceholder}
- Phone: ${siteConfig.contact.phonePlaceholder}
`;

export async function GET() {
  const [liveSeo, liveDocs] = await Promise.all([
    fetchLiveSeoConfig(true),
    fetchLivePublicDocs(true),
  ]);
  const baseBody =
    typeof liveSeo?.geo?.llmsTxt === "string" && liveSeo.geo.llmsTxt.trim().length > 20
      ? liveSeo.geo.llmsTxt.trimEnd()
      : FALLBACK_LLMS_TXT.trimEnd();

  const docsSectionLines =
    liveDocs.length > 0
      ? [
          "",
          "## Published EQ14 Docs, Insights & Updates",
          ...liveDocs.slice(0, 30).map((doc) => {
            const slugKey = encodeURIComponent(doc.slug || doc.id);
            const url = `${siteConfig.url}/docs/${slugKey}/`;
            const label = doc.title.trim() || "EQ14 Photo Update";
            const meta = [doc.category, doc.tag, doc.publishedDate].filter(Boolean).join(" | ");
            const summary = doc.summary.trim() ? `: ${doc.summary.trim()}` : "";
            return `- [${label}](${url}) (${meta})${summary}`;
          }),
        ].join("\n")
      : "";

  const body = `${baseBody}${docsSectionLines ? `\n${docsSectionLines}` : ""}\n`;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
