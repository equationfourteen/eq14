"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { corporateCanvasEventsData } from "@/data/divisions";
import { cn } from "@/lib/utils";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionBackdrop } from "../sections/SectionBackdrop";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { SlidingMedia, useSlidingMediaState } from "../ui/SlidingMedia";
import { uiContent } from "@/data/ui";
import { RichText } from "@/components/ui/RichText";
import { useSiteImages } from "@/components/providers/PublicContentProvider";

export function CanvasEventsSections() {
  const siteImages = useSiteImages();
  const reducedMotion = useReducedMotion();
  const {
    slides: retreatSlides,
    activeIndex: retreatSlideIndex,
    activeSlide: activeRetreatSlide,
    setActiveIndex: setRetreatSlideIndex,
  } = useSlidingMediaState(siteImages.canvasRetreat, 2600);
  const [activePortfolioId, setActivePortfolioId] = useState<string>(
    corporateCanvasEventsData.portfolio[0].id
  );

  const activeCategory =
    corporateCanvasEventsData.portfolio.find(
      (p) => p.id === activePortfolioId
    ) ?? corporateCanvasEventsData.portfolio[0];

  return (
    <>
      {/* 1. Corporate Canvas Editorial Overview + Retreat Spotlight + 5-Category Portfolio */}
      <section
        id="events-portfolio"
        className="relative scroll-mt-20 overflow-hidden bg-white py-8 text-[#202A39] sm:py-10 lg:py-12"
      >
        <SectionBackdrop theme="canvas-events" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          {/* Editorial Opening Split: Copy Left + Architectural Retreat Scene Right */}
          <div className="grid grid-cols-1 items-center gap-6 border-b border-[#142D3D]/10 pb-8 sm:gap-10 sm:pb-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#087F82] sm:text-[13px]">
                <span className="h-[1px] w-4 bg-[#FFCA20]" />
                <span><RichText text={uiContent.canvasSections.eyebrow} /></span>
              </div>
              <h2 className="eq14-section-title mt-2.5 text-[#142D3D] sm:mt-3">
                {corporateCanvasEventsData.heading}
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#435066] sm:mt-4 sm:text-base">
                {corporateCanvasEventsData.intro}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#435066] sm:mt-3 sm:text-[15px]">
                {corporateCanvasEventsData.subIntro}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#142D3D]/10 pt-5 sm:gap-6">
                {[
                  {
                    label: "India & Global",
                    detail: "Delivery footprint",
                    accent: "#087F82",
                  },
                  {
                    label: "End-to-End",
                    detail: "Full accountability",
                    accent: "#FFCA20",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-2 sm:gap-3"
                  >
                    <svg
                      viewBox="0 0 44 44"
                      aria-hidden="true"
                      className="h-8 w-8 shrink-0 -rotate-90 sm:h-11 sm:w-11"
                    >
                      <circle
                        cx="22"
                        cy="22"
                        r="17"
                        fill="none"
                        stroke="#DDE5E3"
                        strokeWidth="3.5"
                      />
                      <circle
                        cx="22"
                        cy="22"
                        r="17"
                        fill="none"
                        stroke={stat.accent}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray="106.8"
                        strokeDashoffset="10"
                      />
                    </svg>
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-semibold text-[#142D3D] sm:text-xs">
                        {stat.label}
                      </div>
                      <div className="text-[10px] text-[#58667B] sm:text-[11px]">
                        {stat.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="group/canvas overflow-hidden rounded-2xl border border-[#142D3D]/12 bg-white shadow-[0_14px_34px_-22px_rgba(20,45,61,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#087F82]/35">
                {/* macOS Window Chrome Header */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-[#142D3D]/10 bg-[#F5F8F6] px-4 py-3 sm:px-5">
                  <span aria-hidden="true" className="flex items-center gap-1.5">
                    <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57] ring-1 ring-black/10" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E] ring-1 ring-black/10" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#28C840] ring-1 ring-black/10" />
                  </span>

                  <span className="truncate text-center font-[family-name:var(--font-sora)] text-xs font-semibold text-[#142D3D] sm:text-[13px]">
                    Retreat Canvas
                  </span>

                  <span
                    data-sb-image-slot={
                      retreatSlides.length > 1 || Boolean(activeRetreatSlide?.tag)
                        ? "canvasRetreat"
                        : undefined
                    }
                    className="inline-flex items-center gap-1.5 justify-self-end whitespace-nowrap rounded-full border border-[#087F82]/25 bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#087F82] shadow-[0_1px_2px_rgba(20,45,61,0.06)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#C5A66A] ring-2 ring-[#C5A66A]/35"
                    />
                    <span className="max-w-[140px] truncate">
                      <RichText
                        text={activeRetreatSlide?.tag || uiContent.canvasSections.retreatTag}
                      />
                    </span>
                  </span>
                </div>

                {/* Dotted Blueprint Canvas Framing the Photo Slider */}
                <div
                  className="bg-white p-2.5 sm:p-3.5"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, rgba(8, 127, 130, 0.14) 1px, transparent 1.5px)",
                    backgroundSize: "18px 18px",
                  }}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#142D3D]/10 bg-[#F5F8F6] shadow-[0_6px_18px_-12px_rgba(20,45,61,0.2)]">
                    <ParallaxLayer fill speed={44} scaleRange={[1.06, 1.01]}>
                      <SlidingMedia
                        src={siteImages.canvasRetreat}
                        slot="canvasRetreat"
                        activeIndex={retreatSlideIndex}
                        onIndexChange={setRetreatSlideIndex}
                        alt="Sunlit coastal architectural retreat courtyard and executive planning pavilion"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </ParallaxLayer>
                  </div>

                  <figcaption
                    data-sb-image-slot={
                      retreatSlides.length > 1 ||
                      Boolean(activeRetreatSlide?.title || activeRetreatSlide?.tag)
                        ? "canvasRetreat"
                        : undefined
                    }
                    className="mt-2.5 flex min-h-[38px] items-center justify-between gap-3 rounded-xl border border-[#142D3D]/10 bg-[#F5F8F6]/90 px-3.5 py-2 text-[11px] text-[#435066] sm:mt-3 sm:px-4 sm:py-2.5 sm:text-xs"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${retreatSlideIndex}-${activeRetreatSlide?.title || "default"}`}
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.28, ease: EQ14_EASE.executive }}
                        className="flex min-w-0 flex-1 items-center gap-2 font-medium text-[#142D3D]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A66A]" />
                        <span className="truncate">
                          <RichText
                            text={activeRetreatSlide?.title || uiContent.canvasSections.retreatCaption}
                          />
                        </span>
                      </motion.div>
                    </AnimatePresence>

                    <div className="flex shrink-0 items-center gap-2.5">
                      {retreatSlides.length > 1 && (
                        <span className="eq14-metric-num rounded-md border border-[#142D3D]/12 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#58667B]">
                          {String(retreatSlideIndex + 1).padStart(2, "0")}/
                          {String(retreatSlides.length).padStart(2, "0")}
                        </span>
                      )}
                      <Link
                        href="/contact?intent=event#contact-forms"
                        className="inline-flex items-center gap-1 font-semibold text-[#087F82] hover:underline"
                      >
                        <span>Plan Retreat</span>
                        <ArrowRight strokeWidth={1.75} className="h-3 w-3" />
                      </Link>
                    </div>
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>

          {/* Interactive 5-Category Event & Experience Portfolio */}
          <div className="mt-10 sm:mt-14">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-medium text-[#087F82] sm:text-[13px]">
                <RichText text={uiContent.canvasSections.portfolioBanner} />
              </span>
              <span className="eq14-metric-num text-[11px] text-[#58667B] sm:text-xs">
                01 — 05 verticals
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
              {/* Mobile Compact Horizontal Pill Selector */}
              <div
                role="tablist"
                aria-label="Event and experience portfolio verticals (mobile)"
                className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 lg:hidden"
              >
                {corporateCanvasEventsData.portfolio.map((cat) => {
                  const active = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      id={`portfolio-mobile-tab-${cat.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={`portfolio-panel-${cat.id}`}
                      onClick={() => setActivePortfolioId(cat.id)}
                      className={cn(
                        "inline-flex min-h-[42px] shrink-0 snap-start items-center gap-2 rounded-xl border px-3 text-left text-[11px] font-medium transition-colors duration-150",
                        active
                          ? "border-[#142D3D] bg-[#142D3D] text-white"
                          : "border-[#142D3D]/12 bg-[#F5F8F6] text-[#142D3D]"
                      )}
                    >
                      <span
                        className={cn(
                          "eq14-metric-num font-semibold",
                          active ? "text-[#C5A66A]" : "text-[#087F82]"
                        )}
                      >
                        {cat.number}
                      </span>
                      <span className="whitespace-nowrap">{cat.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop 5-Category Ledger */}
              <div
                role="tablist"
                aria-label="Event and experience portfolio verticals"
                className="hidden divide-y divide-[#142D3D]/10 overflow-hidden rounded-2xl border border-[#142D3D]/10 bg-white lg:col-span-5 lg:block"
              >
                {corporateCanvasEventsData.portfolio.map((cat) => {
                  const active = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      id={`portfolio-tab-${cat.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={`portfolio-panel-${cat.id}`}
                      onClick={() => setActivePortfolioId(cat.id)}
                      className={cn(
                        "group flex min-h-[60px] w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors duration-150",
                        active
                          ? "bg-[#142D3D] text-white"
                          : "bg-white text-[#142D3D] hover:bg-[#F5F8F6]"
                      )}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={cn(
                            "eq14-metric-num text-xs font-medium",
                            active ? "text-[#C5A66A]" : "text-[#087F82]"
                          )}
                        >
                          {cat.number}
                        </span>
                        <span className="font-[family-name:var(--font-sora)] text-sm font-medium">
                          {cat.title}
                        </span>
                      </div>
                      <ArrowRight
                        strokeWidth={1.5}
                        className={cn(
                          "h-4 w-4 shrink-0 transition-transform",
                          active
                            ? "text-[#C5A66A]"
                            : "text-[#66748A]/50 group-hover:translate-x-0.5"
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Category Dossiers — all 5 rendered in static HTML */}
              {corporateCanvasEventsData.portfolio.map((cat) => {
                const isActive = cat.id === activeCategory.id;
                return (
                  <div
                    key={cat.id}
                    role="tabpanel"
                    id={`portfolio-panel-${cat.id}`}
                    aria-labelledby={`portfolio-tab-${cat.id}`}
                    hidden={!isActive}
                    className={
                      isActive
                        ? "flex flex-col justify-between rounded-xl border border-[#142D3D]/10 bg-[#F5F8F6] p-4 transition-opacity duration-200 sm:rounded-2xl sm:p-8 lg:col-span-7"
                        : "hidden"
                    }
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#142D3D]/8 pb-3 text-[11px] sm:pb-4 sm:text-xs">
                        <span className="font-medium text-[#087F82]">
                          Category {cat.number}
                        </span>
                        <span className="eq14-metric-num text-[#58667B]">
                          {cat.items.length} curated formats
                        </span>
                      </div>

                      <h3 className="mt-3 font-[family-name:var(--font-sora)] text-lg font-medium text-[#142D3D] sm:mt-4 sm:text-2xl">
                        {cat.title}
                      </h3>

                      {cat.note && (
                        <p className="mt-3 rounded-xl border border-[#142D3D]/10 bg-white p-3.5 text-xs leading-relaxed text-[#435066] sm:p-4 sm:text-sm">
                          {cat.note}
                        </p>
                      )}

                      <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
                        {cat.items.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2 rounded-lg border border-[#142D3D]/8 bg-white px-3 py-2.5 text-[11px] leading-snug text-[#142D3D] sm:gap-2.5 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
                          >
                            <Check
                              strokeWidth={1.5}
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#087F82] sm:h-4 sm:w-4"
                            />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-[#142D3D]/10 pt-4 sm:mt-8 sm:flex-row sm:items-center sm:pt-5">
                      <span className="text-[11px] text-[#58667B] sm:text-xs">
                        India &amp; international execution
                      </span>
                      <Link
                        href={`/contact?division=events&scope=${encodeURIComponent(cat.title)}`}
                        className="eq14-btn-hover inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-transparent bg-[#142D3D] hover:border-[#FFCA20] px-4 text-xs font-medium text-white transition-colors hover:bg-[#087F82] sm:min-h-0 sm:h-10 sm:w-auto"
                      >
                        <span>Plan this experience</span>
                        <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
