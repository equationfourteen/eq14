"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import { ProgramItem, signaturePrograms } from "@/data/programs";
import { businessPillars } from "@/data/pillars";
import { EQ14_EASE } from "@/lib/animations";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../animations/ScrollReveal";
import { InteractiveCard } from "../animations/InteractiveCard";

function toSentenceName(name: string): string {
  return name.charAt(0) + name.slice(1).toLowerCase();
}

export function FeaturedProgramsSection() {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const displayedPrograms = showAll
    ? signaturePrograms
    : signaturePrograms.filter((p) => p.featured);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProgram(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const getPillarMeta = (pillarId: ProgramItem["pillar"]) =>
    businessPillars.find((p) => p.id === pillarId)!;

  return (
    <section
      id="programs"
      className="scroll-mt-20 bg-[#F4F6F9] py-20 text-[#202A39] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Flagship programs"
            title="Signature EQ14 experiences"
            subtitle="Structured initiatives across organizational assessment, leadership, AI readiness, and venture execution. Unlaunched initiatives are marked as proposed."
          />
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-lg border border-[#101B33]/15 bg-white px-4 text-xs font-medium text-[#101B33] transition-colors duration-150 hover:border-[#101B33]/35 md:self-auto"
          >
            {showAll
              ? "Show featured (6)"
              : `View all ${signaturePrograms.length} programs`}
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {displayedPrograms.map((program, idx) => {
            const pillar = getPillarMeta(program.pillar);
            return (
              <ScrollReveal key={program.slug} delay={(idx % 3) * 0.04}>
                <InteractiveCard
                  onClick={() => setSelectedProgram(program)}
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-2 font-medium text-[#435066]">
                        <span
                          className="h-2 w-2 rounded-[2px]"
                          style={{ backgroundColor: pillar.accentHex }}
                        />
                        {toSentenceName(pillar.name)}
                      </span>
                      <span className="text-[#66748A]">
                        {program.status === "proposed" ? "Proposed program" : "Planned"}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-sora)] text-lg font-medium text-[#101B33]">
                      {program.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#243B60]">
                      {program.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#435066]">
                      {program.overview}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#101B33]/8 pt-4 text-xs font-medium text-[#101B33]">
                    <span>Inspect brief</span>
                    <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-[#66748A]" />
                  </div>
                </InteractiveCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Program Specification Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelectedProgram(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B33]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: EQ14_EASE.executive }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="program-modal-title"
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#101B33]/12 bg-white p-6 shadow-[0_24px_48px_-12px_rgba(16,27,51,0.22)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#101B33]/10 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#66748A]">
                    <span>
                      {selectedProgram.status === "proposed"
                        ? "Proposed program"
                        : "Planned initiative"}
                    </span>
                    <span>·</span>
                    <span>
                      {toSentenceName(getPillarMeta(selectedProgram.pillar).name)} division
                    </span>
                  </div>
                  <h3
                    id="program-modal-title"
                    className="mt-2 font-[family-name:var(--font-sora)] text-2xl font-medium text-[#101B33]"
                  >
                    {selectedProgram.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#435066]">
                    {selectedProgram.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Close program brief"
                  className="rounded-lg border border-[#101B33]/15 p-2 text-[#101B33] transition-colors hover:bg-[#F4F6F9]"
                >
                  <X strokeWidth={1.5} className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6 text-sm text-[#435066]">
                <div>
                  <h4 className="text-xs font-medium text-[#101B33]">
                    Overview and methodology
                  </h4>
                  <p className="mt-2 leading-relaxed">{selectedProgram.overview}</p>
                  <p className="mt-3 rounded-xl border border-[#101B33]/8 bg-[#F4F6F9] px-4 py-3 text-xs text-[#101B33]">
                    <span className="font-medium">Methodology:</span>{" "}
                    {selectedProgram.methodology}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-medium text-[#101B33]">
                      Target audience
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {selectedProgram.targetAudience.map((aud) => (
                        <li key={aud} className="flex items-center gap-2 text-xs">
                          <Check strokeWidth={1.5} className="h-3.5 w-3.5 text-[#168A91]" />
                          <span>{aud}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium text-[#101B33]">
                      Expected deliverables
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {selectedProgram.deliverables.map((del) => (
                        <li key={del} className="flex items-center gap-2 text-xs">
                          <Check strokeWidth={1.5} className="h-3.5 w-3.5 text-[#C28A43]" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-[#101B33]">
                    Key objectives
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {selectedProgram.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2.5 text-xs leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#243B60]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#101B33]/10 pt-5">
                <span className="text-xs text-[#66748A]">
                  Tailor {selectedProgram.name} for your organization
                </span>
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#101B33] px-4 text-xs font-medium text-white transition-colors hover:bg-[#243B60]"
                >
                  <span>Request consultation</span>
                  <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
