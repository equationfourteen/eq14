"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { heroContent } from "@/data/home";
import { siteConfig } from "@/data/siteConfig";
import { setRuntimeSubmitInterval } from "@/components/forms/form-utils";

export type PublicDocsCategory = "Article" | "Blog" | "News" | "Achievement";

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
  publishedDate: string;
  featured: boolean;
  status: "Published" | "Draft" | "Archived";
  createdAt?: string;
  updatedAt?: string;
}

export interface PublicCatalogItem {
  id: string;
  division: "Corporate Training" | "Corporate Canvas";
  code: string;
  title: string;
  trackOrCategory: string;
  formatOrScope: string;
  summary: string;
  featured: boolean;
  status: "Active" | "Draft" | "Paused";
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
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

export interface PublicDailyActivityPoint {
  dateKey: string;
  label: string;
  training: number;
  events: number;
  faculty: number;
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
    };
    faqs?: {
      home?: PublicFaqCollection;
      training?: PublicFaqCollection;
      canvas?: PublicFaqCollection;
    };
  };
}

interface PublicContentBundle {
  siteContent: PublicSiteContent;
  catalog: PublicCatalogItem[];
  docs: PublicDocsItem[];
  weeklyVelocity: PublicDailyActivityPoint[];
  publicSettings: PublicSettings;
  seoConfig?: PublicSeoConfig;
  isLiveSynced: boolean;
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
      eyebrow: "Who We Are",
      title: "Building Capabilities Creating Possibilities",
      statementParagraphs: siteConfig.brandStatementParagraphs,
      visionTitle: "Where learning, strategy, and execution operate as one",
      visionBody:
        "To stand as a trusted partner for organizations seeking measurable workforce growth, structured strategic clarity, and disciplined execution of bold business ideas.",
      missionTitle: "Empower Evolve Execute",
      missionBody:
        "To equip leaders, professionals, and organizations with practical capability programs and structured strategy canvases that turn concepts into sustained operational impact.",
    },
    contact: {
      email: siteConfig.contact.emailPlaceholder,
      phone: siteConfig.contact.phonePlaceholder,
      address: siteConfig.contact.locationPlaceholder,
    },
  },
  catalog: [],
  docs: [],
  weeklyVelocity: [],
  publicSettings: {
    contactEmail: siteConfig.contact.emailPlaceholder,
    enableHoneypot: true,
    rateLimitSeconds: 10,
    maintenanceBanner: false,
    maintenanceMessage: "",
  },
  isLiveSynced: false,
};

const PublicContentContext = createContext<PublicContentBundle>(DEFAULT_BUNDLE);

export function resolvePublicApiOrigin(): string | null {
  const explicit = process.env.NEXT_PUBLIC_PUBLIC_API_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const webhook = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim();
  if (!webhook) return null;
  try {
    const parsed = new URL(webhook);
    return parsed.origin;
  } catch {
    return null;
  }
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

    let activeController: AbortController | null = null;

    const loadLatest = () => {
      activeController?.abort();
      const controller = new AbortController();
      activeController = controller;

      fetch(`${origin}/api/public/content`, {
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
          setBundle({
            siteContent: data.siteContent ?? DEFAULT_BUNDLE.siteContent,
            catalog: Array.isArray(data.catalog) ? data.catalog : [],
            docs: Array.isArray(data.docs) ? data.docs : [],
            weeklyVelocity: Array.isArray(data.weeklyVelocity) ? data.weeklyVelocity : [],
            publicSettings: data.publicSettings ?? DEFAULT_BUNDLE.publicSettings,
            seoConfig: data.seoConfig,
            isLiveSynced: true,
          });
        })
        .catch(() => {
          // Keep defaults cleanly if admin API is offline
        });
    };

    loadLatest();
    window.addEventListener("focus", loadLatest);

    return () => {
      activeController?.abort();
      window.removeEventListener("focus", loadLatest);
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
