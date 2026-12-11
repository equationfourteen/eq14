"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredInsights } from "@/data/home";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../animations/ScrollReveal";

export function FeaturedInsightsSection() {
  return (
    <section
      id="insights"
      className="scroll-mt-20 bg-[#F4F6F9] py-12 text-[#202A39] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <SectionHeader
            eyebrow="Insights"
            title="Strategic thinking and knowledge frameworks"
            subtitle="Editorial briefs covering corporate strategy, leadership development, and pragmatic AI adoption."
          />
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 self-start text-xs font-medium text-[#101B33] transition-colors hover:text-[#243B60] sm:text-sm md:self-auto"
          >
            <span>Explore insights</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-8 md:grid-cols-3">
          {featuredInsights.map((insight, idx) => (
            <ScrollReveal
              key={insight.slug}
              delay={idx * 0.05}
              className="last:col-span-2 md:last:col-span-1"
            >
              <article
                className="flex h-full flex-col justify-between border-t-2 pt-3.5 sm:pt-6"
                style={{ borderTopColor: insight.accent }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#66748A] sm:gap-2 sm:text-xs">
                    <span>{insight.category}</span>
                    <span>{insight.statusLabel}</span>
                  </div>

                  <h3 className="mt-2 font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-[#101B33] sm:mt-3 sm:text-lg">
                    {insight.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-[#435066] sm:mt-3 sm:line-clamp-none sm:text-sm">
                    {insight.excerpt}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between text-[11px] text-[#66748A] sm:mt-6 sm:text-xs">
                  <span>{insight.readingTime}</span>
                  <Link
                    href="/insights"
                    className="inline-flex items-center gap-1 font-medium text-[#101B33] hover:text-[#243B60]"
                  >
                    <span>Read brief</span>
                    <ArrowRight strokeWidth={1.5} className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
