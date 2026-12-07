"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredInsights } from "@/data/home";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../animations/ScrollReveal";

export function FeaturedInsightsSection() {
  return (
    <section className="bg-[#F4F6F9] py-20 text-[#202A39] lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Insights"
            title="Strategic thinking and knowledge frameworks"
            subtitle="Editorial briefs covering corporate strategy, leadership development, and pragmatic AI adoption."
          />
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#101B33] transition-colors hover:text-[#243B60] md:self-auto"
          >
            <span>Explore insights</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {featuredInsights.map((insight, idx) => (
            <ScrollReveal key={insight.slug} delay={idx * 0.05}>
              <article
                className="flex h-full flex-col justify-between border-t-2 pt-6"
                style={{ borderTopColor: insight.accent }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#66748A]">
                    <span>{insight.category}</span>
                    <span>{insight.statusLabel}</span>
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-sora)] text-lg font-medium leading-snug text-[#101B33]">
                    {insight.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#435066]">
                    {insight.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs text-[#66748A]">
                  <span>{insight.readingTime}</span>
                  <Link
                    href="/insights"
                    className="inline-flex items-center gap-1 font-medium text-[#101B33] hover:text-[#243B60]"
                  >
                    <span>Read brief</span>
                    <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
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
