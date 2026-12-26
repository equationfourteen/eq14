import type { Metadata } from "next";
import { DocsExperience } from "@/components/docs/DocsExperience";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildDocPostingSchema,
  buildDynamicPageSchemaGraph,
  DEFAULT_OG_IMAGE,
  fetchLivePublicDocs,
  plainTextFromDocContent,
  resolveSeoImageUrl,
  serializeJsonLd,
} from "@/lib/seo";
import { siteConfig } from "@/data/siteConfig";

export const dynamic = "force-dynamic";

interface DocSlugPageProps {
  params: Promise<{ slug: string }>;
}

function findMatchingDoc(
  docs: Awaited<ReturnType<typeof fetchLivePublicDocs>>,
  rawSlug: string
) {
  const target = decodeURIComponent(String(rawSlug || "")).trim();
  if (!target) return null;
  return docs.find((d) => d.slug === target || d.id === target) ?? null;
}

export async function generateMetadata({ params }: DocSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const docs = await fetchLivePublicDocs(true);
  const doc = findMatchingDoc(docs, slug);

  if (!doc) {
    return {
      title: "Publication — EQ14 Docs",
      description:
        "Articles, executive blogs, company news, and organizational achievements by EQ14.",
      robots: { index: false, follow: true },
    };
  }

  const canonicalKey = encodeURIComponent(doc.slug || doc.id);
  const canonicalPath = `/docs/${canonicalKey}/`;
  const canonicalUrl = absoluteUrl(canonicalPath);
  const plainBody = plainTextFromDocContent(doc.content);
  const description = doc.summary.trim() || plainBody.slice(0, 158) || doc.title;
  const ogImageUrl = doc.coverImageUrl?.trim()
    ? resolveSeoImageUrl(doc.coverImageUrl)
    : DEFAULT_OG_IMAGE.url;

  const keywords = [
    doc.title,
    doc.tag?.trim(),
    doc.category,
    "EQ14",
    "Equation 14",
    "Corporate Training",
    "Corporate Canvas",
  ].filter(Boolean) as string[];

  return {
    title: `${doc.title} — EQ14 ${doc.category}`,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${doc.title} | ${siteConfig.name}`,
      description,
      type: "article",
      siteName: siteConfig.name,
      url: canonicalUrl,
      publishedTime: doc.publishedDate || doc.createdAt,
      modifiedTime: doc.updatedAt || doc.publishedDate,
      authors: [doc.author || siteConfig.name],
      section: doc.category,
      tags: doc.tag ? [doc.tag, doc.category] : [doc.category],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 675,
          alt: doc.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${doc.title} | ${siteConfig.name}`,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function DocDetailPage({ params }: DocSlugPageProps) {
  const { slug } = await params;
  const docs = await fetchLivePublicDocs(true);
  const doc = findMatchingDoc(docs, slug);
  const decodedSlug = decodeURIComponent(String(slug || "")).trim();

  if (!doc) {
    return <DocsExperience initialDocs={docs} initialSlug={decodedSlug} />;
  }

  const canonicalKey = encodeURIComponent(doc.slug || doc.id);
  const canonicalPath = `/docs/${canonicalKey}/`;
  const plainBody = plainTextFromDocContent(doc.content);
  const description = doc.summary.trim() || plainBody.slice(0, 158) || doc.title;

  const schemaGraph = await buildDynamicPageSchemaGraph({
    path: canonicalPath,
    name: doc.title,
    description,
    hasBreadcrumb: true,
    keywords: [doc.tag, doc.category, "EQ14"].filter(Boolean),
    extraNodes: [
      buildBreadcrumbSchema(canonicalPath, [
        { name: "Home", path: "/" },
        { name: "Docs", path: "/docs/" },
        { name: doc.title, path: canonicalPath },
      ]),
      buildDocPostingSchema(doc),
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemaGraph) }}
      />
      <DocsExperience initialDocs={docs} initialSlug={decodedSlug} />
    </>
  );
}
