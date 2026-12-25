"use client";

import { ParallaxLayer } from "@/components/animations/ParallaxLayer";

import React, { useState } from "react";
import { useLiveSiteData } from "@/components/providers/PublicContentProvider";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "./SectionBackdrop";
import { RichText } from "@/components/ui/RichText";

type IdeaToExecuteTone = "canvas" | "training";

const TONE_STYLES = {
  canvas: {
    section: "bg-[#142D3D]",
    eyebrow: "text-[#A7E4D1]",
    sequence: "text-[#C5A66A]",
    stageActive: "border-[#A7E4D1] bg-[#087F82] text-white",
    stageCompleted: "border-[#12A88A]/45 bg-[#19384B] text-white",
    stageIdle:
      "border-white/12 bg-[#102431] text-[#A7E4D1]/75 hover:border-white/25",
    stageNumber: "text-[#C5A66A]",
    detail: "border-white/15 bg-[#102431]",
    stageLabel: "text-[#C5A66A]",
    activitiesLabel: "text-[#A7E4D1]",
    bullet: "bg-[#12A88A]",
    deliverablesLabel: "text-[#C5A66A]",
  },
  training: {
    section: "bg-[#101B33]",
    eyebrow: "text-[#F29A38]",
    sequence: "text-[#93C5FD]",
    stageActive: "border-[#F29A38] bg-[#244F91] text-white",
    stageCompleted: "border-[#367DEB]/45 bg-[#172542] text-white",
    stageIdle:
      "border-white/12 bg-[#0C1526] text-[#93C5FD]/75 hover:border-white/25",
    stageNumber: "text-[#F29A38]",
    detail: "border-white/15 bg-[#0C1526]",
    stageLabel: "text-[#F29A38]",
    activitiesLabel: "text-[#93C5FD]",
    bullet: "bg-[#367DEB]",
    deliverablesLabel: "text-[#F29A38]",
  },
} as const;

interface IdeaToExecuteSectionProps {
  id?: string;
  tone?: IdeaToExecuteTone;
}

export function IdeaToExecuteSection({
  id = "idea-to-execute",
  tone = "canvas",
}: IdeaToExecuteSectionProps) {
  const { corporateCanvasData, ui: uiContent } = useLiveSiteData();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const styles = TONE_STYLES[tone];

  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-20 overflow-hidden py-8 text-white sm:py-10 lg:py-12",
        styles.section
      )}
    >
      <SectionBackdrop theme="idea-to-execute" tone={tone} activeIndex={activeStageIdx} />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <ParallaxLayer speed={-18}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className={cn("flex items-center gap-2 text-[13px] font-medium", styles.eyebrow)}>
              <span
                aria-hidden="true"
                className="eq14-accent-mark"
              />
              <span><RichText text={uiContent.canvasSections.ideaEyebrow} /></span>
            </p>
            <h2 className="eq14-section-title mt-2 text-white">
              {corporateCanvasData.ideaToExecute.programName}:{" "}
              {corporateCanvasData.ideaToExecute.headline}
            </h2>
          </div>
          <span className={cn("text-xs", styles.sequence)}>
            Ideate → Design → Validate → Develop → Execute
          </span>
        </div>
        </ParallaxLayer>

        <ParallaxLayer speed={8}>
        <div
          role="tablist"
          aria-label="Idea to Execute stages"
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
        >
          {corporateCanvasData.ideaToExecute.stages.map((stage, idx) => {
            const active = idx === activeStageIdx;
            const completed = idx <= activeStageIdx;
            return (
              <button
                key={stage.step}
                id={`${id}-tab-${stage.step}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`${id}-panel-${stage.step}`}
                onClick={() => setActiveStageIdx(idx)}
                className={cn(
                  "relative flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]",
                  active
                    ? styles.stageActive
                    : completed
                      ? styles.stageCompleted
                      : styles.stageIdle
                )}
              >
                <span
                  className={cn(
                    "eq14-index-chip eq14-index-chip--sm",
                    !active && "eq14-index-chip--ghost"
                  )}
                >
                  {stage.step}
                </span>
                <span className="mt-1.5 font-[family-name:var(--font-sora)] text-base font-medium">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>
        </ParallaxLayer>

        <ParallaxLayer speed={18} scaleRange={[0.985, 1.01]}>
        {corporateCanvasData.ideaToExecute.stages.map((stage, idx) => {
          const isActive = idx === activeStageIdx;
          return (
            <div
              key={stage.step}
              role="tabpanel"
              id={`${id}-panel-${stage.step}`}
              aria-labelledby={`${id}-tab-${stage.step}`}
              hidden={!isActive}
              className={
                isActive
                  ? cn(
                      "mt-6 grid grid-cols-1 gap-6 rounded-2xl border p-6 transition-opacity duration-200 sm:p-8 lg:grid-cols-12",
                      styles.detail
                    )
                  : "hidden"
              }
            >
              <div className="lg:col-span-5">
                <div className={cn("text-xs font-medium", styles.stageLabel)}>
                  Stage {stage.step} · {stage.title}
                </div>
                <p className="mt-3 text-lg leading-relaxed text-white">
                  {stage.summary}
                </p>
              </div>
              <div className="lg:col-span-3">
                <div
                  className={cn("text-xs font-medium", styles.activitiesLabel)}
                >
                  Key activities
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/90">
                  {stage.activities.map((a) => (
                    <li key={a} className="flex items-center gap-2">
                      <span
                        className={cn("h-1.5 w-1.5 rounded-full", styles.bullet)}
                      />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-2">
                <div
                  className={cn("text-xs font-medium", styles.activitiesLabel)}
                >
                  Strategic tools
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/90">
                  {stage.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-2">
                <div
                  className={cn(
                    "text-xs font-medium",
                    styles.deliverablesLabel
                  )}
                >
                  Deliverables
                </div>
                <ul className="mt-3 space-y-2 text-sm font-medium text-white">
                  {stage.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
        </ParallaxLayer>
      </div>
    </section>
  );
}
