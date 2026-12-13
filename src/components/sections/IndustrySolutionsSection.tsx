"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { industrySolutions } from "@/data/home";
import { EQ14_EASE } from "@/lib/animations";
import { SectionHeader } from "../ui/SectionHeader";
import { cn } from "@/lib/utils";

export function IndustrySolutionsSection() {
  const [activeId, setActiveId] = useState(industrySolutions[0].id);
  const current =
    industrySolutions.find((s) => s.id === activeId) ?? industrySolutions[0];

  return (
    <section
      id="industry-solutions"
      className="scroll-mt-20 bg-white py-14 text-[#202A39] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Industry solutions"
          title="Built for executive boards, HR teams, industrial leaders, and founders"
          subtitle="Structured advisory and training responses calibrated to each audience's operational reality."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sector Selector List */}
          <div className="divide-y divide-[#101B33]/10 border-y border-[#101B33]/10 lg:col-span-5">
            {industrySolutions.map((sol) => {
              const selected = sol.id === current.id;
              return (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => setActiveId(sol.id)}
                  className={cn(
                    "relative flex min-h-[48px] w-full items-center justify-between gap-4 py-4 pr-3 pl-4 text-left transition-colors duration-150",
                    selected
                      ? "bg-[#F4F6F9] text-[#101B33]"
                      : "bg-white text-[#435066] hover:bg-[#F4F6F9]/60"
                  )}
                >
                  {selected && (
                    <span className="absolute top-2 bottom-2 left-0 w-[2px] bg-[#101B33]" />
                  )}
                  <div>
                    <div className="font-[family-name:var(--font-sora)] text-sm font-medium text-[#101B33]">
                      {sol.sector}
                    </div>
                    <div className="mt-0.5 text-xs text-[#66748A]">
                      {sol.audiences}
                    </div>
                  </div>
                  <ArrowRight
                    strokeWidth={1.5}
                    className={cn(
                      "h-4 w-4 shrink-0 transition-opacity",
                      selected ? "text-[#101B33] opacity-100" : "opacity-30"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Structured Editorial Brief */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EQ14_EASE.executive }}
                className="flex h-full flex-col justify-between rounded-xl border border-[#101B33]/10 bg-[#F4F6F9] p-4 sm:rounded-2xl sm:p-8"
              >
                <div>
                  <div className="text-[11px] font-medium text-[#66748A] sm:text-xs">
                    {current.audiences}
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-sora)] text-lg font-medium text-[#101B33] sm:mt-2 sm:text-2xl">
                    {current.sector}
                  </h3>

                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4">
                    <div className="rounded-xl border border-[#101B33]/8 bg-white p-3 sm:p-5">
                      <div className="text-[11px] font-medium text-[#66748A] sm:text-xs">
                        Business challenge
                      </div>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-[#435066] sm:mt-2 sm:text-sm">
                        {current.challenge}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#101B33]/8 bg-white p-3 sm:p-5">
                      <div className="text-[11px] font-medium text-[#168A91] sm:text-xs">
                        EQ14 response
                      </div>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-[#435066] sm:mt-2 sm:text-sm">
                        {current.eq14Response}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#101B33]/10 pt-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#66748A]">
                    <span>Relevant divisions:</span>
                    {current.recommendedPillars.map((pillar) => (
                      <span
                        key={pillar}
                        className="rounded-md border border-[#101B33]/12 bg-white px-2.5 py-1 font-medium text-[#101B33]"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#101B33] transition-colors hover:text-[#243B60]"
                  >
                    <span>Discuss sector needs</span>
                    <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
