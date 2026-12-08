"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { businessPillars, PillarDefinition, PillarId } from "@/data/pillars";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "../ui/SectionHeader";
import { cn } from "@/lib/utils";

function toSentenceName(name: string): string {
  return name.charAt(0) + name.slice(1).toLowerCase();
}

export function BusinessUniverse() {
  const [selectedId, setSelectedId] = useState<PillarId>("people");
  const reducedMotion = useReducedMotion();

  const selectedPillar: PillarDefinition =
    businessPillars.find((p) => p.id === selectedId) ?? businessPillars[0];

  return (
    <section
      id="ecosystem"
      className="bg-[#101B33] py-20 text-[#F4F6F9] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Business ecosystem"
            title="Four integrated operating pillars"
            subtitle="Explore how capability building, strategy, innovation, and execution work together across EQ14."
            dark
          />
          <p className="max-w-xs text-[13px] leading-relaxed text-[#7F8FA8]">
            Select any pillar card in the quadrant matrix to inspect its division dossier.
          </p>
        </div>

        {/* Interactive 2x2 Quadrant Matrix + Editorial Dossier */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:col-span-7">
            {businessPillars.map((pillar, idx) => {
              const isSelected = selectedId === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedId(pillar.id)}
                  className={cn(
                    "group flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors duration-150 sm:rounded-2xl sm:p-6",
                    isSelected
                      ? "border-white/25 bg-[#172542]"
                      : "border-white/10 bg-[#0B1426] hover:border-white/20 hover:bg-[#13203A]"
                  )}
                  style={{
                    borderTopWidth: "2px",
                    borderTopColor: isSelected ? pillar.accentHex : "rgba(255,255,255,0.1)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] sm:text-xs">
                      <span
                        className="eq14-metric-num font-semibold"
                        style={{ color: pillar.accentHex }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-[#7F8FA8]">
                        {pillar.categories.length} div.
                      </span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-sora)] text-sm font-medium text-white sm:mt-3 sm:text-xl">
                      {toSentenceName(pillar.name)}
                    </h3>
                    <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-[#9FB0CA] sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                      {pillar.shortDescription}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-white/8 pt-2.5 text-[10px] font-medium text-[#D7DEE8] sm:mt-6 sm:pt-3.5 sm:text-xs">
                    <span>{isSelected ? "Active" : "Inspect"}</span>
                    <ArrowRight
                      strokeWidth={1.5}
                      className={cn(
                        "h-3.5 w-3.5 transition-transform sm:h-4 sm:w-4",
                        isSelected ? "translate-x-0.5" : "opacity-60 group-hover:translate-x-0.5"
                      )}
                      style={{ color: pillar.accentHex }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPillar.id}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EQ14_EASE.executive }}
                className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#172542] p-6 sm:p-7"
                style={{
                  borderTopWidth: "2px",
                  borderTopColor: selectedPillar.accentHex,
                }}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#B4C0D3]">
                    <span
                      className="h-2 w-2 rounded-[2px]"
                      style={{ backgroundColor: selectedPillar.accentHex }}
                    />
                    <span>{toSentenceName(selectedPillar.name)} division</span>
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-sora)] text-xl font-medium leading-snug text-white">
                    {selectedPillar.headline}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B4C0D3]">
                    {selectedPillar.overview}
                  </p>

                  <div className="mt-6 divide-y divide-white/8 border-y border-white/8">
                    {selectedPillar.categories.map((cat) => (
                      <div key={cat.code} className="py-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-white">
                            {cat.code}. {cat.title}
                          </span>
                          <span className="eq14-metric-num text-[#7F8FA8]">
                            {cat.items.length} services
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-[#9FB0CA]">
                          <Check strokeWidth={1.5} className="h-3 w-3 shrink-0" style={{ color: selectedPillar.accentHex }} />
                          <span>{cat.items.slice(0, 3).join(" · ")}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={selectedPillar.route}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F4F6F9] px-4 text-sm font-medium text-[#101B33] transition-colors hover:bg-white"
                  >
                    <span>Explore {toSentenceName(selectedPillar.name)}</span>
                    <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex h-10 items-center rounded-lg border border-white/15 px-4 text-sm font-medium text-[#B4C0D3] hover:border-white/30 hover:text-white"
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
