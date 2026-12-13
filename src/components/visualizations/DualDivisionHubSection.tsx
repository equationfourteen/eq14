"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Compass, Layers, Sparkles, Users } from "lucide-react";
import {
  corporateCanvasData,
  corporateTrainingData,
  otherEQ14Capabilities,
} from "@/data/divisions";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "../ui/SectionHeader";
import { cn } from "@/lib/utils";

type FocusKey = "training" | "canvas" | "capabilities";

interface ArchitectureLayer {
  id: FocusKey;
  code: string;
  label: string;
  subtitle: string;
  accent: string;
  secondaryAccent: string;
  description: string;
  metrics: Array<{ value: string; label: string }>;
  items: Array<{ title: string; detail: string }>;
  ctaLabel: string;
  ctaHref: string;
}

const LAYERS: ArchitectureLayer[] = [
  {
    id: "training",
    code: "01",
    label: "EQ14 Corporate Training",
    subtitle: "People · Skills · Leadership · Performance",
    accent: "#367DEB",
    secondaryAccent: "#F29A38",
    description:
      "Human-centric workforce learning engineered to strengthen leadership judgment, communication clarity, B2B sales rigor, and practical AI readiness.",
    metrics: [
      { value: "12", label: "Training domains" },
      { value: "06", label: "Flagship cohorts" },
      { value: "05", label: "Delivery stages" },
    ],
    items: corporateTrainingData.categories.slice(0, 4).map((c) => ({
      title: c.title,
      detail: c.focus,
    })),
    ctaLabel: "Open Corporate Training",
    ctaHref: "/corporate-training",
  },
  {
    id: "canvas",
    code: "02",
    label: "EQ14 Corporate Canvas",
    subtitle: "Ideas · Strategy · Innovation · Execution",
    accent: "#12A88A",
    secondaryAccent: "#C5A66A",
    description:
      "Structured business modeling and execution frameworks guiding founders, executives, and product teams from validated concepts to measurable delivery.",
    metrics: [
      { value: "12", label: "Strategy canvases" },
      { value: "06", label: "Execution gates" },
      { value: "07", label: "Advisory offerings" },
    ],
    items: corporateCanvasData.canvases.slice(0, 4).map((c) => ({
      title: c.name,
      detail: c.purpose,
    })),
    ctaLabel: "Open Corporate Canvas",
    ctaHref: "/corporate-canvas",
  },
  {
    id: "capabilities",
    code: "03",
    label: "Supporting EQ14 Capabilities",
    subtitle: "Consulting · Events · FutureLab · Intelligence",
    accent: "#B99A62",
    secondaryAccent: "#38BBD0",
    description:
      "Cross-cutting advisory, executive summits, FutureLab technology research, and Business Intelligence dashboards supporting both divisions.",
    metrics: [
      { value: "04", label: "Core practices" },
      { value: "10", label: "Target sectors" },
      { value: "01", label: "Unified standard" },
    ],
    items: otherEQ14Capabilities.map((c) => ({
      title: c.title,
      detail: c.summary,
    })),
    ctaLabel: "Explore Events & Experiences",
    ctaHref: "/events",
  },
];

