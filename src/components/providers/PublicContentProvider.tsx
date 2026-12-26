"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { heroContent } from "@/data/home";
import { siteConfig } from "@/data/siteConfig";
import { uiContent } from "@/data/ui";
import { faqContent } from "@/data/faq";
import { footerColumns, primaryNavigation } from "@/data/navigation";
import {
  corporateCanvasData,
  corporateCanvasEventsData,
  corporateTrainingData,
  corporateTrainingExtendedData,
} from "@/data/divisions";
import { setRuntimeSubmitInterval } from "@/components/forms/form-utils";
import {
  mergeSiteOverride,
  siteImages,
  type SiteImageSlots,
  type SiteImageValue,
} from "@/lib/siteBuilderMerge";

export type PublicDocsCategory = "Article" | "Blog" | "News" | "Achievement" | "Update";
export type PublicDocsCoverPosition =
  | "top-banner"
  | "hero-wide"
  | "left-split"
  | "right-split"
  | "compact-inline"
  | "none";

export interface PublicDocsGalleryImage {
  id: string;
  url: string;
  caption?: string;
  layout?: "grid" | "full-width" | "left-float" | "right-float";
}

export interface PublicDocsItem {
  id: string;
  category: PublicDocsCategory;
  slug: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  tag: string;
  coverImageUrl: string;
  coverPosition?: PublicDocsCoverPosition;
  galleryImages?: PublicDocsGalleryImage[];
  publishedDate: string;
  featured: boolean;
  showInUpdates?: boolean;
  status: "Published" | "Draft" | "Archived";
  createdAt?: string;
  updatedAt?: string;
}

