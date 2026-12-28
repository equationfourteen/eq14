import { siteConfig } from "@/data/siteConfig";

export interface SeoFaqItemShape {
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

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export function normalizeTrailingSlashPath(path: string): string {
  if (!path || path === "/") return "/";
  const trimmed = path.startsWith("/") ? path : `/${path}`;
  return trimmed.endsWith("/") ? trimmed : `${trimmed}/`;
}

export function absoluteUrl(path: string): string {
  return `${siteConfig.url}${normalizeTrailingSlashPath(path)}`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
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