export function DualDivisionHubSection() {
  const [activeId, setActiveId] = useState<FocusKey>("training");
  const reducedMotion = useReducedMotion();

  const activeLayer = LAYERS.find((l) => l.id === activeId) ?? LAYERS[0];

  const getIcon = (id: FocusKey) => {
    if (id === "training") return <Users strokeWidth={1.5} className="h-4 w-4" />;
    if (id === "canvas") return <Compass strokeWidth={1.5} className="h-4 w-4" />;
    return <Layers strokeWidth={1.5} className="h-4 w-4" />;
  };

  return (
    <section
      id="ecosystem"
      className="scroll-mt-20 bg-[#101B33] py-14 text-[#F4F6F9] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Brand architecture"
            title="Two independent divisions connected by one parent standard"
            subtitle="People development and strategic business design operate as dedicated specializations under the EQ14 architecture."
            dark
          />
          <p className="max-w-xs text-[13px] leading-relaxed text-[#7F8FA8]">
            Select any architectural tier below to inspect its scope, metrics, and core offerings.
          </p>
        </div>

        {/* Interactive Architectural Stack & Live Dossier Console */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: 3-Tier Interactive Architectural Stack (replaces node map) */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0B1426] p-4 sm:p-6 lg:col-span-6">
            {/* Unifying Parent Roof */}
            <div className="flex items-center justify-between rounded-xl border border-white/12 bg-[#14223D] px-4 py-3.5">
              <div>
                <div className="text-xs font-medium text-[#38BBD0]">
                  Parent Brand Architecture
                </div>
                <div className="mt-0.5 font-[family-name:var(--font-sora)] text-base font-medium text-white">
                  EQ14 · Empower. Evolve. Execute.
                </div>
              </div>
              <span className="eq14-metric-num rounded-md border border-white/15 bg-[#101B33] px-2.5 py-1 text-[11px] font-medium text-[#B4C0D3]">
                Core
              </span>
            </div>

            {/* Interactive Tiers */}
            <div className="flex flex-1 flex-col justify-center gap-3">
              {LAYERS.map((layer) => {
                const isSelected = layer.id === activeId;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveId(layer.id)}
                    className={cn(
                      "group relative flex w-full flex-col gap-3 rounded-xl border p-4 text-left transition-colors duration-150 sm:p-5",
                      isSelected
                        ? "border-white/25 bg-[#172542]"
                        : "border-white/8 bg-[#101B33]/75 hover:border-white/18 hover:bg-[#14223D]"
                    )}
                  >
                    {/* Left Vertical Accent Indicator */}
                    <span
                      className="absolute top-3 bottom-3 left-0 w-[3px] rounded-r-full transition-opacity"
                      style={{
                        backgroundColor: layer.accent,
                        opacity: isSelected ? 1 : 0.3,
                      }}
                    />

                    <div className="flex items-center justify-between gap-3 pl-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0B1426]"
                          style={{ color: layer.accent }}
                        >
                          {getIcon(layer.id)}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="eq14-metric-num text-xs text-[#7F8FA8]">
                              {layer.code}
                            </span>
                            <span className="font-[family-name:var(--font-sora)] text-base font-medium text-white">
                              {layer.label}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs text-[#9FB0CA]">
                            {layer.subtitle}
                          </div>
                        </div>
                      </div>

                      <ArrowRight
                        strokeWidth={1.5}
                        className={cn(
                          "h-4 w-4 shrink-0 transition-transform duration-150",
                          isSelected
                            ? "translate-x-0.5 text-white"
                            : "text-[#7F8FA8] group-hover:translate-x-0.5"
                        )}
                      />
                    </div>

                    {/* Mini Inline Metric Strip */}
                    <div className="grid grid-cols-3 gap-2 border-t border-white/8 pt-3 pl-2">
                      {layer.metrics.map((m) => (
                        <div key={m.label}>
                          <div
                            className="eq14-metric-num text-sm font-semibold"
                            style={{ color: isSelected ? layer.secondaryAccent : "#D7DEE8" }}
                          >
                            {m.value}
                          </div>
                          <div className="text-[11px] text-[#7F8FA8]">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Architecture Dossier */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLayer.id}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EQ14_EASE.executive }}
                className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#172542] p-4 sm:rounded-2xl sm:p-8"
                style={{ borderTopWidth: "2px", borderTopColor: activeLayer.accent }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[11px] font-medium text-[#B4C0D3] sm:text-xs">
                      <span
                        className="h-2 w-2 rounded-[2px]"
                        style={{ backgroundColor: activeLayer.accent }}
                      />
                      <span>Architecture tier {activeLayer.code}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#7F8FA8] sm:text-xs">
                      <Sparkles strokeWidth={1.5} className="h-3.5 w-3.5" style={{ color: activeLayer.secondaryAccent }} />
                      <span>Active blueprint</span>
                    </span>
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-sora)] text-lg font-medium text-white sm:mt-4 sm:text-2xl">
                    {activeLayer.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B4C0D3] sm:mt-3 sm:text-sm">
                    {activeLayer.description}
                  </p>

                  {/* Structured 2x2 Capability Preview Grid — 2-col on mobile */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-3">
                    {activeLayer.items.map((item, idx) => (
                      <div
                        key={item.title}
                        className="rounded-lg border border-white/10 bg-[#0B1426]/75 p-3 sm:rounded-xl sm:p-4"
                      >
                        <div className="flex items-center justify-between text-[10px] text-[#7F8FA8] sm:text-[11px]">
                          <span className="eq14-metric-num" style={{ color: activeLayer.secondaryAccent }}>
                            0{idx + 1}
                          </span>
                        </div>
                        <div className="mt-1 font-[family-name:var(--font-sora)] text-xs font-medium text-white sm:mt-1.5 sm:text-sm">
                          {item.title}
                        </div>
                        <p className="mt-1 line-clamp-3 text-[10px] leading-snug text-[#9FB0CA] sm:line-clamp-none sm:text-xs sm:leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
                  <Link
                    href={activeLayer.ctaHref}
                    className="eq14-btn-hover inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-transparent bg-[#F4F6F9] hover:border-[#FFCA20] px-4 text-sm font-medium text-[#101B33] transition-colors hover:bg-white sm:min-h-0 sm:h-10 sm:w-auto"
                  >
                    <span>{activeLayer.ctaLabel}</span>
                    <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="eq14-btn-hover inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-white/15 px-4 text-sm font-medium text-[#B4C0D3] hover:border-[#FFCA20] transition-colors hover:text-white sm:min-h-0 sm:h-10 sm:w-auto"
                  >
                    Inquire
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
