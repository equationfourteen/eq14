"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BookOpen, Check, Users, X } from "lucide-react";
import {
  corporateTrainingData,
  TrainingProgram,
} from "@/data/divisions";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { ScrollReveal } from "../animations/ScrollReveal";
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
  const [programFilter, setProgramFilter] = useState<string>("All");
  const [activeMethodIdx, setActiveMethodIdx] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(null);
  const [selectedTracks, setSelectedTracks] = useState<string[]>([
    "Leadership Development",
    "Communication Skills",
  ]);
  const [cohortAudience, setCohortAudience] = useState<string>("Managers & Team Leads");
  const reducedMotion = useReducedMotion();

  const toggleTrack = (title: string) => {
    setSelectedTracks((prev) =>
      prev.includes(title)
        ? prev.length > 1
          ? prev.filter((t) => t !== title)
          : prev
        : prev.length < 4
          ? [...prev, title]
          : [...prev.slice(1), title]
    );
  };

  const customScopeQuery = encodeURIComponent(
    `${cohortAudience} — Focus: ${selectedTracks.join(", ")}`
  );

  const filteredCategories =
    catFilter === "all"
      ? corporateTrainingData.categories
      : corporateTrainingData.categories.filter((c) =>
          FILTER_MAP[catFilter]?.includes(c.id)
        );

  const programFilters = [
    "All",
    ...Array.from(new Set(corporateTrainingData.signaturePrograms.map((p) => p.category))),
  ];

  const filteredPrograms =
    programFilter === "All"
      ? corporateTrainingData.signaturePrograms
      : corporateTrainingData.signaturePrograms.filter(
          (p) => p.category === programFilter
        );

  const activeMethod = corporateTrainingData.methodology[activeMethodIdx];

  return (
    <div className="bg-[#F7F8FC] text-[#202A39]">
      {/* 1. Vibrant Human-Centric Training Hero */}
      <section className="texture-training-dots relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        {/* Soft Warm Architectural Accent Shapes */}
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

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#244F91]/20 bg-white px-3 py-1.5 text-xs font-medium text-[#244F91]">
              <span className="h-2 w-2 rounded-full bg-[#F29A38]" />
              <span>Division 01 · EQ14 Corporate Training</span>
            </div>

            <SplitTextReveal
              as="h1"
              lines={corporateTrainingData.hero.headlineLines}
              immediate
              className="eq14-hero-title text-[#202A39]"
            />

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#435066] sm:text-lg">
              {corporateTrainingData.hero.supportingCopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={corporateTrainingData.hero.primaryCta.href}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#244F91] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#367DEB]"
              >
                <span>{corporateTrainingData.hero.primaryCta.label}</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
              </Link>
              <Link
                href={corporateTrainingData.hero.secondaryCta.href}
                className="inline-flex h-11 items-center rounded-lg border border-[#244F91]/25 bg-white px-5 text-sm font-medium text-[#244F91] transition-colors hover:border-[#244F91]"
              >
                {corporateTrainingData.hero.secondaryCta.label}
              </Link>
            </div>

            {/* Animated Capability Focus Indicators */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#244F91]/12 pt-7">
              {SKILL_RINGS.map((ring, idx) => (
                <div key={ring.label} className="flex items-center gap-3">
                  <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0 -rotate-90">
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
                  <div>
                    <div className="text-xs font-semibold text-[#202A39]">
                      {ring.label}
                    </div>
                    <div className="text-[11px] text-[#66748A]">Core track</div>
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

      {/* 2. 12 Training Service Categories */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#244F91]">
                Training capability directory
              </p>
              <h2 className="eq14-section-title mt-2 text-[#202A39]">
                Twelve specialized corporate training domains
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORY_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCatFilter(f.id)}
                  className={cn(
                    "h-9 rounded-lg border px-3.5 text-xs font-medium transition-colors duration-150",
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

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((cat, idx) => {
              const accents = ["#244F91", "#367DEB", "#F29A38", "#8C78C9"];
              const accent = accents[idx % accents.length];
              return (
                <ScrollReveal key={cat.id} delay={(idx % 3) * 0.03}>
                  <div
                    className="flex h-full flex-col justify-between rounded-xl border border-[#101B33]/10 bg-[#F7F8FC]/65 p-6 transition-colors duration-150 hover:border-[#244F91]/35 hover:bg-white"
                    style={{ borderTopWidth: "2px", borderTopColor: accent }}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span
                          className="eq14-metric-num font-semibold"
                          style={{ color: accent }}
                        >
                          {cat.index}
                        </span>
                        <span className="text-[#66748A]">{cat.audience}</span>
                      </div>
                      <h3 className="mt-3 font-[family-name:var(--font-sora)] text-lg font-medium text-[#202A39]">
                        {cat.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#435066]">
                        {cat.focus}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-1.5 border-t border-[#101B33]/8 pt-4 text-xs text-[#202A39]">
                      {cat.outcomes.map((out) => (
                        <li key={out} className="flex items-center gap-2">
                          <Check strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Signature Training Programs */}
      <section id="training-catalogue" className="scroll-mt-20 bg-[#F7F8FC] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#367DEB]">
                Signature learning cohorts
              </p>
              <h2 className="eq14-section-title mt-2 text-[#202A39]">
                Flagship training programs
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#435066]">
                Structured cohort architectures ready for corporate customization. Unlaunched cohorts are clearly labeled as proposed or planned.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {programFilters.map((pf) => (
                <button
                  key={pf}
                  type="button"
                  onClick={() => setProgramFilter(pf)}
                  className={cn(
                    "h-9 rounded-lg border px-3.5 text-xs font-medium transition-colors duration-150",
                    programFilter === pf
                      ? "border-[#244F91] bg-[#244F91] text-white"
                      : "border-[#101B33]/12 bg-white text-[#435066] hover:border-[#244F91]/40"
                  )}
                >
                  {pf}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredPrograms.map((program) => (
              <div
                key={program.slug}
                onClick={() => setSelectedProgram(program)}
                className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#101B33]/10 bg-white p-6 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#367DEB]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#367DEB]">
                      {program.category}
                    </span>
                    <span className="text-[#66748A]">
                      {program.status === "proposed" ? "Proposed program" : "Planned"}
                    </span>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-sora)] text-xl font-medium text-[#202A39]">
                    {program.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#66748A]">
                    {program.durationFormat} · {program.targetAudience}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#435066]">
                    {program.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#101B33]/8 pt-4 text-xs font-medium text-[#244F91]">
                  <span>View syllabus &amp; outcomes</span>
                  <ArrowRight strokeWidth={1.5} className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive 5-Stage Training Methodology */}
      <section className="bg-[#244F91] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#F29A38]">
              Learning methodology
            </p>
            <h2 className="eq14-section-title mt-2 text-white">
              Assess. Design. Deliver. Evaluate. Improve.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              Select any stage in the training cycle to inspect how EQ14 ensures classroom learning converts into workplace performance.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {corporateTrainingData.methodology.map((m, idx) => {
              const active = idx === activeMethodIdx;
              return (
                <button
                  key={m.step}
                  type="button"
                  onClick={() => setActiveMethodIdx(idx)}
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-4 text-left transition-colors duration-150",
                    active
                      ? "border-[#F29A38] bg-white text-[#202A39]"
                      : "border-white/15 bg-white/6 text-white hover:bg-white/12"
                  )}
                >
                  <span
                    className={cn(
                      "eq14-metric-num text-xs font-semibold",
                      active ? "text-[#F29A38]" : "text-white/70"
                    )}
                  >
                    {m.step}
                  </span>
                  <span className="mt-1 font-[family-name:var(--font-sora)] text-base font-medium">
                    {m.title}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMethod.step}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EQ14_EASE.executive }}
              className="mt-6 grid grid-cols-1 gap-6 rounded-2xl border border-white/15 bg-[#1B3C70] p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <div className="text-xs font-medium text-[#F29A38]">
                  Stage {activeMethod.step} · {activeMethod.title}
                </div>
                <p className="mt-3 text-lg leading-relaxed text-white">
                  {activeMethod.summary}
                </p>
              </div>
              <div className="lg:col-span-3">
                <div className="text-xs font-medium text-white/70">
                  Core activities
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/90">
                  {activeMethod.activities.map((act) => (
                    <li key={act} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F29A38]" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-3">
                <div className="text-xs font-medium text-white/70">
                  Primary output
                </div>
                <div className="mt-3 rounded-xl border border-white/15 bg-white/10 p-4 text-sm font-medium text-white">
                  {activeMethod.deliverable}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. Interactive Custom Training Scope Builder */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl rounded-2xl border border-[#244F91]/15 bg-[#F7F8FC] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#244F91]">
                <Users strokeWidth={1.5} className="h-4 w-4 text-[#F29A38]" />
                <span>Custom training scope builder</span>
              </div>
              <h2 className="eq14-section-title mt-3 text-[#202A39]">
                Design a training track around your team’s goals
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#435066]">
                Select your target participant group and up to four priority tracks to pre-fill an executive consultation brief.
              </p>

              <div className="mt-6">
                <div className="text-xs font-medium text-[#202A39]">
                  Target cohort group
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {[
                    "Executive Leadership",
                    "Managers & Team Leads",
                    "Cross-Functional Teams",
                    "Campus / Emerging Talent",
                  ].map((group) => (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setCohortAudience(group)}
                      className={cn(
                        "h-8 rounded-lg border px-3 text-xs font-medium transition-colors",
                        cohortAudience === group
                          ? "border-[#244F91] bg-[#244F91] text-white"
                          : "border-[#101B33]/12 bg-white text-[#435066] hover:border-[#244F91]/40"
                      )}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#244F91]/12 bg-white p-5 sm:p-6 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#202A39]">
                    Select focus tracks (1–4)
                  </span>
                  <span className="eq14-metric-num text-[#244F91]">
                    {selectedTracks.length} selected
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {corporateTrainingData.categories.map((cat) => {
                    const active = selectedTracks.includes(cat.title);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => toggleTrack(cat.title)}
                        className={cn(
                          "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                          active
                            ? "border-[#367DEB] bg-[#367DEB]/10 text-[#244F91]"
                            : "border-[#101B33]/10 bg-[#F7F8FC] text-[#435066] hover:border-[#244F91]/30"
                        )}
                      >
                        {cat.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#101B33]/10 pt-5 sm:flex-row sm:items-center">
                <div className="text-xs text-[#435066]">
                  <span className="font-medium text-[#202A39]">Selected brief:</span>{" "}
                  {cohortAudience} · {selectedTracks.join(", ")}
                </div>
                <Link
                  href={`/contact?division=training&scope=${customScopeQuery}`}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#244F91] px-4 text-xs font-medium text-white transition-colors hover:bg-[#367DEB]"
                >
                  <span>Continue to inquiry</span>
                  <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProgram(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B33]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#244F91]/15 bg-white p-6 shadow-xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#101B33]/10 pb-4">
                <div>
                  <div className="text-xs font-medium text-[#367DEB]">
                    {selectedProgram.category} ·{" "}
                    {selectedProgram.status === "proposed" ? "Proposed program" : "Planned"}
                  </div>
                  <h3 className="mt-1 font-[family-name:var(--font-sora)] text-2xl font-medium text-[#202A39]">
                    {selectedProgram.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Close modal"
                  className="rounded-lg border border-[#101B33]/15 p-2 text-[#202A39] hover:bg-[#F7F8FC]"
                >
                  <X strokeWidth={1.5} className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5 text-sm text-[#435066]">
                <p className="leading-relaxed">{selectedProgram.summary}</p>
                <div className="rounded-xl bg-[#F7F8FC] p-4 text-xs">
                  <strong className="text-[#202A39]">Target audience:</strong>{" "}
                  {selectedProgram.targetAudience} ({selectedProgram.durationFormat})
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold text-[#202A39]">
                    <BookOpen strokeWidth={1.5} className="h-4 w-4 text-[#244F91]" />
                    <span>Learning objectives</span>
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs">
                    {selectedProgram.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F29A38]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#202A39]">
                    Expected outcomes
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs">
                    {selectedProgram.outcomes.map((out) => (
                      <li key={out} className="flex items-center gap-2">
                        <Check strokeWidth={1.5} className="h-3.5 w-3.5 text-[#244F91]" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex justify-end border-t border-[#101B33]/10 pt-4">
                <Link
                  href="/contact?division=training"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#244F91] px-4 text-xs font-medium text-white hover:bg-[#367DEB]"
                >
                  <span>Inquire about {selectedProgram.name}</span>
                  <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
