"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { corporateTrainingData } from "@/data/divisions";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type MethodologyTone = "training" | "canvas";

const TONE_STYLES = {
  training: {
    section: "bg-[#244F91]",
    eyebrow: "text-[#F29A38]",
    stageActive: "border-[#F29A38] bg-white text-[#202A39]",
    stageIdle: "border-white/15 bg-white/6 text-white hover:bg-white/12",
    stageNumberActive: "text-[#F29A38]",
    stageNumberIdle: "text-white/70",
    detail: "border-white/15 bg-[#1B3C70]",
    detailLabel: "text-[#F29A38]",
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
  const [activeMethodIdx, setActiveMethodIdx] = useState(0);
  const reducedMotion = useReducedMotion();
  const styles = TONE_STYLES[tone];
  const activeMethod = corporateTrainingData.methodology[activeMethodIdx];

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-14 text-white sm:py-20 lg:py-24",
        styles.section
      )}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className={cn("flex items-center gap-2 text-[13px] font-medium", styles.eyebrow)}>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-[1px] bg-[#FFCA20]"
            />
            <span>{eyebrow}</span>
          </p>
          <h2 className="eq14-section-title mt-2 text-white">
            Assess. Design. Deliver. Evaluate. Improve.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/80">
            {description}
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
                  active ? styles.stageActive : styles.stageIdle
                )}
              >
                <span
                  className={cn(
                    "eq14-metric-num text-xs font-semibold",
                    active ? styles.stageNumberActive : styles.stageNumberIdle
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
            className={cn(
              "mt-6 grid grid-cols-1 gap-6 rounded-2xl border p-6 sm:p-8 lg:grid-cols-12",
              styles.detail
            )}
          >
            <div className="lg:col-span-6">
              <div className={cn("text-xs font-medium", styles.detailLabel)}>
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
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        styles.bullet
                      )}
                    />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <div className="text-xs font-medium text-white/70">
                Primary output
              </div>
              <div
                className={cn(
                  "mt-3 rounded-xl border p-4 text-sm font-medium text-white",
                  styles.output
                )}
              >
                {activeMethod.deliverable}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
