"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Layers } from "lucide-react";
import { corporateCanvasData } from "@/data/divisions";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { cn } from "@/lib/utils";

const BLOCK_GUIDING_PROMPTS: Record<string, string> = {
  "Customer Segments": "Which buyer or stakeholder group experiences the highest urgency for this value?",
  "Value Propositions": "What measurable friction or cost does this solution eliminate better than alternatives?",
  "Channels": "Through which direct, partner, or digital pathways will buyers discover and adopt this?",
  "Customer Relationships": "What level of advisory, onboarding, or ongoing engagement sustains retention?",
  "Revenue Streams": "How does pricing match the economic value delivered across tiers or milestones?",
  "Key Resources": "Which proprietary frameworks, talent, data, or IP are essential to deliver reliably?",
  "Key Activities": "What core operational workflows must execute consistently every week?",
  "Key Partners": "Which external capabilities accelerate delivery without diluting core control?",
  "Cost Structure": "Which fixed and variable cost drivers dominate as volume scales?",
  "Customer Jobs": "What functional, operational, or strategic outcome is the buyer trying to complete?",
  "Customer Pains": "What bottlenecks, risks, or hidden costs block progress today?",
  "Customer Gains": "What concrete performance improvement defines success for the stakeholder?",
  "Products & Services": "Which modular deliverables directly address the prioritized customer jobs?",
  "Pain Relievers": "How does the offering remove delays, rework, or decision uncertainty?",
  "Gain Creators": "Where does the offering create visible competitive advantage or speed?",
  "Problem Statement": "What specific, observable problem is costly enough for buyers to act now?",
  "Early Adopters": "Which narrow segment feels this pain most acutely and can pilot quickly?",
  "Unique Value": "Why should a skeptical buyer switch from their current workaround to this?",
  "Solution MVP": "What is the smallest testable build that proves core value in the real world?",
  "Distribution Channels": "How do we reach the first cohort of pilot customers predictably?",
  "Key Metrics": "Which leading indicator proves real adoption rather than vanity interest?",
  "Revenue Model": "What unit price and margin structure remains viable at pilot scale?",
  "Burn & Milestones": "What validation evidence unlocks the next capital or resource commitment?",
  "Opportunity Trigger": "What market, regulatory, or technology shift makes this idea timely now?",
  "Novelty & Edge": "What differentiates this concept from incremental improvements?",
  "User Desirability": "What behavioral proof confirms target users want this solution?",
  "Technical Feasibility": "Can our systems, data, and engineering workflows support this reliably?",
  "Commercial Viability": "Does expected return justify implementation effort and risk?",
  "Pilot Experiment": "What 4-to-6-week controlled test will validate or falsify key assumptions?",
  "AI Use-Case Candidates": "Which repetitive, text-heavy, or analytical workflows offer high ROI with safe human review?",
  "Workflow Bottlenecks": "Where do handoffs, manual approvals, or data silos slow down execution?",
  "Data & Privacy Readiness": "Is the underlying data clean, accessible, and governed for compliant AI usage?",
  "Human Governance": "Who reviews AI outputs and holds accountability for quality and edge cases?",
  "Pilot Architecture": "How does the pilot integrate cleanly into existing team tools without disruption?",
  "Adoption & Upskilling": "What role-specific training ensures teams actually trust and use the workflow?",
  "Objective & Scope": "What concrete end-state defines completion, and what stays intentionally out of scope?",
  "Milestone Gates": "Which review checkpoints verify quality before advancing to the next phase?",
  "Cross-Team Owners": "Who holds single-threaded ownership for each critical workstream?",
  "Resource Allocation": "Are team hours, tooling, and budget aligned with top-priority bottlenecks?",
  "Dependency Risks": "Which upstream approvals or external handoffs could stall delivery?",
  "Outcome Tracking": "Which verified operational metrics confirm the project delivered impact?",
};

function getBlockPrompt(blockName: string): string {
  return (
    BLOCK_GUIDING_PROMPTS[blockName] ??
    `Clarify key assumptions, ownership boundaries, and measurable success criteria for ${blockName}.`
  );
}

const CANVAS_CATEGORIES = [
  "All",
  "Foundation",
  "Growth & Market",
  "Organization & AI",
  "Execution",
] as const;

