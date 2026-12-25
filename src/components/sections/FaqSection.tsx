"use client";

import { ParallaxLayer } from "@/components/animations/ParallaxLayer";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

import React from "react";
import { ChevronDown } from "lucide-react";
import { usePublicContent } from "@/components/providers/PublicContentProvider";
import { type FaqPageKey } from "@/data/faq";
import { buildFaqPageSchema, serializeJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "./SectionBackdrop";

const TONE_CLASSES: Record<
  FaqPageKey,
  {
    section: string;
    eyebrow: string;
    heading: string;
    subheading: string;
    card: string;
    summary: string;
    badge: string;
    icon: string;
    answer: string;
  }
> = {
  home: {
    section: "border-t border-[#101B33]/8 bg-[#F4F6F9] text-[#202A39]",
    eyebrow: "text-[#243B60]",
    heading: "text-[#101B33]",
    subheading: "text-[#435066]",
    card: "border-[#101B33]/10 bg-white open:border-[#243B60]/30",
    summary: "text-[#101B33]",
    badge: "bg-[#FFCA20]/20 text-[#101B33]",
    icon: "text-[#243B60]",
    answer: "text-[#435066]",
  },
  training: {
    section: "border-t border-[#244F91]/10 bg-[#F7F8FC] text-[#202A39]",
    eyebrow: "text-[#244F91]",
    heading: "text-[#202A39]",
    subheading: "text-[#435066]",
    card: "border-[#244F91]/12 bg-white open:border-[#244F91]/35",
    summary: "text-[#202A39]",
    badge: "bg-[#244F91]/10 text-[#244F91]",
    icon: "text-[#244F91]",
    answer: "text-[#435066]",
  },
  canvas: {
    section: "border-t border-[#142D3D]/10 bg-[#F5F8F6] text-[#202A39]",
    eyebrow: "text-[#087F82]",
    heading: "text-[#142D3D]",
    subheading: "text-[#435066]",
    card: "border-[#142D3D]/12 bg-white open:border-[#087F82]/35",
    summary: "text-[#142D3D]",
    badge: "bg-[#087F82]/10 text-[#087F82]",
    icon: "text-[#087F82]",
    answer: "text-[#435066]",
  },
};

interface FaqSectionProps {
  page: FaqPageKey;
  id?: string;
}

export function FaqSection({ page, id = "faq" }: FaqSectionProps) {
  const { seoConfig, siteBuilder, live, isLiveSynced } = usePublicContent();
  const hasBuilderFaqs = Boolean(
    siteBuilder &&
      typeof siteBuilder === "object" &&
      (siteBuilder as Record<string, unknown>).faqContent
  );
  const seoFaqs = isLiveSynced ? seoConfig?.aeo?.faqs?.[page] : undefined;
  const collection =
    hasBuilderFaqs && live.faqContent[page]?.items?.length > 0
      ? live.faqContent[page]
      : seoFaqs && Array.isArray(seoFaqs.items) && seoFaqs.items.length > 0
        ? seoFaqs
        : live.faqContent[page];
  const styles = TONE_CLASSES[page];
  const faqSchema = buildFaqPageSchema(collection.path, collection.items);

  const backdropTheme =
    page === "training" ? "faq-training" : page === "canvas" ? "faq-canvas" : "faq-home";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("relative scroll-mt-20 overflow-hidden py-10 sm:py-12 lg:py-14", styles.section)}
    >
      <SectionBackdrop theme={backdropTheme} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(faqSchema),
        }}
      />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-8">
        <ParallaxLayer speed={-18}>
          <div className="max-w-2xl">
          <p
            className={cn(
              "flex items-center gap-2 text-xs font-medium sm:text-[13px]",
              styles.eyebrow
            )}
          >
            <span aria-hidden="true" className="eq14-accent-mark" />
            <span>{collection.eyebrow}</span>
          </p>
          <h2
            id={`${id}-heading`}
            className={cn("eq14-section-title mt-1.5 sm:mt-2", styles.heading)}
          >
            {collection.heading}
          </h2>
          <p className={cn("mt-2.5 text-xs leading-relaxed sm:text-sm", styles.subheading)}>
            {collection.subheading}
          </p>
        </div>
        </ParallaxLayer>

        <ParallaxLayer speed={14} className="mt-6 sm:mt-8">
          <div className="space-y-3">
            {collection.items.map((item, index) => (
              <ScrollReveal key={item.question} delay={index * 0.04}>
                <details
                  className={cn(
                    "group rounded-xl border transition-all duration-300 hover:-translate-y-0.5 sm:rounded-2xl",
                    styles.card
                  )}
                >
              <summary
                className={cn(
                  "flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-left font-[family-name:var(--font-sora)] text-sm font-medium sm:px-6 sm:py-4 sm:text-base [&::-webkit-details-marker]:hidden",
                  styles.summary
                )}
              >
                <span className="flex items-start gap-3">
                  <span
                    className={cn(
                      "eq14-metric-num mt-0.5 inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded px-1.5 text-[11px] font-semibold",
                      styles.badge
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.question}</span>
                </span>
                <ChevronDown
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180",
                    styles.icon
                  )}
                />
              </summary>
              <div
                className={cn(
                  "border-t border-[#101B33]/8 px-4 pt-3 pb-4 pl-12 text-xs leading-relaxed sm:px-6 sm:pt-3.5 sm:pb-5 sm:pl-14 sm:text-sm",
                  styles.answer
                )}
              >
                {item.answer}
              </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </ParallaxLayer>
      </div>
    </section>
  );
}
