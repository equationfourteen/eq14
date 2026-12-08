"use client";

import React from "react";
import { motion } from "motion/react";
import { approachStages } from "@/data/home";
import { EQ14_EASE, EQ14_VIEWPORT } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "../ui/SectionHeader";

export function ApproachTimelineSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="approach"
      className="scroll-mt-20 bg-[#F4F6F9] py-14 text-[#202A39] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Methodology"
          title="Six stages from discovery to optimization"
          subtitle="Every EQ14 engagement follows a disciplined progression connecting upfront clarity with sustained operational follow-through."
        />

        {/* Desktop 6-Column Architectural Ledger */}
        <div className="relative mt-14 hidden lg:block">
          <div className="relative h-[2px] w-full bg-[#101B33]/10">
            <motion.div
              initial={reducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={EQ14_VIEWPORT}
              transition={{ duration: 0.75, ease: EQ14_EASE.executive }}
              className="h-full w-full origin-left bg-[#101B33]"
            />
          </div>

          <div className="grid grid-cols-6 divide-x divide-[#101B33]/10 border-b border-[#101B33]/10">
            {approachStages.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={EQ14_VIEWPORT}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: EQ14_EASE.executive,
                }}
                className="flex flex-col justify-between px-4 py-7 first:pl-0 last:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="eq14-metric-num text-xs font-medium text-[#66748A]">
                      {stage.step}
                    </span>
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: stage.accent }}
                    />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-sora)] text-lg font-medium text-[#101B33]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#435066]">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-6 text-xs font-medium text-[#243B60]">
                  {stage.focus}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tablet & Mobile Vertical Ledger */}
        <div className="mt-10 divide-y divide-[#101B33]/10 border-y border-[#101B33]/10 lg:hidden">
          {approachStages.map((stage) => (
            <div key={stage.step} className="py-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="eq14-metric-num text-xs font-medium text-[#66748A]">
                    {stage.step}
                  </span>
                  <h3 className="font-[family-name:var(--font-sora)] text-base font-medium text-[#101B33]">
                    {stage.title}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#243B60] sm:font-normal sm:text-[#66748A]">
                  {stage.focus}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#435066]">
                {stage.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