export function CanvasExperience() {
  const [catFilter, setCatFilter] = useState<string>("All");
  const [selectedCanvasId, setSelectedCanvasId] = useState<string>(
    corporateCanvasData.canvases[0].id
  );
  const [selectedBlockIdx, setSelectedBlockIdx] = useState<number>(0);
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const reducedMotion = useReducedMotion();

  const filteredCanvases =
    catFilter === "All"
      ? corporateCanvasData.canvases
      : corporateCanvasData.canvases.filter((c) => c.category === catFilter);

  const selectedCanvas =
    corporateCanvasData.canvases.find((c) => c.id === selectedCanvasId) ??
    corporateCanvasData.canvases[0];

  const activeStage = corporateCanvasData.ideaToExecute.stages[activeStageIdx];

  const handleSelectCanvas = (id: string) => {
    setSelectedCanvasId(id);
    setSelectedBlockIdx(0);
  };

  return (
    <div className="bg-[#F5F8F6] text-[#202A39]">
      {/* 1. Strategic Deep-Teal Hero */}
      <section className="texture-canvas-dark-grid relative overflow-hidden bg-[#142D3D] pt-28 pb-20 text-[#F5F8F6] lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/canvas-strategy.webp"
            alt="Frosted teal and brass modular strategy blocks"
            fill
            preload
            fetchPriority="high"
            decoding="sync"
            sizes="100vw"
            className="object-cover object-right opacity-85"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #142D3D 0%, #142D3D 38%, rgba(20,45,61,0.78) 60%, rgba(20,45,61,0.28) 85%, rgba(20,45,61,0.45) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#A7E4D1]/25 bg-[#087F82]/30 px-3 py-1.5 text-xs font-medium text-[#A7E4D1]">
              <span className="h-2 w-2 rounded-[2px] bg-[#C5A66A]" />
              <span>Division 02 · EQ14 Corporate Canvas</span>
            </div>

            <SplitTextReveal
              as="h1"
              lines={corporateCanvasData.hero.headlineLines}
              immediate
              className="eq14-hero-title text-white"
            />

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A7E4D1]/90 sm:text-lg">
              {corporateCanvasData.hero.supportingCopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={corporateCanvasData.hero.primaryCta.href}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#12A88A] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#087F82]"
              >
                <span>{corporateCanvasData.hero.primaryCta.label}</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
              </Link>
              <Link
                href={corporateCanvasData.hero.secondaryCta.href}
                className="inline-flex h-11 items-center rounded-lg border border-[#A7E4D1]/30 bg-[#142D3D]/70 px-5 text-sm font-medium text-[#F5F8F6] transition-colors hover:border-[#A7E4D1]"
              >
                {corporateCanvasData.hero.secondaryCta.label}
              </Link>
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-6">
              <div className="pr-4">
                <div className="eq14-metric-num text-xl font-semibold text-[#A7E4D1]">
                  12
                </div>
                <div className="mt-0.5 text-xs text-white/75">Canvases</div>
              </div>
              <div className="px-4">
                <div className="eq14-metric-num text-xl font-semibold text-[#C5A66A]">
                  06
                </div>
                <div className="mt-0.5 text-xs text-white/75">Execution gates</div>
              </div>
              <div className="pl-4">
                <div className="eq14-metric-num text-xl font-semibold text-white">
                  07
                </div>
                <div className="mt-0.5 text-xs text-white/75">Advisory tracks</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive 12-Framework Corporate Canvas Explorer */}
      <section id="canvas-explorer" className="scroll-mt-20 texture-canvas-grid py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#087F82]">
                Interactive framework explorer
              </p>
              <h2 className="eq14-section-title mt-2 text-[#142D3D]">
                Twelve strategic corporate canvases
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#435066]">
                Select any framework to inspect its modular structure, strategic purpose, business application, and deliverables.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CANVAS_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCatFilter(cat)}
                  className={cn(
                    "h-9 rounded-lg border px-3.5 text-xs font-medium transition-colors duration-150",
                    catFilter === cat
                      ? "border-[#087F82] bg-[#087F82] text-white"
                      : "border-[#142D3D]/15 bg-white text-[#435066] hover:border-[#087F82]/45"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Canvas Directory */}
            <div className="divide-y divide-[#142D3D]/10 overflow-hidden rounded-2xl border border-[#142D3D]/12 bg-white lg:col-span-4">
              {filteredCanvases.map((canvas) => {
                const active = canvas.id === selectedCanvas.id;
                return (
                  <button
                    key={canvas.id}
                    type="button"
                    onClick={() => handleSelectCanvas(canvas.id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors duration-150",
                      active
                        ? "bg-[#142D3D] text-white"
                        : "bg-white text-[#202A39] hover:bg-[#F5F8F6]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "eq14-metric-num text-xs font-medium",
                          active ? "text-[#A7E4D1]" : "text-[#087F82]"
                        )}
                      >
                        {canvas.code}
                      </span>
                      <div>
                        <div className="text-sm font-medium">{canvas.name}</div>
                        <div
                          className={cn(
                            "text-[11px]",
                            active ? "text-white/70" : "text-[#66748A]"
                          )}
                        >
                          {canvas.category}
                        </div>
                      </div>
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

            {/* Right Interactive Canvas Preview & Specification */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCanvas.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EQ14_EASE.executive }}
                  className="rounded-2xl border border-[#087F82]/20 bg-white p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#142D3D]/10 pb-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#087F82]">
                        <Layers strokeWidth={1.5} className="h-3.5 w-3.5" />
                        <span>
                          Framework {selectedCanvas.code} · {selectedCanvas.category}
                        </span>
                      </div>
                      <h3 className="mt-2 font-[family-name:var(--font-sora)] text-2xl font-medium text-[#142D3D]">
                        {selectedCanvas.name}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[#087F82]">
                        {selectedCanvas.purpose}
                      </p>
                    </div>
                    <Link
                      href="/contact?division=canvas"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#087F82] px-4 text-xs font-medium text-white transition-colors hover:bg-[#12A88A]"
                    >
                      <span>Apply this canvas</span>
                      <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#435066]">
                    {selectedCanvas.description}
                  </p>

                  {/* Animated Modular Canvas Block Grid */}
                  <div className="mt-6 rounded-xl border border-[#087F82]/15 bg-[#F5F8F6] p-4">
                    <div className="mb-3 flex items-center justify-between text-xs text-[#435066]">
                      <span className="font-medium text-[#142D3D]">
                        Interactive canvas architecture
                      </span>
                      <span className="eq14-metric-num">
                        {selectedCanvas.keyComponents.length} modular blocks
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {selectedCanvas.keyComponents.map((comp, idx) => {
                        const isBlockActive = selectedBlockIdx === idx;
                        return (
                          <motion.button
                            key={comp}
                            type="button"
                            onClick={() => setSelectedBlockIdx(idx)}
                            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.25,
                              delay: idx * 0.025,
                              ease: EQ14_EASE.executive,
                            }}
                            className={cn(
                              "flex flex-col justify-between rounded-lg border p-3.5 text-left transition-colors duration-150",
                              isBlockActive
                                ? "border-[#087F82] bg-[#142D3D] text-white"
                                : "border-[#142D3D]/10 bg-white text-[#142D3D] hover:border-[#087F82]/45"
                            )}
                          >
                            <span
                              className={cn(
                                "eq14-metric-num text-[11px]",
                                isBlockActive ? "text-[#A7E4D1]" : "text-[#087F82]"
                              )}
                            >
                              0{idx + 1}
                            </span>
                            <span className="mt-2 text-xs font-medium leading-snug">
                              {comp}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Guiding Executive Question for Active Block */}
                    <div className="mt-3 rounded-lg border border-[#087F82]/20 bg-white px-4 py-3">
                      <div className="text-[11px] font-medium text-[#087F82]">
                        Guiding inquiry · {selectedCanvas.keyComponents[selectedBlockIdx] ?? selectedCanvas.keyComponents[0]}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#142D3D]">
                        {getBlockPrompt(
                          selectedCanvas.keyComponents[selectedBlockIdx] ??
                            selectedCanvas.keyComponents[0]
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Business Application & Deliverables */}
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#142D3D]/10 bg-[#F5F8F6]/60 p-4">
                      <div className="text-xs font-medium text-[#087F82]">
                        Business application
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#435066]">
                        {selectedCanvas.businessApplication}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#142D3D]/10 bg-[#F5F8F6]/60 p-4">
                      <div className="text-xs font-medium text-[#C5A66A]">
                        Expected deliverables
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-[#142D3D]">
                        {selectedCanvas.deliverables.map((del) => (
                          <li key={del} className="flex items-center gap-2">
                            <Check strokeWidth={1.5} className="h-3.5 w-3.5 text-[#12A88A]" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Signature Program: EQ14 IDEA TO EXECUTE */}
      <section
        id="idea-to-execute"
        className="scroll-mt-20 bg-[#142D3D] py-20 text-white lg:py-28"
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

          {/* Interactive 6-Stage Milestone Selector */}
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

          {/* Connected Stage Detail View */}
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

      {/* 4. Corporate Canvas Advisory & Workshop Offerings */}
      <section className="bg-white py-20 lg:py-24">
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
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#087F82] px-5 text-sm font-medium text-white transition-colors hover:bg-[#12A88A]"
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
                  className="flex items-center justify-between gap-4 py-4"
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
    </div>
  );
}