export interface PublicSiteContent {
  hero: {
    headlineLines: string[];
    supportingCopy: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    statementParagraphs: string[];
    updatesEnabled?: boolean;
    updatesHeading?: string;
    updatesCategoryFilter?: "All" | PublicDocsCategory;
    updatesMaxItems?: number;
    updatesSpeedSeconds?: number;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

export interface PublicSettings {
  contactEmail: string;
  enableHoneypot: boolean;
  rateLimitSeconds: number;
  maintenanceBanner: boolean;
  maintenanceMessage: string;
}

export interface PublicSeoKeyword {
  keyword: string;
  status: "active" | "performing" | "underperforming" | "paused";
}

export interface PublicSeoPage {
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  keywords?: PublicSeoKeyword[];
}

export interface PublicFaqItem {
  question: string;
  answer: string;
}

export interface PublicFaqCollection {
  eyebrow: string;
  heading: string;
  subheading: string;
  path: string;
  items: PublicFaqItem[];
}

export interface PublicSeoConfig {
  pages: PublicSeoPage[];
  aeo?: {
    organization?: {
      name: string;
      legalName: string;
      slogan: string;
      description: string;
      email: string;
      phone: string;
      streetAddress: string;
      addressLocality: string;
      addressCountry: string;
      areaServed?: string;
    };
    faqs?: {
      home?: PublicFaqCollection;
      training?: PublicFaqCollection;
      canvas?: PublicFaqCollection;
    };
  };
}

export interface LiveSiteData {
  ui: typeof uiContent;
  heroContent: typeof heroContent;
  siteConfig: typeof siteConfig;
  primaryNavigation: typeof primaryNavigation;
  footerColumns: typeof footerColumns;
  faqContent: typeof faqContent;
  corporateTrainingData: typeof corporateTrainingData;
  corporateTrainingExtendedData: typeof corporateTrainingExtendedData;
  corporateCanvasData: typeof corporateCanvasData;
  corporateCanvasEventsData: typeof corporateCanvasEventsData;
}

interface PublicContentBundle {
  siteContent: PublicSiteContent;
  docs: PublicDocsItem[];
  publicSettings: PublicSettings;
  seoConfig?: PublicSeoConfig;
  images?: Record<string, SiteImageValue>;
  siteBuilder?: Record<string, unknown>;
  live: LiveSiteData;
  isLiveSynced: boolean;
}

const DEFAULT_LIVE_DATA: LiveSiteData = {
  ui: uiContent,
  heroContent,
  siteConfig,
  primaryNavigation,
  footerColumns,
  faqContent,
  corporateTrainingData,
  corporateTrainingExtendedData,
  corporateCanvasData,
  corporateCanvasEventsData,
};

type JsonVal = string | number | boolean | null | JsonVal[] | { [key: string]: JsonVal };

function buildLiveSiteData(
  siteBuilder: Record<string, unknown> | undefined,
  siteContent: PublicSiteContent
): LiveSiteData {
  if (!siteBuilder || typeof siteBuilder !== "object") {
    return DEFAULT_LIVE_DATA;
  }
  const sb = siteBuilder as Record<string, JsonVal | undefined>;

  const mergedHero = mergeSiteOverride(heroContent, sb.heroContent);
  const mergedSiteConfig = mergeSiteOverride(siteConfig, sb.siteConfig);
  const mergedUi = mergeSiteOverride(uiContent, sb.ui);

  // Also preserve /content edits if they differ from siteBuilder defaults
  if (!sb.heroContent && siteContent?.hero) {
    mergedHero.headlineLines = siteContent.hero.headlineLines;
    mergedHero.supportingCopy = siteContent.hero.supportingCopy;
    mergedHero.primaryCta = { ...mergedHero.primaryCta, label: siteContent.hero.primaryCtaLabel };
    mergedHero.secondaryCta = { ...mergedHero.secondaryCta, label: siteContent.hero.secondaryCtaLabel };
  }

  return {
    ui: mergedUi,
    heroContent: mergedHero,
    siteConfig: mergedSiteConfig,
    primaryNavigation: mergeSiteOverride(primaryNavigation, sb.primaryNavigation),
    footerColumns: mergeSiteOverride(footerColumns, sb.footerColumns),
    faqContent: mergeSiteOverride(faqContent, sb.faqContent),
    corporateTrainingData: mergeSiteOverride(corporateTrainingData, sb.corporateTrainingData),
    corporateTrainingExtendedData: mergeSiteOverride(
      corporateTrainingExtendedData,
      sb.corporateTrainingExtendedData
    ),
    corporateCanvasData: mergeSiteOverride(corporateCanvasData, sb.corporateCanvasData),
    corporateCanvasEventsData: mergeSiteOverride(
      corporateCanvasEventsData,
      sb.corporateCanvasEventsData
    ),
  };
}

const DEFAULT_BUNDLE: PublicContentBundle = {
  siteContent: {
    hero: {
      headlineLines: heroContent.headlineLines,
      supportingCopy: heroContent.supportingCopy,
      primaryCtaLabel: heroContent.primaryCta.label,
      secondaryCtaLabel: heroContent.secondaryCta.label,
    },
    about: {
      eyebrow: uiContent.aboutSection.eyebrow,
      title: uiContent.aboutSection.heading,
      statementParagraphs: siteConfig.brandStatementParagraphs,
      updatesEnabled: true,
      updatesHeading: uiContent.aboutSection.updatesHeading,
      updatesCategoryFilter: "All",
      updatesMaxItems: 8,
      updatesSpeedSeconds: 22,
    },
    contact: {
      email: siteConfig.contact.emailPlaceholder,
      phone: siteConfig.contact.phonePlaceholder,
      address: siteConfig.contact.locationPlaceholder,
    },
  },
  docs: [],
  publicSettings: {
    contactEmail: siteConfig.contact.emailPlaceholder,
    enableHoneypot: true,
    rateLimitSeconds: 10,
    maintenanceBanner: false,
    maintenanceMessage: "",
  },
  live: DEFAULT_LIVE_DATA,
  isLiveSynced: false,
};

const PublicContentContext = createContext<PublicContentBundle>(DEFAULT_BUNDLE);

const PRODUCTION_API_ORIGIN = "https://eq14-backend.onrender.com";

export function resolvePublicApiOrigin(): string | null {
  const explicit = process.env.NEXT_PUBLIC_PUBLIC_API_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const webhook = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim();
  if (webhook) {
    try {
      return new URL(webhook).origin;
    } catch {
      // Fall through to production default check
    }
  }

  if (
    typeof window !== "undefined" &&
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1"
  ) {
    return PRODUCTION_API_ORIGIN;
  }

  return null;
}

export function resolvePublicMediaUrl(url: string): string {
  const value = String(url || "").trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value) || value.startsWith("data:")) return value;
  if (value.startsWith("/api/")) {
    const origin = resolvePublicApiOrigin();
    return origin ? `${origin}${value}` : value;
  }
  return value;
}

