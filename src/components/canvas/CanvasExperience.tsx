"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Layers } from "lucide-react";
import { corporateCanvasData } from "@/data/divisions";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { CanvasEventsSections } from "./CanvasEventsSections";
import { DeliveryMethodologySection } from "../sections/DeliveryMethodologySection";
import { LiveCatalogBand } from "../sections/LiveCatalogBand";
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

function getCanvasesForCategory(category: string) {
  return category === "All"
    ? corporateCanvasData.canvases
    : corporateCanvasData.canvases.filter((c) => c.category === category);
}

export function CanvasExperience() {
  const [catFilter, setCatFilter] = useState<string>("All");
  const [selectedCanvasId, setSelectedCanvasId] = useState<string>(
    corporateCanvasData.canvases[0].id
  );
  const [selectedBlockIdx, setSelectedBlockIdx] = useState<number>(0);

  const filteredCanvases = getCanvasesForCategory(catFilter);

  const selectedCanvas =
    filteredCanvases.find((c) => c.id === selectedCanvasId) ??
    filteredCanvases[0] ??
    corporateCanvasData.canvases[0];

  const handleSelectCategory = (cat: string) => {
    setCatFilter(cat);
    const nextFiltered = getCanvasesForCategory(cat);
    if (
      nextFiltered.length > 0 &&
      !nextFiltered.some((c) => c.id === selectedCanvasId)
    ) {
      setSelectedCanvasId(nextFiltered[0].id);
      setSelectedBlockIdx(0);
    }
  };

  const handleSelectCanvas = (id: string) => {
    setSelectedCanvasId(id);
    setSelectedBlockIdx(0);
  };

  return (
    <div className="bg-[#F5F8F6] text-[#202A39]">
      {/* 1. Architectural Dusk Event Scene Hero */}
      <section className="relative flex min-h-svh flex-col overflow-hidden bg-[#142D3D] pt-16 text-[#F5F8F6] md:min-h-dvh sm:justify-center sm:pt-24 sm:pb-12">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/canvas-events-hero.webp"
            alt="Contemporary waterfront corporate summit and executive retreat pavilion at dusk"
            fill
            preload
            fetchPriority="high"
            decoding="sync"
            sizes="100vw"
            className="object-cover object-[75%_center] sm:object-right"
          />
          {/* Mobile vertical cinema scrim matching Home hero contrast */}
          <div
            className="absolute inset-0 sm:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,45,61,0.84) 0%, rgba(20,45,61,0.55) 48%, rgba(20,45,61,0.78) 78%, #142D3D 96%)",
            }}
          />
          <div
            className="hidden sm:block sm:absolute sm:inset-0"
            style={{
              background:
                "linear-gradient(90deg, #142D3D 0%, rgba(20,45,61,0.92) 34%, rgba(20,45,61,0.58) 58%, rgba(20,45,61,0.14) 84%, rgba(20,45,61,0.32) 100%)",
            }}
          />
          <div
            className="hidden sm:block sm:absolute sm:inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,45,61,0.45) 0%, rgba(20,45,61,0) 24%, rgba(20,45,61,0.28) 78%, rgba(20,45,61,0.88) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pt-3 pb-7 sm:my-auto sm:block sm:flex-none sm:px-8 sm:py-0">
          <div className="flex flex-1 flex-col justify-between sm:block sm:max-w-3xl">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#A7E4D1] sm:mb-5">
              <span className="h-[1px] w-5 bg-[#FFCA20]" />
              <span>EQ14 Corporate Canvas · India &amp; International</span>
            </div>

            <div className="my-auto py-3 sm:my-0 sm:py-0">
              <SplitTextReveal
                as="h1"
                lines={corporateCanvasData.hero.headlineLines}
                immediate
                lineClassName="mt-2 first:mt-0 sm:mt-0"
                className="font-[family-name:var(--font-sora)] text-[clamp(2.45rem,10.5vw,3.55rem)] font-medium leading-[1.05] tracking-[-0.028em] text-white sm:text-[clamp(1.75rem,4.4vw,4rem)] sm:leading-[1.08]"
              />

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#D7E6E2] sm:mt-6 sm:text-lg">
                {corporateCanvasData.hero.supportingCopy}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href={corporateCanvasData.hero.primaryCta.href}
                className="eq14-btn-hover inline-flex h-12 w-full items-center justify-between rounded-lg border border-transparent bg-[#F5F8F6] px-5 text-sm font-medium text-[#142D3D] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors duration-150 hover:border-[#FFCA20] hover:bg-white sm:h-11 sm:w-auto sm:justify-center sm:gap-1.5"
              >
                <span className="truncate">{corporateCanvasData.hero.primaryCta.label}</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                href={corporateCanvasData.hero.secondaryCta.href}
                className="eq14-btn-hover inline-flex h-12 w-full items-center justify-between rounded-lg border border-white/20 bg-[#142D3D]/65 px-5 text-sm font-medium text-[#F5F8F6] backdrop-blur-xs transition-colors hover:border-[#FFCA20] hover:bg-[#142D3D]/85 sm:h-11 sm:w-auto sm:justify-center"
              >
                <span className="truncate">{corporateCanvasData.hero.secondaryCta.label}</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 shrink-0 sm:hidden" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CanvasEventsSections />

      {/* 2. Interactive 12-Framework Corporate Canvas Explorer */}
      <section id="canvas-explorer" className="scroll-mt-20 border-t border-[#142D3D]/8 bg-[#F5F8F6] py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="flex items-center gap-2 text-[13px] font-medium text-[#087F82]">
                <span
                  aria-hidden="true"
                  className="eq14-accent-mark"
                />
                <span>Interactive framework explorer</span>
              </p>
              <h2 className="eq14-section-title mt-2 text-[#142D3D]">
                Strategic corporate canvas explorer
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
                  onClick={() => handleSelectCategory(cat)}
                  className={cn(
                    "min-h-[44px] rounded-lg border px-3.5 text-xs font-medium transition-colors duration-150",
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

          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 lg:grid-cols-12">
            {/* Mobile Compact Canvas Selector Bar */}
            <div
              role="tablist"
              aria-label="Corporate canvas frameworks (mobile)"
              className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:hidden"
            >
              {filteredCanvases.map((canvas) => {
                const active = canvas.id === selectedCanvas.id;
                return (
                  <button
                    key={canvas.id}
                    id={`canvas-mobile-tab-${canvas.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`canvas-panel-${canvas.id}`}
                    onClick={() => handleSelectCanvas(canvas.id)}
                    className={cn(
                      "inline-flex min-h-[44px] shrink-0 snap-start items-center gap-2 rounded-xl border px-3.5 text-left text-xs font-medium transition-colors duration-150",
                      active
                        ? "border-[#142D3D] bg-[#142D3D] text-white"
                        : "border-[#142D3D]/15 bg-white text-[#202A39]"
                    )}
                  >
                    <span
                      className={cn(
                        "eq14-metric-num font-semibold",
                        active ? "text-[#A7E4D1]" : "text-[#087F82]"
                      )}
                    >
                      {canvas.code}
                    </span>
                    <span className="whitespace-nowrap">{canvas.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Left Canvas Directory (Desktop) */}
            <div
              role="tablist"
              aria-label="Corporate canvas frameworks"
              className="hidden divide-y divide-[#142D3D]/10 overflow-hidden rounded-2xl border border-[#142D3D]/12 bg-white lg:col-span-4 lg:block"
            >
              {filteredCanvases.map((canvas) => {
                const active = canvas.id === selectedCanvas.id;
                return (
                  <button
                    key={canvas.id}
                    id={`canvas-tab-${canvas.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`canvas-panel-${canvas.id}`}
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
                            active ? "text-white/75" : "text-[#58667B]"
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

            {/* Right Interactive Canvas Preview & Specification — all 12 canvases in static HTML */}
            <div className="lg:col-span-8">
              {corporateCanvasData.canvases.map((canvas) => {
                const isActive = canvas.id === selectedCanvas.id;
                const activeBlockIdx =
                  isActive && selectedBlockIdx < canvas.keyComponents.length
                    ? selectedBlockIdx
                    : 0;
                const activeBlockName =
                  canvas.keyComponents[activeBlockIdx] ?? canvas.keyComponents[0];

                return (
                  <div
                    key={canvas.id}
                    role="tabpanel"
                    id={`canvas-panel-${canvas.id}`}
                    aria-labelledby={`canvas-tab-${canvas.id}`}
                    hidden={!isActive}
                    className={
                      isActive
                        ? "rounded-xl border border-[#087F82]/20 bg-white p-4 transition-opacity duration-200 sm:rounded-2xl sm:p-8"
                        : "hidden"
                    }
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#142D3D]/10 pb-4 sm:gap-4 sm:pb-5">
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#087F82] sm:gap-2 sm:text-xs">
                          <Layers strokeWidth={1.5} className="h-3.5 w-3.5" />
                          <span>
                            Framework {canvas.code} · {canvas.category}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-[family-name:var(--font-sora)] text-lg font-medium text-[#142D3D] sm:mt-2 sm:text-2xl">
                          {canvas.name}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#087F82] sm:mt-1.5 sm:text-sm">
                          {canvas.purpose}
                        </p>
                      </div>
                      <Link
                        href="/contact?division=canvas"
                        className="eq14-btn-hover inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-transparent bg-[#087F82] hover:border-[#FFCA20] px-4 text-xs font-medium text-white transition-colors hover:bg-[#06686A] sm:w-auto"
                      >
                        <span>Apply this canvas</span>
                        <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <p className="mt-3.5 text-xs leading-relaxed text-[#435066] sm:mt-5 sm:text-sm">
                      {canvas.description}
                    </p>

                    {/* Modular Canvas Block Grid */}
                    <div className="mt-4 rounded-xl border border-[#087F82]/15 bg-[#F5F8F6] p-3 sm:mt-6 sm:p-4">
                      <div className="mb-2.5 flex items-center justify-between text-[11px] text-[#435066] sm:mb-3 sm:text-xs">
                        <span className="font-medium text-[#142D3D]">
                          Interactive canvas architecture
                        </span>
                        <span className="eq14-metric-num">
                          {canvas.keyComponents.length} blocks
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
                        {canvas.keyComponents.map((comp, idx) => {
                          const isBlockActive = activeBlockIdx === idx;
                          return (
                            <button
                              key={comp}
                              type="button"
                              onClick={() => setSelectedBlockIdx(idx)}
                              className={cn(
                                "flex flex-col justify-between rounded-lg border p-2.5 text-left transition-colors duration-150 sm:p-3.5",
                                isBlockActive
                                  ? "border-[#087F82] bg-[#142D3D] text-white"
                                  : "border-[#142D3D]/10 bg-white text-[#142D3D] hover:border-[#087F82]/45"
                              )}
                            >
                              <span
                                className={cn(
                                  "eq14-index-chip eq14-index-chip--sm",
                                  !isBlockActive && "eq14-index-chip--ghost"
                                )}
                              >
                                0{idx + 1}
                              </span>
                              <span className="mt-1.5 text-[11px] font-medium leading-snug sm:mt-2 sm:text-xs">
                                {comp}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-2.5 rounded-lg border border-[#087F82]/20 bg-white px-3 py-2.5 sm:mt-3 sm:px-4 sm:py-3">
                        <div className="text-[10px] font-medium text-[#087F82] sm:text-[11px]">
                          Guiding inquiry · {activeBlockName}
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#142D3D] sm:text-xs">
                          {getBlockPrompt(activeBlockName)}
                        </p>
                      </div>
                    </div>

                    {/* Business Application & Deliverables — 2-col on mobile */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-5">
                      <div className="rounded-xl border border-[#142D3D]/10 bg-[#F5F8F6]/60 p-3 sm:p-4">
                        <div className="text-[11px] font-medium text-[#087F82] sm:text-xs">
                          Business application
                        </div>
                        <p className="mt-1 text-[11px] leading-snug text-[#435066] sm:mt-1.5 sm:text-xs sm:leading-relaxed">
                          {canvas.businessApplication}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#142D3D]/10 bg-[#F5F8F6]/60 p-3 sm:p-4">
                        <div className="text-[11px] font-medium text-[#7A612B] sm:text-xs">
                          Expected deliverables
                        </div>
                        <ul className="mt-1 space-y-1 text-[10px] text-[#142D3D] sm:mt-1.5 sm:text-xs">
                          {canvas.deliverables.map((del) => (
                            <li key={del} className="flex items-start gap-1.5 sm:items-center sm:gap-2">
                              <Check strokeWidth={1.5} className="mt-0.5 h-3 w-3 shrink-0 text-[#12A88A] sm:mt-0 sm:h-3.5 sm:w-3.5" />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#087F82]/20 bg-white px-6 py-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-[family-name:var(--font-sora)] text-lg font-medium text-[#142D3D]">
                Explore the 6-stage Idea-to-Execute pipeline
              </h3>
              <p className="mt-1 text-sm text-[#435066]">
                See how concepts move from Ideate and Validate through Execute and Measure.
              </p>
            </div>
            <Link
              href="/corporate-training#idea-to-execute"
              className="eq14-btn-hover inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-transparent bg-[#087F82] hover:border-[#FFCA20] px-4 text-sm font-medium text-white transition-colors hover:bg-[#06686A]"
            >
              <span>Open Idea to Execute</span>
              <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Assess. Design. Deliver. Evaluate. Improve. */}
      <DeliveryMethodologySection
        id="delivery-methodology"
        tone="canvas"
        eyebrow="Engagement methodology"
        description="Select any stage to see how EQ14 moves canvas engagements from diagnostic assessment through sustained improvement."
      />

      {/* Dynamic Published Catalog from Admin API (Google Sheets) */}
      <LiveCatalogBand division="Corporate Canvas" />
    </div>
  );
}
