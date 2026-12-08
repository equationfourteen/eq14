"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { corporateCanvasEventsData } from "@/data/divisions";
import { cn } from "@/lib/utils";

export function CanvasEventsSections() {
  const [activePortfolioId, setActivePortfolioId] = useState<string>(
    corporateCanvasEventsData.portfolio[0].id
  );

  const activeCategory =
    corporateCanvasEventsData.portfolio.find(
      (p) => p.id === activePortfolioId
    ) ?? corporateCanvasEventsData.portfolio[0];

  return (
    <>
      {/* New Section 1: Corporate Canvas Event & Experience Portfolio */}
      <section className="bg-white py-12 text-[#202A39] sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#087F82] sm:text-[13px]">
              Corporate Canvas · Experiences &amp; Gatherings
            </p>
            <h2 className="eq14-section-title mt-1.5 text-[#142D3D] sm:mt-2">
              {corporateCanvasEventsData.heading}
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#435066] sm:mt-4 sm:text-base">
              {corporateCanvasEventsData.intro}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#435066] sm:mt-3 sm:text-[15px]">
              {corporateCanvasEventsData.subIntro}
            </p>
          </div>

          <div className="mt-8 sm:mt-12">
            <div className="mb-4 text-xs font-medium text-[#087F82]">
              Our event &amp; experience portfolio
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* 5 Portfolio Categories Selector */}
              <div className="divide-y divide-[#142D3D]/10 overflow-hidden rounded-2xl border border-[#142D3D]/12 bg-[#F5F8F6] lg:col-span-5">
                {corporateCanvasEventsData.portfolio.map((cat) => {
                  const active = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActivePortfolioId(cat.id)}
                      className={cn(
                        "flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors duration-150 sm:px-5 sm:py-4",
                        active
                          ? "bg-[#142D3D] text-white"
                          : "bg-white text-[#142D3D] hover:bg-[#F5F8F6]"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "eq14-metric-num text-xs font-medium",
                            active ? "text-[#A7E4D1]" : "text-[#087F82]"
                          )}
                        >
                          {cat.number}
                        </span>
                        <span className="font-[family-name:var(--font-sora)] text-sm font-medium">
                          {cat.title}
                        </span>
                      </div>
                      <ArrowRight
                        strokeWidth={1.5}
                        className={cn(
                          "h-4 w-4 shrink-0",
                          active ? "text-[#A7E4D1]" : "text-[#66748A]/50"
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Category Details */}
              <div className="flex flex-col justify-between rounded-xl border border-[#087F82]/20 bg-[#F5F8F6] p-4 sm:rounded-2xl sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between text-[11px] sm:text-xs">
                    <span className="font-medium text-[#087F82]">
                      Category {activeCategory.number}
                    </span>
                    <span className="eq14-metric-num text-[#66748A]">
                      {activeCategory.items.length} formats
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-[family-name:var(--font-sora)] text-lg font-medium text-[#142D3D] sm:mt-2 sm:text-2xl">
                    {activeCategory.title}
                  </h3>

                  {activeCategory.note && (
                    <p className="mt-2.5 rounded-xl border border-[#087F82]/15 bg-white p-3 text-xs leading-relaxed text-[#435066] sm:mt-3 sm:p-4 sm:text-sm">
                      {activeCategory.note}
                    </p>
                  )}

                  <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
                    {activeCategory.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-1.5 rounded-lg border border-[#142D3D]/10 bg-white px-2.5 py-2 text-[11px] leading-snug text-[#142D3D] sm:gap-2.5 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
                      >
                        <Check
                          strokeWidth={1.5}
                          className="mt-0.5 h-3 w-3 shrink-0 text-[#12A88A] sm:h-4 sm:w-4"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#142D3D]/10 pt-5">
                  <span className="text-xs text-[#66748A]">
                    India &amp; international execution
                  </span>
                  <Link
                    href={`/contact?division=events&scope=${encodeURIComponent(activeCategory.title)}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#087F82] px-4 text-xs font-medium text-white transition-colors hover:bg-[#12A88A] sm:min-h-0 sm:h-10 sm:w-auto"
                  >
                    <span>Plan this experience</span>
                    <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Section 2: End-to-End Event Management & Our Approach */}
      <section className="texture-canvas-dark-grid bg-[#142D3D] py-12 text-white sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12">
            {/* End-to-End Lifecycle */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#A7E4D1] sm:text-[13px]">
                {corporateCanvasEventsData.endToEnd.heading}
              </p>
              <h2 className="eq14-section-title mt-1.5 text-white sm:mt-2">
                {corporateCanvasEventsData.endToEnd.tagline}
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-[#A7E4D1]/85 sm:mt-3 sm:text-sm">
                {corporateCanvasEventsData.endToEnd.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-7 sm:gap-3">
                {corporateCanvasEventsData.endToEnd.items.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 rounded-lg border border-white/12 bg-[#102431] px-2.5 py-2.5 last:col-span-2 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3.5 sm:last:col-span-1"
                  >
                    <span className="eq14-metric-num text-[11px] font-semibold text-[#C5A66A] sm:text-xs">
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] leading-snug text-white/95 sm:text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Our Approach */}
            <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#102431] p-4 sm:rounded-2xl sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#C5A66A] sm:text-[13px]">
                  {corporateCanvasEventsData.approach.heading}
                </p>
                <div className="mt-3 space-y-3 text-xs leading-relaxed text-[#D7DEE8] sm:mt-4 sm:space-y-4 sm:text-sm">
                  {corporateCanvasEventsData.approach.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-white/12 pt-6">
                <p className="font-[family-name:var(--font-sora)] text-lg font-medium text-white">
                  {corporateCanvasEventsData.approach.closingHeadline}
                </p>
                <p className="mt-1.5 text-sm text-[#A7E4D1]">
                  {corporateCanvasEventsData.approach.closingSubline}
                </p>
                <div className="mt-5">
                  <Link
                    href="/contact?division=events"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#12A88A] px-4 text-xs font-medium text-white transition-colors hover:bg-[#087F82] sm:min-h-0 sm:h-10 sm:w-auto"
                  >
                    <span>Discuss an event or retreat</span>
                    <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
