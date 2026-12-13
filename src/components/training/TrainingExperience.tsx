"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { corporateTrainingData, corporateTrainingExtendedData } from "@/data/divisions";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { ScrollReveal } from "../animations/ScrollReveal";
import { TrainingSolutionsSections } from "./TrainingSolutionsSections";
import { IdeaToExecuteSection } from "../sections/IdeaToExecuteSection";
import { cn } from "@/lib/utils";

const SKILL_RINGS = [
  { label: "Leadership", accent: "#244F91", pct: 88 },
  { label: "Communication", accent: "#F29A38", pct: 92 },
  { label: "AI & Digital", accent: "#8C78C9", pct: 84 },
];

export function TrainingExperience() {
  const [activeTrackId, setActiveTrackId] = useState<string>(
    corporateTrainingExtendedData.tracks[0].id
  );
  const reducedMotion = useReducedMotion();

  const handleSelectTrack = (id: string) => {
    setActiveTrackId(id);
    document.getElementById("practice-tracks")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="bg-[#F7F8FC] text-[#202A39]">
      {/* 1. Vibrant Human-Centric Training Hero */}
      <section className="texture-training-dots relative flex min-h-svh flex-col justify-center overflow-hidden pt-20 pb-10 sm:pt-24 sm:pb-12 md:min-h-dvh">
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

        <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-[#244F91]/20 bg-white px-2.5 py-1 text-[11px] font-medium text-[#244F91] sm:mb-4 sm:px-3 sm:py-1.5 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFCA20] sm:h-2 sm:w-2" />
              <span>Division 01 · EQ14 Corporate Training</span>
            </div>

            <SplitTextReveal
              as="h1"
              lines={corporateTrainingData.hero.headlineLines}
              immediate
              className="eq14-hero-title text-[#202A39]"
            />

            <p className="mt-3.5 max-w-lg text-xs leading-relaxed text-[#435066] sm:mt-5 sm:text-lg">
              {corporateTrainingData.hero.supportingCopy}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#244F91]/12 pt-5 sm:mt-8 sm:gap-4 sm:pt-6">
              {SKILL_RINGS.map((ring, idx) => (
                <div key={ring.label} className="flex items-center gap-2 sm:gap-3">
                  <svg viewBox="0 0 44 44" className="h-8 w-8 shrink-0 -rotate-90 sm:h-11 sm:w-11">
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
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-semibold text-[#202A39] sm:text-xs">
                      {ring.label}
                    </div>
                    <div className="text-[10px] text-[#66748A] sm:text-[11px]">Core track</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              {corporateTrainingExtendedData.tracks.map((track) => {
                const active = track.id === activeTrackId;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => handleSelectTrack(track.id)}
                    className={cn(
                      "inline-flex h-11 items-center justify-center rounded-lg border px-3 text-[11px] font-medium transition-colors sm:px-5 sm:text-sm",
                      active
                        ? "border-[#244F91] bg-[#244F91] text-white"
                        : "border-[#244F91]/25 bg-white text-[#244F91] hover:border-[#244F91]"
                    )}
                  >
                    <span className="truncate">
                      {track.number}. {track.title}
                    </span>
                  </button>
                );
              })}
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
                  <span
                    aria-hidden="true"
                    className="mx-auto mt-1.5 block h-0.5 w-6 rounded-full bg-[#FFCA20]"
                  />
                  <div className="text-xs text-[#66748A]">Training domains</div>
                </div>
                <div>
                  <div className="eq14-metric-num text-lg font-semibold text-[#F29A38]">
                    06
                  </div>
                  <span
                    aria-hidden="true"
                    className="mx-auto mt-1.5 block h-0.5 w-6 rounded-full bg-[#FFCA20]"
                  />
                  <div className="text-xs text-[#66748A]">Signature cohorts</div>
                </div>
                <div>
                  <div className="eq14-metric-num text-lg font-semibold text-[#8C78C9]">
                    05
                  </div>
                  <span
                    aria-hidden="true"
                    className="mx-auto mt-1.5 block h-0.5 w-6 rounded-full bg-[#FFCA20]"
                  />
                  <div className="text-xs text-[#66748A]">Delivery stages</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrainingSolutionsSections activeTrackId={activeTrackId} />

      {/* 2. 12 Training Service Categories — 2-col grid on mobile */}
      <section className="bg-white py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div>
            <p className="flex items-center gap-2 text-xs font-medium text-[#244F91] sm:text-[13px]">
              <span aria-hidden="true" className="eq14-accent-mark" />
              <span>Training capability directory</span>
            </p>
            <h2 className="eq14-section-title mt-1.5 text-[#202A39] sm:mt-2">
              Twelve specialized corporate training domains
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 sm:mt-10 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-4">
            {corporateTrainingData.categories.map((cat, idx) => {
              const accents = ["#244F91", "#367DEB", "#F29A38", "#8C78C9"];
              const accent = accents[idx % accents.length];
              const pct = 76 + ((idx * 7) % 20);
              return (
                <ScrollReveal key={cat.id} delay={(idx % 4) * 0.03}>
                  <div className="group flex items-center gap-2.5 sm:gap-3">
                    <svg
                      viewBox="0 0 44 44"
                      className="h-9 w-9 shrink-0 -rotate-90 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
                      aria-hidden="true"
                    >
                      <circle
                        cx="22"
                        cy="22"
                        r="17"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="3.5"
                      />
                      <circle
                        cx="22"
                        cy="22"
                        r="17"
                        fill="none"
                        stroke={accent}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray={106.8}
                        strokeDashoffset={106.8 * (1 - pct / 100)}
                      />
                    </svg>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold leading-snug text-[#202A39] sm:text-sm">
                        {cat.title}
                      </div>
                      <div className="mt-0.5 text-[10px] text-[#66748A] sm:text-[11px]">
                        {cat.index} · Core track
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#244F91]/15 bg-[#F7F8FC] px-4 py-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-4 sm:rounded-2xl sm:px-6 sm:py-7">
            <div>
              <h3 className="font-[family-name:var(--font-sora)] text-sm font-medium text-[#202A39] sm:text-lg">
                Ready to review flagship cohorts or scope a custom track?
              </h3>
              <p className="mt-1 text-xs text-[#435066] sm:text-sm">
                Inspect our 6 signature programs, 5-stage learning methodology, and custom scope builder in Programs.
              </p>
            </div>
            <Link
              href="/programs"
              className="eq14-btn-hover inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent bg-[#244F91] hover:border-[#FFCA20] px-4 text-xs font-medium text-white transition-colors hover:bg-[#367DEB] sm:min-h-0 sm:h-10 sm:w-auto sm:text-sm"
            >
              <span>Open Programs &amp; Scope Builder</span>
              <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* EQ14 Idea to Execute: From Concept to Business Reality. */}
      <IdeaToExecuteSection tone="training" />
    </div>
  );
}
