"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { corporateTrainingData } from "@/data/divisions";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { ScrollReveal } from "../animations/ScrollReveal";
import { TrainingSolutionsSections } from "./TrainingSolutionsSections";
import { cn } from "@/lib/utils";

const CATEGORY_FILTERS = [
  { id: "all", label: "All 12 capabilities" },
  { id: "leadership", label: "Leadership & management" },
  { id: "people", label: "People & communication" },
  { id: "commercial", label: "Commercial, technical & AI" },
] as const;

const FILTER_MAP: Record<string, string[]> = {
  leadership: ["leadership", "management", "productivity", "employee-dev"],
  people: ["communication", "soft-skills", "collaboration", "behavioral"],
  commercial: ["technical", "sales", "ai-digital", "industry-readiness"],
};

const SKILL_RINGS = [
  { label: "Leadership", accent: "#244F91", pct: 88 },
  { label: "Communication", accent: "#F29A38", pct: 92 },
  { label: "AI & Digital", accent: "#8C78C9", pct: 84 },
];

export function TrainingExperience() {
  const [catFilter, setCatFilter] = useState<string>("all");
  const reducedMotion = useReducedMotion();

  const filteredCategories =
    catFilter === "all"
      ? corporateTrainingData.categories
      : corporateTrainingData.categories.filter((c) =>
          FILTER_MAP[catFilter]?.includes(c.id)
        );

  return (
    <div className="bg-[#F7F8FC] text-[#202A39]">
      {/* 1. Vibrant Human-Centric Training Hero */}
      <section className="texture-training-dots relative overflow-hidden pt-22 pb-12 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #367DEB 0%, transparent 70%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/4 h-[320px] w-[320px] rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #F29A38 0%, transparent 70%)" }}
        />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-[#244F91]/20 bg-white px-2.5 py-1 text-[11px] font-medium text-[#244F91] sm:mb-4 sm:px-3 sm:py-1.5 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F29A38] sm:h-2 sm:w-2" />
              <span>Division 01 · EQ14 Corporate Training</span>
            </div>

            <SplitTextReveal
              as="h1"
              lines={corporateTrainingData.hero.headlineLines}
              immediate
              className="eq14-hero-title text-[#202A39]"
            />

            <p className="mt-3.5 max-w-lg text-xs leading-relaxed text-[#435066] sm:mt-5 sm:text-lg">
              {corporateTrainingData.hero.supportingCopy}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href="/programs#training-catalogue"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[#244F91] px-3 text-[11px] font-medium text-white transition-colors duration-150 hover:bg-[#367DEB] sm:px-5 sm:text-sm"
              >
                <span className="truncate">Explore Programs</span>
                <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              </Link>
              <Link
                href={corporateTrainingData.hero.secondaryCta.href}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-[#244F91]/25 bg-white px-3 text-[11px] font-medium text-[#244F91] transition-colors hover:border-[#244F91] sm:px-5 sm:text-sm"
              >
                <span className="truncate">{corporateTrainingData.hero.secondaryCta.label}</span>
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#244F91]/12 pt-5 sm:mt-10 sm:gap-4 sm:pt-7">
              {SKILL_RINGS.map((ring, idx) => (
                <div key={ring.label} className="flex items-center gap-2 sm:gap-3">
                  <svg viewBox="0 0 44 44" className="h-8 w-8 shrink-0 -rotate-90 sm:h-11 sm:w-11">
                    <circle
                      cx="22"
                      cy="22"
                      r="17"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="3.5"
                    />
                    <motion.circle
                      cx="22"
                      cy="22"
                      r="17"
                      fill="none"
                      stroke={ring.accent}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={106.8}
                      initial={reducedMotion ? false : { strokeDashoffset: 106.8 }}
                      animate={{ strokeDashoffset: 106.8 * (1 - ring.pct / 100) }}
                      transition={{ duration: 0.7, delay: 0.2 + idx * 0.1, ease: EQ14_EASE.executive }}
                    />
                  </svg>
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-semibold text-[#202A39] sm:text-xs">
                      {ring.label}
                    </div>
                    <div className="text-[10px] text-[#66748A] sm:text-[11px]">Core track</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#244F91]/15 bg-white shadow-[0_20px_48px_-24px_rgba(36,79,145,0.25)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/training-workshop.webp"
                  alt="Corporate team collaborating during an EQ14 leadership workshop"
                  fill
                  preload
                  fetchPriority="high"
                  decoding="sync"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-3 divide-x divide-[#244F91]/10 border-t border-[#244F91]/10 bg-white px-4 py-4 text-center">
                <div>
                  <div className="eq14-metric-num text-lg font-semibold text-[#244F91]">
                    12
                  </div>
                  <div className="text-xs text-[#66748A]">Training domains</div>
                </div>
                <div>
                  <div className="eq14-metric-num text-lg font-semibold text-[#F29A38]">
                    06
                  </div>
                  <div className="text-xs text-[#66748A]">Signature cohorts</div>
                </div>
                <div>
                  <div className="eq14-metric-num text-lg font-semibold text-[#8C78C9]">
                    05
                  </div>
                  <div className="text-xs text-[#66748A]">Delivery stages</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 12 Training Service Categories — 2-col grid on mobile */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium text-[#244F91] sm:text-[13px]">
                Training capability directory
              </p>
              <h2 className="eq14-section-title mt-1.5 text-[#202A39] sm:mt-2">
                Twelve specialized corporate training domains
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {CATEGORY_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCatFilter(f.id)}
                  className={cn(
                    "min-h-[38px] rounded-lg border px-2.5 text-[11px] font-medium transition-colors duration-150 sm:min-h-0 sm:h-9 sm:px-3.5 sm:text-xs",
                    catFilter === f.id
                      ? "border-[#244F91] bg-[#244F91] text-white"
                      : "border-[#101B33]/12 bg-[#F7F8FC] text-[#435066] hover:border-[#244F91]/40"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {filteredCategories.map((cat, idx) => {
              const accents = ["#244F91", "#367DEB", "#F29A38", "#8C78C9"];
              const accent = accents[idx % accents.length];
              return (
                <ScrollReveal key={cat.id} delay={(idx % 3) * 0.03}>
                  <div
                    className="flex h-full flex-col justify-between rounded-xl border border-[#101B33]/10 bg-[#F7F8FC]/65 p-3.5 transition-colors duration-150 hover:border-[#244F91]/35 hover:bg-white sm:p-6"
                    style={{ borderTopWidth: "2px", borderTopColor: accent }}
                  >
                    <div>
                      <div className="flex flex-col items-start gap-0.5 text-[10px] sm:flex-row sm:items-center sm:justify-between sm:text-xs">
                        <span
                          className="eq14-metric-num font-semibold"
                          style={{ color: accent }}
                        >
                          {cat.index}
                        </span>
                        <span className="truncate text-[#66748A] max-w-full">{cat.audience}</span>
                      </div>
                      <h3 className="mt-1.5 font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-[#202A39] sm:mt-3 sm:text-lg">
                        {cat.title}
                      </h3>
                      <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-[#435066] sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                        {cat.focus}
                      </p>
                    </div>

                    <ul className="mt-3 space-y-1 border-t border-[#101B33]/8 pt-2.5 text-[10px] text-[#202A39] sm:mt-5 sm:space-y-1.5 sm:pt-4 sm:text-xs">
                      {cat.outcomes.map((out) => (
                        <li key={out} className="flex items-start gap-1.5 sm:items-center sm:gap-2">
                          <Check strokeWidth={1.5} className="mt-0.5 h-3 w-3 shrink-0 sm:mt-0 sm:h-3.5 sm:w-3.5" style={{ color: accent }} />
                          <span className="leading-snug">{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#244F91]/15 bg-[#F7F8FC] px-4 py-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-4 sm:rounded-2xl sm:px-6 sm:py-7">
            <div>
              <h3 className="font-[family-name:var(--font-sora)] text-sm font-medium text-[#202A39] sm:text-lg">
                Ready to review flagship cohorts or scope a custom track?
              </h3>
              <p className="mt-1 text-xs text-[#435066] sm:text-sm">
                Inspect our 6 signature programs, 5-stage learning methodology, and custom scope builder in Programs.
              </p>
            </div>
            <Link
              href="/programs"
              className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#244F91] px-4 text-xs font-medium text-white transition-colors hover:bg-[#367DEB] sm:min-h-0 sm:h-10 sm:w-auto sm:text-sm"
            >
              <span>Open Programs &amp; Scope Builder</span>
              <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <TrainingSolutionsSections />
    </div>
  );
}
