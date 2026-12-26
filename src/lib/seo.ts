import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import seoOverridesJson from "@/data/seo-overrides.json";
import type { PublicDocsItem } from "@/components/providers/PublicContentProvider";

interface SeoOverrideKeyword {
  keyword: string;
  status?: string;
}

interface SeoOverridePage {
  path: string;
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  indexable?: boolean;
  follow?: boolean;
  priority?: number;
  changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  keywords?: SeoOverrideKeyword[];
}

interface SeoFaqItemShape {
  question: string;
  answer: string;
}

export interface SeoFaqCollectionShape {
  eyebrow: string;
  heading: string;
  subheading: string;
  path: string;
  items: SeoFaqItemShape[];
}

interface SeoOverridesShape {
  pages?: SeoOverridePage[];
  aeo?: {
    organization?: {
      name?: string;
      legalName?: string;
      slogan?: string;
      description?: string;
      email?: string;
      phone?: string;
      streetAddress?: string;
      addressLocality?: string;
      addressCountry?: string;
      areaServed?: string;
    };
    faqs?: {
      home?: SeoFaqCollectionShape;
      training?: SeoFaqCollectionShape;
      canvas?: SeoFaqCollectionShape;
    };
  };
  geo?: {
    llmsTxt?: string;
    aiCrawlers?: Array<{ userAgent: string; allow: boolean }>;
  };
}

const seoOverrides = seoOverridesJson as SeoOverridesShape;
const PRODUCTION_API_ORIGIN = "https://eq14-backend.onrender.com";

export function resolveServerApiOrigin(): string | null {
  const explicit = process.env.NEXT_PUBLIC_PUBLIC_API_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const webhook = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim();
  if (webhook) {
    try {
      return new URL(webhook).origin;
    } catch {
      // Fall through to production default
    }
  }

  if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
    return PRODUCTION_API_ORIGIN;
  }
  return null;
}

