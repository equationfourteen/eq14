"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BookOpen, Check, Users, X } from "lucide-react";
import {
  corporateCanvasData,
  corporateTrainingData,
  TrainingProgram,
} from "@/data/divisions";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { DualDivisionHubSection } from "../visualizations/DualDivisionHubSection";
import { ApproachTimelineSection } from "./ApproachTimelineSection";
import { IndustrySolutionsSection } from "./IndustrySolutionsSection";
import { FinalCTASection } from "./FinalCTASection";
import { cn } from "@/lib/utils";

export function ProgramsDeliveryHub() {
  const [programFilter, setProgramFilter] = useState<string>("All");
  const [activeMethodIdx, setActiveMethodIdx] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(null);
  const [selectedTracks, setSelectedTracks] = useState<string[]>([
    "Leadership Development",
    "Communication Skills",
  ]);
  const [cohortAudience, setCohortAudience] = useState<string>("Managers & Team Leads");
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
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
  const activeStage = corporateCanvasData.ideaToExecute.stages[activeStageIdx];

  return (
    <div>
      {/* Page Intro Header */}
      <section className="bg-[#101B33] pt-24 pb-12 text-[#F4F6F9] sm:pt-28 sm:pb-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[13px] font-medium text-[#38BBD0]">
            Programs, architecture &amp; delivery pipelines
          </p>
          <h1 className="eq14-section-title mt-2 text-white">
            Architecture, flagship cohorts &amp; execution pathways
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B4C0D3] sm:text-base">
            Explore EQ14’s two-division architecture, flagship learning cohorts, training methodology, custom scope builder, Idea-to-Execute pipeline, and industry solutions.
          </p>

          <div className="-mx-5 mt-6 flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {[
              { label: "Brand architecture", href: "#ecosystem" },
              { label: "Flagship programs", href: "#training-catalogue" },
              { label: "Training methodology", href: "#training-methodology" },
              { label: "Custom scope builder", href: "#scope-builder" },
              { label: "Idea to Execute", href: "#idea-to-execute" },
              { label: "Canvas offerings", href: "#canvas-offerings" },
              { label: "Six-stage approach", href: "#approach" },
              { label: "Industry solutions", href: "#industry-solutions" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[40px] shrink-0 snap-start items-center whitespace-nowrap rounded-lg border border-white/15 bg-[#172542] px-3.5 py-2 text-xs font-medium text-[#D7DEE8] transition-colors hover:border-[#38BBD0] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Architecture & Division Console */}
      <DualDivisionHubSection />

      {/* 1. Flagship training programs */}
      <section
        id="training-catalogue"
        className="scroll-mt-20 bg-[#F7F8FC] py-14 text-[#202A39] sm:py-20 lg:py-24"
      >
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
                    "min-h-[44px] rounded-lg border px-3.5 text-xs font-medium transition-colors duration-150 sm:min-h-0 sm:h-9",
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

        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => (
            <div
              key={program.slug}
              onClick={() => setSelectedProgram(program)}
              className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#101B33]/10 bg-white p-3.5 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#367DEB] sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-xs">
                  <span className="font-medium text-[#367DEB]">
                    {program.category}
                  </span>
                  <span className="text-[#66748A]">
                    {program.status === "proposed" ? "Proposed" : "Planned"}
                  </span>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-[#202A39] sm:mt-3 sm:text-xl">
                  {program.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-[10px] text-[#66748A] sm:line-clamp-none sm:text-xs">
                  {program.durationFormat} · {program.targetAudience}
                </p>
                <p className="mt-2 line-clamp-3 text-[11px] leading-relaxed text-[#435066] sm:mt-3 sm:line-clamp-none sm:text-sm">
                  {program.summary}
                </p>
              </div>

              <div className="mt-3.5 flex items-center justify-between border-t border-[#101B33]/8 pt-2.5 text-[11px] font-medium text-[#244F91] sm:mt-6 sm:pt-4 sm:text-xs">
                <span>View brief</span>
                <ArrowRight
                  strokeWidth={1.5}
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 sm:h-4 sm:w-4"
                />
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* 2. Assess. Design. Deliver. Evaluate. Improve. */}
      <section
        id="training-methodology"
        className="scroll-mt-20 bg-[#244F91] py-14 text-white sm:py-20 lg:py-24"
      >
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

          <div className="mt-8 grid grid-cols-2 gap-2 sm:mt-10 sm:grid-cols-5">
            {corporateTrainingData.methodology.map((m, idx) => {
              const active = idx === activeMethodIdx;
              return (
                <button
                  key={m.step}
                  type="button"
                  onClick={() => setActiveMethodIdx(idx)}
                  className={cn(
                    "flex min-h-[60px] flex-col items-start rounded-xl border p-4 text-left transition-colors duration-150 last:col-span-2 sm:last:col-span-1",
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

      {/* 3. Design a training track around your team's goals */}
      <section
        id="scope-builder"
        className="scroll-mt-20 bg-white px-5 py-14 text-[#202A39] sm:px-8 sm:py-20 lg:py-24"
      >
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
                        "min-h-[44px] rounded-lg border px-3 text-xs font-medium transition-colors sm:min-h-0 sm:h-8",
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
                          "min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors sm:min-h-0 sm:py-1.5",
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
                  className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#244F91] px-4 text-xs font-medium text-white transition-colors hover:bg-[#367DEB] sm:min-h-0 sm:h-10 sm:w-auto"
                >
                  <span>Continue to inquiry</span>
                  <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EQ14 Idea to Execute: From Concept to Business Reality. */}
      <section
        id="idea-to-execute"
        className="scroll-mt-20 bg-[#142D3D] py-14 text-white sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#A7E4D1]">
                Signature program · Proposed framework
              </p>
              <h2 className="eq14-section-title mt-2 text-white">
                {corporateCanvasData.ideaToExecute.programName}:{" "}
                {corporateCanvasData.ideaToExecute.headline}
              </h2>
            </div>
            <span className="text-xs text-[#C5A66A]">
              Ideate → Validate → Design → Develop → Execute → Measure
            </span>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {corporateCanvasData.ideaToExecute.stages.map((stage, idx) => {
              const active = idx === activeStageIdx;
              const completed = idx <= activeStageIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={cn(
                    "relative flex flex-col items-start rounded-xl border p-4 text-left transition-colors duration-150",
                    active
                      ? "border-[#A7E4D1] bg-[#087F82] text-white"
                      : completed
                        ? "border-[#12A88A]/45 bg-[#19384B] text-white"
                        : "border-white/12 bg-[#102431] text-[#A7E4D1]/75 hover:border-white/25"
                  )}
                >
                  <span className="eq14-metric-num text-xs font-semibold text-[#C5A66A]">
                    {stage.step}
                  </span>
                  <span className="mt-1.5 font-[family-name:var(--font-sora)] text-base font-medium">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.step}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EQ14_EASE.executive }}
              className="mt-6 grid grid-cols-1 gap-6 rounded-2xl border border-white/15 bg-[#102431] p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <div className="text-xs font-medium text-[#C5A66A]">
                  Stage {activeStage.step} · {activeStage.title}
                </div>
                <p className="mt-3 text-lg leading-relaxed text-white">
                  {activeStage.summary}
                </p>
              </div>
              <div className="lg:col-span-3">
                <div className="text-xs font-medium text-[#A7E4D1]">
                  Key activities
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/90">
                  {activeStage.activities.map((a) => (
                    <li key={a} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#12A88A]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-2">
                <div className="text-xs font-medium text-[#A7E4D1]">
                  Strategic tools
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/90">
                  {activeStage.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-2">
                <div className="text-xs font-medium text-[#C5A66A]">
                  Deliverables
                </div>
                <ul className="mt-3 space-y-2 text-sm font-medium text-white">
                  {activeStage.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. Corporate Canvas offerings */}
      <section
        id="canvas-offerings"
        className="scroll-mt-20 bg-white py-14 text-[#202A39] sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#087F82]">
                Advisory &amp; facilitation
              </p>
              <h2 className="eq14-section-title mt-2 text-[#142D3D]">
                Corporate Canvas offerings
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#435066]">
                Structured workshops and advisory engagements—clearly scoped around practical business design and execution readiness.
              </p>
              <div className="mt-7">
                <Link
                  href="/contact?division=canvas"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#087F82] px-5 text-sm font-medium text-white transition-colors hover:bg-[#12A88A] sm:min-h-0 sm:h-11 sm:w-auto"
                >
                  <span>Start your business canvas</span>
                  <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[#142D3D]/10 border-y border-[#142D3D]/10 lg:col-span-7">
              {corporateCanvasData.offerings.map((offering, idx) => (
                <div
                  key={offering}
                  className="flex flex-col items-start justify-between gap-1.5 py-4 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="eq14-metric-num text-xs font-medium text-[#087F82]">
                      0{idx + 1}
                    </span>
                    <span className="font-[family-name:var(--font-sora)] text-base font-medium text-[#142D3D]">
                      {offering}
                    </span>
                  </div>
                  <span className="text-xs text-[#66748A]">
                    Facilitated framework
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Six-stage Approach & 7. Industry Solutions */}
      <ApproachTimelineSection />
      <IndustrySolutionsSection />
      <FinalCTASection />

      {/* Program Syllabus Modal */}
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
              className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#244F91]/15 bg-white p-5 shadow-xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#101B33]/10 pb-4">
                <div>
                  <div className="text-xs font-medium text-[#367DEB]">
                    {selectedProgram.category} ·{" "}
                    {selectedProgram.status === "proposed" ? "Proposed program" : "Planned"}
                  </div>
                  <h3 className="mt-1 font-[family-name:var(--font-sora)] text-xl font-medium text-[#202A39] sm:text-2xl">
                    {selectedProgram.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Close modal"
                  className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#101B33]/15 text-[#202A39] hover:bg-[#F7F8FC] sm:min-h-0 sm:min-w-0 sm:p-2"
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
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#244F91] px-4 text-xs font-medium text-white hover:bg-[#367DEB] sm:min-h-0 sm:h-10 sm:w-auto"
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
