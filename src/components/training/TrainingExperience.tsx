"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { corporateTrainingData, corporateTrainingExtendedData } from "@/data/divisions";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { ScrollReveal } from "../animations/ScrollReveal";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { SlidingMedia, useSlidingMediaState } from "../ui/SlidingMedia";
import { TrainingSolutionsSections } from "./TrainingSolutionsSections";
import { DeliveryMethodologySection } from "../sections/DeliveryMethodologySection";
import { SectionBackdrop } from "../sections/SectionBackdrop";
import { cn } from "@/lib/utils";
import { uiContent } from "@/data/ui";
import { RichText } from "@/components/ui/RichText";
import { useSiteImages } from "@/components/providers/PublicContentProvider";

const SKILL_RINGS = [
  { label: "Leadership", accent: "#244F91", pct: 88 },
  { label: "Communication", accent: "#F29A38", pct: 92 },
  { label: "AI & Digital", accent: "#8C78C9", pct: 84 },
];

export function TrainingExperience() {
  const siteImages = useSiteImages();
  const workshopMedia = useSlidingMediaState(siteImages.trainingWorkshop, 2600);
  const {
    activeIndex: workshopSlideIndex,
    activeSlide: activeWorkshopSlide,
  } = workshopMedia;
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
      <section className="texture-training-dots relative flex min-h-svh flex-col overflow-hidden pt-16 md:min-h-dvh lg:justify-center lg:pt-24 lg:pb-12">
        {/* Mobile-only Backdrop Image + Dark Cinema Fade Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
        >
          <ParallaxLayer fill hero speed={90} scaleRange={[1.04, 1.18]}>
            <SlidingMedia
              src={siteImages.trainingWorkshop}
              slot="trainingWorkshop"
              alt=""
              preload
              fetchPriority="high"
              decoding="sync"
              sizes="100vw"
              variant="slide"
              showIndicators={false}
              className="object-cover object-[55%_center]"
            />
          </ParallaxLayer>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,14,23,0.82) 0%, rgba(10,14,23,0.58) 45%, rgba(10,14,23,0.78) 78%, rgba(10,14,23,0.94) 100%)",
            }}
          />
        </div>

        <SectionBackdrop theme="training-hero" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pt-3 pb-7 sm:px-8 sm:pt-5 sm:pb-10 lg:my-auto lg:block lg:flex-none lg:py-0">
          <div className="flex flex-1 flex-col justify-between lg:overflow-hidden lg:rounded-2xl lg:border lg:border-[#244F91]/18 lg:bg-white lg:shadow-[0_24px_56px_-26px_rgba(16,27,51,0.24)]">
            {/* Desktop Outer Window Frame Bar */}
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center border-b border-[#101B33]/10 bg-[#F7F9FC] px-5 py-3"
            >
              <span className="flex items-center gap-1.5">
                <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57] ring-1 ring-black/10" />
                <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E] ring-1 ring-black/10" />
                <i className="h-2.5 w-2.5 rounded-full bg-[#28C840] ring-1 ring-black/10" />
              </span>
            </div>

            <div
              className="flex flex-1 flex-col justify-between lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-9"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(36, 79, 145, 0.08) 1px, transparent 1.5px)",
                backgroundSize: "22px 22px",
              }}
            >
            <div className="flex flex-1 flex-col justify-between lg:col-span-6 lg:block">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#244F91]/20 bg-white px-3 py-1 text-[11px] font-medium text-[#244F91] shadow-xs sm:px-3.5 sm:py-1.5 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFCA20] ring-2 ring-[#FFCA20]/30 sm:h-2 sm:w-2" />
                  <span><RichText text={uiContent.trainingSections.heroBadge} /></span>
                </div>
              </div>

              <div className="my-auto py-2 lg:my-0 lg:mt-4 lg:py-0">
                <SplitTextReveal
                  as="h1"
                  lines={corporateTrainingData.hero.headlineLines}
                  immediate
                  lineClassName="mt-2 first:mt-0 lg:mt-0"
                  className="font-[family-name:var(--font-sora)] text-[clamp(2.5rem,11vw,3.65rem)] font-medium leading-[1.05] tracking-[-0.028em] text-white lg:text-[clamp(1.75rem,4.1vw,3.7rem)] lg:leading-[1.08] lg:text-[#202A39]"
                />

                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#E2E8F0] sm:text-base lg:mt-5 lg:text-lg lg:text-[#435066]">
                  {corporateTrainingData.hero.supportingCopy}
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:mt-7 lg:block">
                <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#244F91]/15 bg-white/95 p-2.5 shadow-sm sm:gap-3 sm:p-3.5 lg:rounded-2xl lg:border-[#244F91]/12 lg:bg-[#F7F9FC]/90 lg:p-3 lg:shadow-none">
                  {SKILL_RINGS.map((ring, idx) => (
                    <div
                      key={ring.label}
                      className="flex items-center gap-1.5 p-1 sm:gap-2.5 sm:p-1.5"
                    >
                      <div className="relative h-7 w-7 shrink-0 sm:h-10 sm:w-10">
                        <svg viewBox="0 0 44 44" aria-hidden="true" className="h-full w-full -rotate-90">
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
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-[10px] font-semibold leading-tight text-[#202A39] sm:text-xs">
                          {ring.label}
                        </div>
                        <div className="text-[9.5px] text-[#58667B] sm:text-[10.5px]">Core track</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  role="tablist"
                  aria-label="Practice tracks"
                  className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:mt-6"
                >
                  {corporateTrainingExtendedData.tracks.map((track) => {
                    const active = track.id === activeTrackId;
                    return (
                      <button
                        key={track.id}
                        id={`track-tab-${track.id}`}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-controls={`track-panel-${track.id}`}
                        onClick={() => handleSelectTrack(track.id)}
                        className={cn(
                          "inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full border px-5 text-center text-[13px] font-semibold transition-all duration-150 active:scale-[0.96] sm:w-auto sm:text-sm",
                          active
                            ? "border-[#244F91] bg-[#244F91] text-white shadow-[0_8px_20px_-10px_rgba(36,79,145,0.65)] hover:bg-[#1E447E]"
                            : "border-[#244F91]/25 bg-white text-[#244F91] hover:border-[#244F91] hover:bg-[#F7F9FC]"
                        )}
                      >
                        <span>
                          {track.number}. {track.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-[#244F91]/15 bg-white p-2 shadow-[0_18px_44px_-24px_rgba(36,79,145,0.28)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#244F91]/10 bg-[#F7F8FC]">
                  <ParallaxLayer fill speed={44} scaleRange={[1.06, 1.01]}>
                    <SlidingMedia
                      src={siteImages.trainingWorkshop}
                      slot="trainingWorkshop"
                      controller={workshopMedia}
                      alt="Corporate team collaborating during an EQ14 leadership workshop"
                      loading="lazy"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </ParallaxLayer>
                </div>
                {(activeWorkshopSlide?.title || activeWorkshopSlide?.tag) && (
                  <figcaption
                    data-sb-image-slot="trainingWorkshop"
                    className="mt-2 flex min-h-[38px] items-center justify-between gap-3 rounded-xl border border-[#244F91]/10 bg-[#F7F9FC]/90 px-4 py-2 text-xs text-[#435066]"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${workshopSlideIndex}-${activeWorkshopSlide.title || ""}-${activeWorkshopSlide.tag || ""}`}
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -5 }}
                        transition={{ duration: 0.28, ease: EQ14_EASE.executive }}
                        className="flex w-full items-center justify-between gap-3"
                      >
                        <span className="flex min-w-0 items-center gap-2 font-medium text-[#202A39]">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFCA20]" />
                          <span className="truncate">
                            {activeWorkshopSlide.title ? (
                              <RichText text={activeWorkshopSlide.title} />
                            ) : null}
                          </span>
                        </span>
                        {activeWorkshopSlide.tag && (
                          <span className="shrink-0 text-[#58667B]">
                            <RichText text={activeWorkshopSlide.tag} />
                          </span>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </figcaption>
                )}
              </figure>
            </div>
          </div>
          </div>
        </div>
      </section>

      <TrainingSolutionsSections activeTrackId={activeTrackId} />

      {/* 2. 16 Training Service Categories — 2-col grid on mobile */}
      <section className="relative overflow-hidden bg-white py-8 sm:py-10 lg:py-12">
        <SectionBackdrop theme="training-matrix" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <ParallaxLayer speed={-18}>
            <div>
              <p className="flex items-center gap-2 text-xs font-medium text-[#244F91] sm:text-[13px]">
                <span aria-hidden="true" className="eq14-accent-mark" />
                <span><RichText text={uiContent.trainingSections.directoryEyebrow} /></span>
              </p>
              <h2 className="eq14-section-title mt-1.5 text-[#202A39] sm:mt-2">
                <RichText text={uiContent.trainingSections.directoryHeading} />
              </h2>
            </div>
          </ParallaxLayer>

          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 sm:mt-10 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-4">
            {corporateTrainingData.categories.map((cat, idx) => {
              const accents = ["#244F91", "#367DEB", "#F29A38", "#8C78C9"];
              const accent = accents[idx % accents.length];
              const pct = 76 + ((idx * 7) % 20);
              return (
                <ParallaxLayer key={cat.id} speed={idx % 2 === 0 ? 10 : 22}>
                  <ScrollReveal delay={(idx % 4) * 0.03}>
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
                      </div>
                    </div>
                  </ScrollReveal>
                </ParallaxLayer>
              );
            })}
          </div>

          <ParallaxLayer speed={16} scaleRange={[0.985, 1.01]}>
            <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#244F91]/15 bg-[#F7F8FC] px-4 py-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-4 sm:rounded-2xl sm:px-6 sm:py-7">
              <div>
                <h3 className="font-[family-name:var(--font-sora)] text-sm font-medium text-[#202A39] sm:text-lg">
                  <RichText text={uiContent.trainingSections.ctaHeading} />
                </h3>
                <p className="mt-1 text-xs text-[#435066] sm:text-sm">
                  <RichText text={uiContent.trainingSections.ctaDescription} />
                </p>
              </div>
              <Link
                href="/contact?division=training"
                className="eq14-btn-hover inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent bg-[#244F91] hover:border-[#FFCA20] px-4 text-xs font-medium text-white transition-colors hover:bg-[#367DEB] sm:min-h-0 sm:h-10 sm:w-auto sm:text-sm"
              >
                <span><RichText text={uiContent.trainingSections.ctaButtonLabel} /></span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
              </Link>
            </div>
          </ParallaxLayer>
        </div>
      </section>

      {/* Assess. Design. Deliver. Evaluate. Improve. */}
      <DeliveryMethodologySection
        id="delivery-methodology"
        tone="training"
        eyebrow={uiContent.trainingSections.methodologyEyebrow}
        description="Select any stage to see how EQ14 moves corporate training engagements from diagnostic assessment through sustained workplace improvement."
      />
    </div>
  );
}
