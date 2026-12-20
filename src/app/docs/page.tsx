import type { Metadata } from "next";
import { DocsExperience } from "@/components/docs/DocsExperience";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
  DEFAULT_OG_IMAGE,
  serializeJsonLd,
} from "@/lib/seo";

const PAGE_DESCRIPTION =
  "Explore EQ14 Docs — articles, executive blogs, company news, and organizational achievements across Corporate Training and Corporate Canvas.";

export const metadata: Metadata = buildPageMetadata({
  title: "EQ14 Docs — Articles, Blogs, News & Achievements",
  description: PAGE_DESCRIPTION,
  path: "/docs/",
  image: DEFAULT_OG_IMAGE,
  keywords: [
    "EQ14 Docs",
    "Corporate Training Articles",
    "Corporate Strategy Blogs",
    "EQ14 News",
    "EQ14 Achievements",
  ],
});

const docsSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    buildWebPageSchema({
      path: "/docs/",
      name: "EQ14 Docs — Articles, Blogs, News & Achievements",
      description: PAGE_DESCRIPTION,
      hasBreadcrumb: true,
    }),
    buildBreadcrumbSchema("/docs/", [
      { name: "Home", path: "/" },
      { name: "Docs", path: "/docs/" },
    ]),
  ],
};

export default function DocsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(docsSchemaGraph) }}
      />
      <DocsExperience />
    </>
  );
}
