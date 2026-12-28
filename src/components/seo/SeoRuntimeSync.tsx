"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { usePublicContent } from "@/components/providers/PublicContentProvider";
import { serializeJsonLd } from "@/lib/seo-client";

function normalizeRoutePath(raw: string): string {
  const clean = (raw || "/").split("?")[0].split("#")[0];
  if (!clean || clean === "/") return "/";
  const leading = clean.startsWith("/") ? clean : `/${clean}`;
  return leading.endsWith("/") ? leading : `${leading}/`;
}

function upsertMetaTag(attr: "name" | "property", key: string, content: string) {
  if (!content || typeof document === "undefined") return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function SeoRuntimeSync() {
  const pathname = usePathname() || "/";
  const { seoConfig, isLiveSynced } = usePublicContent();

  useEffect(() => {
    if (!isLiveSynced || !seoConfig) return;

    const cleanPath = normalizeRoutePath(pathname);
    const pageRule = seoConfig.pages.find(
      (p) => normalizeRoutePath(p.path) === cleanPath
    );

    if (pageRule) {
      const nextTitle =
        pageRule.title.includes("EQ14") || cleanPath === "/"
          ? pageRule.title
          : `${pageRule.title} | EQ14`;
      document.title = nextTitle;
      upsertMetaTag("name", "description", pageRule.description);

      const activeKeywords = (pageRule.keywords || [])
        .filter((k) => k.status !== "paused" && k.keyword.trim())
        .map((k) => k.keyword.trim());
      if (activeKeywords.length > 0) {
        upsertMetaTag("name", "keywords", activeKeywords.join(", "));
      }

      upsertMetaTag("property", "og:title", pageRule.ogTitle || nextTitle);
      upsertMetaTag("property", "og:description", pageRule.ogDescription || pageRule.description);
      upsertMetaTag("name", "twitter:title", pageRule.ogTitle || nextTitle);
      upsertMetaTag("name", "twitter:description", pageRule.ogDescription || pageRule.description);
    }

    const org = seoConfig.aeo?.organization;
    if (org) {
      const scriptId = "eq14-live-aeo-jsonld";
      let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.id = scriptId;
        scriptEl.type = "application/ld+json";
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = serializeJsonLd({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": "https://www.equation14.com/#organization-live",
            name: org.name,
            legalName: org.legalName,
            slogan: org.slogan,
            description: org.description,
            email: org.email,
            telephone: org.phone,
            address: {
              "@type": "PostalAddress",
              streetAddress: org.streetAddress,
              addressLocality: org.addressLocality,
              addressCountry: org.addressCountry,
            },
            ...(org.areaServed?.trim()
              ? {
                  areaServed: org.areaServed
                    .split(/[,&/]/)
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .map((name) => ({
                      "@type": name.toLowerCase() === "india" ? "Country" : "Place",
                      name,
                    })),
                }
              : {}),
          },
          ...(pageRule
            ? [
                {
                  "@type": "WebPage",
                  "@id": `https://www.equation14.com${cleanPath}#webpage-live`,
                  url: `https://www.equation14.com${cleanPath}`,
                  name: pageRule.title,
                  description: pageRule.description,
                  keywords: (pageRule.keywords || [])
                    .filter((k) => k.status !== "paused" && k.keyword.trim())
                    .map((k) => k.keyword.trim())
                    .join(", "),
                },
              ]
            : []),
        ],
      });
    }
  }, [pathname, seoConfig, isLiveSynced]);

  return null;
}
