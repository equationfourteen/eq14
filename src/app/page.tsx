import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/components/hero/HeroSection";
import { DivisionsStripSection } from "@/components/sections/DivisionsStripSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { siteConfig } from "@/data/siteConfig";
import {
  buildDynamicPageMetadata,
  buildDynamicPageSchemaGraph,
  DEFAULT_OG_IMAGE,
  fetchLiveFaqCollection,
  fetchLivePublicDocs,
  serializeJsonLd,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

const PAGE_TITLE = "EQ14 | Empower. Evolve. Execute.";
const PAGE_DESCRIPTION = siteConfig.brandStatement.endsWith(".")
  ? siteConfig.brandStatement
  : `${siteConfig.brandStatement}.`;

export function generateMetadata(): Promise<Metadata> {
  return buildDynamicPageMetadata({
    title: "EQ14",
    absoluteTitle: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: "/",
    image: DEFAULT_OG_IMAGE,
  });
}

export default async function HomePage() {
  const [homeSchemaGraph, publishedDocs, initialHomeFaqs] = await Promise.all([
    buildDynamicPageSchemaGraph({
      path: "/",
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
    }),
    fetchLivePublicDocs(true),
    fetchLiveFaqCollection("home"),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(homeSchemaGraph),
        }}
      />
      <HeroSection />
      <AboutSection initialDocs={publishedDocs} />
      <DivisionsStripSection />
      <FaqSection page="home" initialCollection={initialHomeFaqs} />
      <FinalCTASection />
    </>
  );
}
