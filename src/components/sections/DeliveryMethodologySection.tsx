"use client";

import { ParallaxLayer } from "@/components/animations/ParallaxLayer";

import React, { useState } from "react";
import { useLiveSiteData } from "@/components/providers/PublicContentProvider";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "./SectionBackdrop";
import { RichText } from "@/components/ui/RichText";

type MethodologyTone = "training" | "canvas";

const TONE_STYLES = {
  training: {
    section: "bg-[#244F91]",
    eyebrow: "text-[#FFCA20]",
    stageActive: "border-[#F29A38] bg-white text-[#202A39]",
    stageIdle: "border-white/15 bg-white/6 text-white hover:bg-white/12",
    stageNumberActive: "text-[#F29A38]",
    stageNumberIdle: "text-white/70",
    detail: "border-white/15 bg-[#1B3C70]",
    detailLabel: "text-[#FFCA20]",
    bullet: "bg-[#F29A38]",
    output: "border-white/15 bg-white/10",
  },
  canvas: {
    section: "bg-[#142D3D]",
    eyebrow: "text-[#C5A66A]",
    stageActive: "border-[#C5A66A] bg-[#F5F8F6] text-[#142D3D]",
    stageIdle: "border-white/12 bg-white/6 text-white hover:bg-white/12",
    stageNumberActive: "text-[#C5A66A]",
    stageNumberIdle: "text-white/70",
    detail: "border-white/12 bg-[#0F222E]",
    detailLabel: "text-[#C5A66A]",
    bullet: "bg-[#12A88A]",
    output: "border-white/10 bg-[#102431]",
  },
} as const;

interface DeliveryMethodologySectionProps {
  id?: string;
  tone?: MethodologyTone;
  eyebrow?: string;
  description?: string;
}

export function DeliveryMethodologySection({
  id = "training-methodology",
  tone = "training",
  eyebrow = "Learning methodology",
  description = "Select any stage in the training cycle to inspect how EQ14 ensures classroom learning converts into workplace performance.",
}: DeliveryMethodologySectionProps) {
  const { corporateTrainingData, ui: uiContent } = useLiveSiteData();
  const [activeMethodIdx, setActiveMethodIdx] = useState(0);
  const styles = TONE_STYLES[tone];

  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-20 overflow-hidden py-8 text-white sm:py-10 lg:py-12",
        styles.section
      )}
    >
      <SectionBackdrop theme="methodology" tone={tone} activeIndex={activeMethodIdx} />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <ParallaxLayer speed={-18}>
          <div className="max-w-2xl">
          <p className={cn("flex items-center gap-2 text-[13px] font-medium", styles.eyebrow)}>
            <span
              aria-hidden="true"
              className="eq14-accent-mark"
            />
            <span><RichText text={eyebrow} /></span>
          </p>
          <h2 className="eq14-section-title mt-2 text-white">
            <RichText text={uiContent.trainingSections.methodologyHeading} />
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/80">
            {description}
          </p>
        </div>
        </ParallaxLayer>

        <ParallaxLayer speed={8}>
        <div
          aria-label="Delivery methodology stages"
          className="mt-6 grid grid-cols-2 gap-2 sm:mt-8 sm:grid-cols-5"
        >
          {corporateTrainingData.methodology.map((m, idx) => {
            const active = idx === activeMethodIdx;
            return (
              <button
                key={m.step}
                id={`${id}-tab-${m.step}`}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveMethodIdx(idx)}
                className={cn(
                  "flex min-h-[60px] flex-col items-start rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] last:col-span-2 sm:last:col-span-1",
                  active ? styles.stageActive : styles.stageIdle
                )}
              >
                <span
                  className={cn(
                    "eq14-index-chip eq14-index-chip--sm",
                    !active && "eq14-index-chip--ghost"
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
        </ParallaxLayer>
      </div>
    </section>
  );
}
