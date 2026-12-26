import type { Metadata } from "next";
import { DocsExperience } from "@/components/docs/DocsExperience";
import {
  buildBreadcrumbSchema,
  buildDocsCollectionItemListSchema,
  buildDynamicPageMetadata,
  buildDynamicPageSchemaGraph,
  DEFAULT_OG_IMAGE,
  fetchLivePublicDocs,
  serializeJsonLd,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

const PAGE_DESCRIPTION =
  "Explore EQ14 Docs — articles, executive blogs, company news, and organizational achievements across Corporate Training and Corporate Canvas.";

const DEFAULT_DOCS_KEYWORDS = [
  "EQ14 Docs",
  "Corporate Training Articles",
  "Corporate Strategy Blogs",
  "EQ14 News",
  "EQ14 Achievements",
];

export function generateMetadata(): Promise<Metadata> {
  return buildDynamicPageMetadata({
    title: "EQ14 Docs — Articles, Blogs, News & Achievements",
    description: PAGE_DESCRIPTION,
    path: "/docs/",
    image: DEFAULT_OG_IMAGE,
    keywords: DEFAULT_DOCS_KEYWORDS,
  });
}

export default async function DocsPage() {
  const publishedDocs = await fetchLivePublicDocs(true);
  const docsSchemaGraph = await buildDynamicPageSchemaGraph({
    path: "/docs/",
    name: "EQ14 Docs — Articles, Blogs, News & Achievements",
    description: PAGE_DESCRIPTION,
    hasBreadcrumb: true,
    keywords: DEFAULT_DOCS_KEYWORDS,
    extraNodes: [
      buildBreadcrumbSchema("/docs/", [
        { name: "Home", path: "/" },
        { name: "Docs", path: "/docs/" },
      ]),
      ...(publishedDocs.length > 0
        ? [buildDocsCollectionItemListSchema(publishedDocs)]
        : []),
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(docsSchemaGraph) }}
      />
      <DocsExperience initialDocs={publishedDocs} />
    </>
  );
}