export function PublicContentProvider({ children }: { children: React.ReactNode }) {
  const [bundle, setBundle] = useState<PublicContentBundle>(DEFAULT_BUNDLE);

  useEffect(() => {
    const origin = resolvePublicApiOrigin();
    if (!origin) return;

    const isPreviewIframe =
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("sbEdit") === "1";

    let activeController: AbortController | null = null;
    let retryTimer = 0;

    const loadLatest = (allowRetry = false) => {
      activeController?.abort();
      const controller = new AbortController();
      activeController = controller;

      fetch(`${origin}/api/public/content?ts=${Date.now()}`, {
        cache: "no-store",
        signal: controller.signal,
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!data || !data.ok) return;
          const nextRate = data.publicSettings?.rateLimitSeconds;
          if (typeof nextRate === "number" && nextRate >= 3) {
            setRuntimeSubmitInterval(nextRate * 1000);
          }
          const resolvedSiteContent: PublicSiteContent = data.siteContent ?? DEFAULT_BUNDLE.siteContent;
          const resolvedSiteBuilder =
            data.siteBuilder && typeof data.siteBuilder === "object"
              ? (data.siteBuilder as Record<string, unknown>)
              : undefined;
          setBundle({
            siteContent: resolvedSiteContent,
            docs: Array.isArray(data.docs) ? data.docs : [],
            publicSettings: data.publicSettings ?? DEFAULT_BUNDLE.publicSettings,
            seoConfig: data.seoConfig,
            images:
              data.siteBuilder?.images && typeof data.siteBuilder.images === "object"
                ? (data.siteBuilder.images as Record<string, SiteImageValue>)
                : undefined,
            siteBuilder: resolvedSiteBuilder,
            live: isPreviewIframe
              ? DEFAULT_LIVE_DATA
              : buildLiveSiteData(resolvedSiteBuilder, resolvedSiteContent),
            isLiveSynced: true,
          });
        })
        .catch(() => {
          if (allowRetry && !controller.signal.aborted) {
            window.clearTimeout(retryTimer);
            retryTimer = window.setTimeout(() => loadLatest(false), 3000);
          }
        });
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible") loadLatest(false);
    };
    const onFocus = () => loadLatest(false);

    loadLatest(true);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    const keepAliveTimer = window.setInterval(() => loadLatest(false), 10 * 60 * 1000);

    return () => {
      window.clearTimeout(retryTimer);
      window.clearInterval(keepAliveTimer);
      activeController?.abort();
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <PublicContentContext.Provider value={bundle}>
      {children}
    </PublicContentContext.Provider>
  );
}

export function usePublicContent(): PublicContentBundle {
  return useContext(PublicContentContext);
}

export function useLiveSiteData(): LiveSiteData {
  return useContext(PublicContentContext).live;
}

/**
 * Build-time image slots overlaid with the images published from the admin,
 * so Drive uploads swap in without a redeploy. Disabled inside the admin
 * preview iframe, where the preview bridge owns the DOM.
 */
export function useSiteImages(): SiteImageSlots {
  const { images } = usePublicContent();
  const [previewImages, setPreviewImages] = useState<Record<string, SiteImageValue> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (new URLSearchParams(window.location.search).get("sbEdit") !== "1") return;
    const onPreviewImages = (event: Event) => {
      const detail = (event as CustomEvent<Record<string, SiteImageValue>>).detail;
      if (detail && typeof detail === "object" && !Array.isArray(detail)) {
        setPreviewImages(detail);
      }
    };
    window.addEventListener("eq14:sb-images", onPreviewImages);
    return () => window.removeEventListener("eq14:sb-images", onPreviewImages);
  }, []);

  return useMemo(() => {
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("sbEdit") === "1"
    ) {
      return previewImages ? { ...siteImages, ...previewImages } : siteImages;
    }
    if (!images) return siteImages;
    return { ...siteImages, ...images };
  }, [images, previewImages]);
}
