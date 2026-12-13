"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Search, X } from "lucide-react";
import { featuredInsights, InsightPreview } from "@/data/home";
import { cn } from "@/lib/utils";

const ALL_INSIGHTS: Array<InsightPreview & { body: string[] }> = [
  {
    ...featuredInsights[0],
    body: [
      "Corporate training often fails not from poor classroom facilitation, but because learning sits disconnected from departmental SOPs, team cadences, and manager reinforcement.",
      "EQ14 addresses this by pairing training cohorts directly with operational priorities—ensuring leadership behaviors and communication skills translate into observable weekly execution habits.",
    ],
  },
  {
    ...featuredInsights[1],
    body: [
      "Strategic confusion happens when teams use incompatible planning templates across product, marketing, leadership, and delivery.",
      "EQ14's Corporate Canvas architecture unifies twelve modular strategy tools—from Business Model and Value Proposition to AI Transformation and Project Execution—so departments share one visual operating language.",
    ],
  },
  {
    ...featuredInsights[2],
    body: [
      "Adopting AI starts with operational bottleneck discovery rather than chasing generic tool hype.",
      "Through EQ14 FutureLab and the AI Transformation Canvas, organizations map high-friction workflows, assess data readiness, establish human-in-the-loop governance, and train staff for safe daily adoption.",
    ],
  },
  {
    slug: "leadership-decision-cadence",
    category: "Leadership & HR",
    title: "Building Decision Clarity Across Growing Management Layers",
    excerpt:
      "How mid-tier managers transition from task supervision to cross-functional alignment and accountable delegation.",
    readingTime: "Editorial Brief",
    statusLabel: "EQ14 Perspective",
    accent: "#244F91",
    body: [
      "As companies grow past early founder-led coordination, bottlenecks cluster around unclear decision rights among department heads and team leads.",
      "Structured management development paired with Leadership Canvases creates transparent ownership and faster cross-team execution.",
    ],
  },
];

export function InsightsHub() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState<(typeof ALL_INSIGHTS)[number] | null>(
    null
  );

  const categories = [
    "All",
    ...Array.from(new Set(ALL_INSIGHTS.map((i) => i.category))),
  ];

  const filtered = ALL_INSIGHTS.filter((item) => {
    const matchesCat = category === "All" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-[#F4F6F9] pt-24 pb-16 text-[#202A39] sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-b border-[#101B33]/10 pb-8">
          <p className="flex items-center gap-2 text-[13px] font-medium text-[#243B60]">
            <span
              aria-hidden="true"
              className="eq14-accent-mark"
            />
            <span>Insights &amp; research</span>
          </p>
          <h1 className="eq14-section-title mt-2 text-[#101B33]">
            Strategic knowledge hub
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#435066]">
            Editorial frameworks and research briefs covering corporate strategy, leadership capability, AI readiness, and execution discipline.
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs sm:flex-1">
              <Search
                strokeWidth={1.5}
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#66748A]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search insights"
                aria-label="Search insights"
                className="min-h-[44px] w-full rounded-lg border border-[#101B33]/15 bg-white pr-3 pl-9 text-sm text-[#101B33] placeholder:text-[#7F8FA8] focus:border-[#38BBD0] focus:outline-none sm:min-h-0 sm:h-9"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "min-h-[44px] rounded-lg border px-3 text-xs font-medium transition-colors sm:min-h-0 sm:h-9",
                    category === cat
                      ? "border-[#101B33] bg-[#101B33] text-white"
                      : "border-[#101B33]/12 bg-white text-[#435066] hover:border-[#101B33]/35"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-6 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.slug}
              onClick={() => setActiveArticle(item)}
              className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#101B33]/10 bg-white p-3.5 transition-colors hover:border-[#101B33]/30 sm:p-6"
              style={{ borderTopWidth: "2px", borderTopColor: item.accent }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#66748A] sm:text-xs">
                  <span className="font-medium" style={{ color: item.accent }}>
                    {item.category}
                  </span>
                  <span>{item.statusLabel}</span>
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-[#101B33] sm:mt-3 sm:text-xl">
                  {item.title}
                </h2>
                <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-[#435066] sm:mt-2.5 sm:line-clamp-none sm:text-sm">
                  {item.excerpt}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#101B33]/8 pt-2.5 text-[10px] font-medium text-[#101B33] sm:mt-6 sm:pt-4 sm:text-xs">
                <span className="inline-flex items-center gap-1 text-[#66748A] sm:gap-1.5">
                  <BookOpen strokeWidth={1.5} className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  {item.readingTime}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span>Read brief</span>
                  <ArrowRight strokeWidth={1.5} className="h-3 w-3 transition-transform group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B33]/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#101B33]/15 bg-white p-5 shadow-xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#101B33]/10 pb-4">
              <div>
                <div className="text-xs font-medium text-[#243B60]">
                  {activeArticle.category} · {activeArticle.readingTime}
                </div>
                <h3 className="mt-1.5 font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33] sm:text-2xl">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#101B33]/15 text-[#101B33] hover:bg-[#F4F6F9] sm:min-h-0 sm:min-w-0 sm:p-2"
              >
                <X strokeWidth={1.5} className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#435066]">
              <p className="font-medium text-[#101B33]">{activeArticle.excerpt}</p>
              {activeArticle.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-7 flex justify-end border-t border-[#101B33]/10 pt-4">
              <Link
                href="/contact"
                className="eq14-btn-hover inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-transparent bg-[#101B33] hover:border-[#FFCA20] px-4 text-xs font-medium text-white hover:bg-[#243B60] sm:min-h-0 sm:h-10 sm:w-auto"
              >
                <span>Discuss this topic with EQ14</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