export async function fetchLiveSeoConfig(noStore = false): Promise<SeoOverridesShape | null> {
  const origin = resolveServerApiOrigin();
  if (!origin) return null;
  try {
    const fetchUrl = noStore
      ? `${origin}/api/public/seo-export?ts=${Date.now()}`
      : `${origin}/api/public/seo-export`;
    const res = await fetch(fetchUrl, {
      ...(noStore ? { cache: "no-store" as const } : { next: { revalidate: 60 } }),
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const payload = (await res.json().catch(() => null)) as {
      ok?: boolean;
      seoConfig?: SeoOverridesShape;
    } | null;
    if (!payload?.ok || !payload.seoConfig) return null;
    return payload.seoConfig;
  } catch {
    return null;
  }
}

export function resolveSeoImageUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return trimmed;
  if (trimmed.startsWith("/api/")) {
    const origin = resolveServerApiOrigin() || PRODUCTION_API_ORIGIN;
    return `${origin}${trimmed}`;
  }
  return trimmed;
}

export async function fetchLivePublicDocs(noStore = false): Promise<PublicDocsItem[]> {
  const origin = resolveServerApiOrigin();
  if (!origin) return [];
  try {
    const fetchUrl = noStore
      ? `${origin}/api/public/docs?ts=${Date.now()}`
      : `${origin}/api/public/docs`;
    const res = await fetch(fetchUrl, {
      ...(noStore ? { cache: "no-store" as const } : { next: { revalidate: 60 } }),
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return [];
    const payload = (await res.json().catch(() => null)) as {
      ok?: boolean;
      docs?: PublicDocsItem[];
    } | null;
    if (!payload?.ok || !Array.isArray(payload.docs)) return [];
    return payload.docs.filter((doc) => doc.status === "Published");
  } catch {
    return [];
  }
}

export function plainTextFromDocContent(raw: string): string {
  return String(raw || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/[#>*_`~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;
export const LOGO_ID = `${siteConfig.url}/#logo`;

export const DEFAULT_OG_IMAGE = {
  url: "/images/canvas-events-hero.webp",
  width: 1200,
  height: 675,
  alt: "EQ14 — Corporate Growth, Learning, Innovation & Execution",
} as const;

export const TRAINING_OG_IMAGE = {
  url: "/images/training-workshop.webp",
  width: 1280,
  height: 714,
  alt: "EQ14 Corporate Training — Leadership & Workforce Development Workshop",
} as const;

export const CANVAS_OG_IMAGE = {
  url: "/images/canvas-events-hero.webp",
  width: 1200,
  height: 675,
  alt: "EQ14 Corporate Canvas — Corporate Events, Retreats & Strategic Frameworks",
} as const;

export function normalizeTrailingSlashPath(path: string): string {
  if (!path || path === "/") return "/";
  const trimmed = path.startsWith("/") ? path : `/${path}`;
  return trimmed.endsWith("/") ? trimmed : `${trimmed}/`;
}

export function absoluteUrl(path: string): string {
  return `${siteConfig.url}${normalizeTrailingSlashPath(path)}`;
}

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: string;
  keywords?: string[];
  image?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
}

export function buildPageMetadata(
  {
    title,
    description,
    path,
    absoluteTitle,
    keywords,
    image = DEFAULT_OG_IMAGE,
  }: PageMetadataInput,
  liveOverrides?: SeoOverridesShape | null
): Metadata {
  const sourceOverrides = liveOverrides ?? seoOverrides;
  const canonicalPath = normalizeTrailingSlashPath(path);
  const canonicalUrl = absoluteUrl(canonicalPath);
  const overridePage = (sourceOverrides.pages ?? []).find(
    (p) => normalizeTrailingSlashPath(p.path) === canonicalPath
  );

  const effectiveTitle = overridePage?.title?.trim() || title;
  const effectiveDescription = overridePage?.description?.trim() || description;
  const overrideActiveKeywords = (overridePage?.keywords ?? [])
    .filter((k) => k.status !== "paused" && k.keyword?.trim())
    .map((k) => k.keyword.trim());
  const effectiveKeywords =
    overrideActiveKeywords.length > 0 ? overrideActiveKeywords : keywords;
  const effectiveImage = overridePage?.ogImage?.trim()
    ? { ...image, url: resolveSeoImageUrl(overridePage.ogImage) }
    : image;

  const isRootAbsolute = Boolean(overridePage?.title?.includes(siteConfig.name)) || Boolean(absoluteTitle);
  const socialTitle =
    overridePage?.ogTitle?.trim() ||
    (isRootAbsolute ? (overridePage?.title?.trim() || absoluteTitle || effectiveTitle) : `${effectiveTitle} | ${siteConfig.name}`);
  const socialDescription = overridePage?.ogDescription?.trim() || effectiveDescription;

  return {
    title: isRootAbsolute
      ? { absolute: overridePage?.title?.trim() || absoluteTitle || effectiveTitle }
      : effectiveTitle,
    description: effectiveDescription,
    ...(effectiveKeywords ? { keywords: effectiveKeywords } : {}),
    ...(overridePage && (overridePage.indexable === false || overridePage.follow === false)
      ? {
          robots: {
            index: overridePage.indexable !== false,
            follow: overridePage.follow !== false,
          },
        }
      : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      type: "website",
      siteName: siteConfig.name,
      url: canonicalUrl,
      images: [effectiveImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [effectiveImage.url],
    },
  };
}

export async function buildDynamicPageMetadata(
  input: PageMetadataInput
): Promise<Metadata> {
  const liveSeo = await fetchLiveSeoConfig();
  return buildPageMetadata(input, liveSeo);
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildRootSchemaGraph(liveOverrides?: SeoOverridesShape | null) {
  const orgOverride = (liveOverrides ?? seoOverrides).aeo?.organization;
  const orgName = orgOverride?.name?.trim() || siteConfig.name;
  const orgLegalName = orgOverride?.legalName?.trim() || siteConfig.legalName;
  const orgSlogan = orgOverride?.slogan?.trim() || siteConfig.primaryTagline;
  const orgDesc = orgOverride?.description?.trim() || siteConfig.brandStatement;
  const orgEmail = orgOverride?.email?.trim() || siteConfig.contact.emailPlaceholder;
  const orgPhone = orgOverride?.phone?.trim() || siteConfig.contact.phonePlaceholder;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: orgName,
        legalName: orgLegalName,
        url: `${siteConfig.url}/`,
        logo: {
          "@type": "ImageObject",
          "@id": LOGO_ID,
          url: `${siteConfig.url}/eq14-logo.webp`,
          width: 512,
          height: 341,
          caption: orgName,
        },
        description: orgDesc,
        slogan: orgSlogan,
        email: orgEmail,
        telephone: orgPhone,
        address: {
          "@type": "PostalAddress",
          streetAddress: orgOverride?.streetAddress?.trim() || "EQ 14, Scheme No. 140",
          addressLocality: orgOverride?.addressLocality?.trim() || "Indore",
          addressCountry: orgOverride?.addressCountry?.trim() || "IN",
        },
        areaServed: (() => {
          const rawArea = orgOverride?.areaServed?.trim();
          if (!rawArea) {
            return [
              { "@type": "Country", name: "India" },
              { "@type": "Place", name: "International" },
            ];
          }
          const parts = rawArea
            .split(/[,&/]/)
            .map((s) => s.trim())
            .filter(Boolean);
          return (parts.length > 0 ? parts : [rawArea]).map((name) => ({
            "@type": name.toLowerCase() === "india" ? "Country" : "Place",
            name,
          }));
        })(),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: orgEmail,
            telephone: orgPhone,
            areaServed: "IN",
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${siteConfig.url}/`,
        name: orgName,
        description: orgDesc,
        publisher: { "@id": ORGANIZATION_ID },
        inLanguage: "en",
      },
    ],
  };
}

export async function buildDynamicRootSchemaGraph() {
  const liveSeo = await fetchLiveSeoConfig();
  return buildRootSchemaGraph(liveSeo);
}

export async function fetchLiveFaqCollection(
  page: "home" | "training" | "canvas"
): Promise<SeoFaqCollectionShape | null> {
  const liveSeo = await fetchLiveSeoConfig();
  const col = liveSeo?.aeo?.faqs?.[page];
  if (col && Array.isArray(col.items) && col.items.length > 0) {
    return col;
  }
  return null;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(pagePath: string, items: BreadcrumbItem[]) {
  const pageUrl = absoluteUrl(pagePath);
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export interface WebPageSchemaInput {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "ContactPage";
  hasBreadcrumb?: boolean;
  keywords?: string[];
}

export function buildWebPageSchema({
  path,
  name,
  description,
  type = "WebPage",
  hasBreadcrumb = false,
  keywords,
}: WebPageSchemaInput) {
  const url = absoluteUrl(path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    inLanguage: "en",
    ...(keywords && keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
    ...(hasBreadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
  };
}

export interface DynamicPageSchemaGraphInput extends WebPageSchemaInput {
  extraNodes?: Record<string, unknown>[];
}

export async function buildDynamicPageSchemaGraph({
  path,
  name,
  description,
  type = "WebPage",
  hasBreadcrumb = false,
  keywords,
  extraNodes = [],
}: DynamicPageSchemaGraphInput) {
  const liveSeo = await fetchLiveSeoConfig();
  const source = liveSeo ?? seoOverrides;
  const canonicalPath = normalizeTrailingSlashPath(path);
  const overridePage = (source.pages ?? []).find(
    (p) => normalizeTrailingSlashPath(p.path) === canonicalPath
  );

  const effectiveName = overridePage?.title?.trim() || name;
  const effectiveDescription = overridePage?.description?.trim() || description;
  const activeOverrideKeywords = (overridePage?.keywords ?? [])
    .filter((k) => k.status !== "paused" && k.keyword?.trim())
    .map((k) => k.keyword.trim());
  const effectiveKeywords =
    activeOverrideKeywords.length > 0 ? activeOverrideKeywords : keywords;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageSchema({
        path,
        name: effectiveName,
        description: effectiveDescription,
        type,
        hasBreadcrumb,
        keywords: effectiveKeywords,
      }),
      ...extraNodes,
    ],
  };
}

export interface ServiceSchemaInput {
  path: string;
  idFragment: string;
  name: string;
  serviceType: string;
  description: string;
}

export function buildServiceSchema({
  path,
  idFragment,
  name,
  serviceType,
  description,
}: ServiceSchemaInput) {
  const url = absoluteUrl(path);
  return {
    "@type": "Service",
    "@id": `${url}#${idFragment}`,
    name,
    serviceType,
    description,
    url,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "International" },
    ],
  };
}

export interface ItemListEntry {
  name: string;
  description?: string;
}

export function buildItemListSchema(
  path: string,
  idFragment: string,
  name: string,
  items: ItemListEntry[]
) {
  const url = absoluteUrl(path);
  return {
    "@type": "ItemList",
    "@id": `${url}#${idFragment}`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export function buildFaqPageSchema(path: string, items: readonly FaqSchemaItem[]) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildDocPostingSchema(doc: PublicDocsItem) {
  const slugKey = encodeURIComponent(doc.slug || doc.id);
  const canonicalUrl = absoluteUrl(`/docs/${slugKey}/`);
  const schemaType =
    doc.category === "Blog"
      ? "BlogPosting"
      : doc.category === "News" || doc.category === "Update"
        ? "NewsArticle"
        : "Article";

  const plainBody = plainTextFromDocContent(doc.content);
  const wordCount = plainBody ? plainBody.split(/\s+/).filter(Boolean).length : 0;
  const description = doc.summary.trim() || plainBody.slice(0, 160) || doc.title;
  const imageUrl = doc.coverImageUrl?.trim()
    ? resolveSeoImageUrl(doc.coverImageUrl)
    : `${siteConfig.url}${DEFAULT_OG_IMAGE.url}`;

  const keywords = [
    doc.tag?.trim(),
    doc.category,
    "EQ14",
    "Equation 14",
    "Corporate Training",
    "Corporate Canvas",
  ].filter(Boolean);

  return {
    "@type": schemaType,
    "@id": `${canonicalUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
    },
    headline: doc.title,
    description,
    url: canonicalUrl,
    datePublished: doc.publishedDate || doc.createdAt || new Date().toISOString().slice(0, 10),
    dateModified: doc.updatedAt || doc.publishedDate || new Date().toISOString(),
    articleSection: doc.category,
    keywords: keywords.join(", "),
    wordCount,
    inLanguage: "en",
    isAccessibleForFree: true,
    image: [imageUrl],
    author: {
      "@type": doc.author?.includes("EQ14") ? "Organization" : "Person",
      name: doc.author?.trim() || siteConfig.name,
    },
    publisher: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function buildDocsCollectionItemListSchema(docs: PublicDocsItem[]) {
  const url = absoluteUrl("/docs/");
  const topDocs = docs.slice(0, 30);
  return {
    "@type": "ItemList",
    "@id": `${url}#publications-list`,
    name: "EQ14 Published Docs, Articles, Blogs, News & Achievements",
    numberOfItems: topDocs.length,
    itemListElement: topDocs.map((doc, index) => {
      const slugKey = encodeURIComponent(doc.slug || doc.id);
      return {
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/docs/${slugKey}/`),
        name: doc.title,
      };
    }),
  };
}
