"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionBackdrop } from "../sections/SectionBackdrop";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { SlidingMedia, useSlidingMediaState } from "../ui/SlidingMedia";
import { RichText } from "@/components/ui/RichText";
import { useLiveSiteData, useSiteImages } from "@/components/providers/PublicContentProvider";

export function CanvasEventsSections() {
  const siteImages = useSiteImages();
  const { corporateCanvasEventsData, ui: uiContent } = useLiveSiteData();
  const reducedMotion = useReducedMotion();
  const retreatMedia = useSlidingMediaState(siteImages.canvasRetreat, 2400);
  const {
    slides: retreatSlides,
    activeIndex: retreatSlideIndex,
    activeSlide: activeRetreatSlide,
  } = retreatMedia;
  const [activePortfolioId, setActivePortfolioId] = useState<string>(
    corporateCanvasEventsData.portfolio[0].id
  );
  const portfolioRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: portfolioProgress } = useScroll({
    target: portfolioRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(portfolioProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.45,
  });

  const windowY = useTransform(smoothProgress, [0, 1], [28, -28]);
  const windowScale = useTransform(smoothProgress, [0, 0.35, 0.75, 1], [0.97, 1, 1, 0.985]);
  const bgParallaxY = useTransform(smoothProgress, [0, 1], [-46, 46]);
  const leftRailY = useTransform(smoothProgress, [0, 1], [-18, 18]);
  const rightPanelY = useTransform(smoothProgress, [0, 1], [22, -22]);

  // Subtle 3D tilt & pointer spotlight for the active dossier card
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 220, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 220, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${pointerX}% ${pointerY}%, rgba(8, 127, 130, 0.085), transparent 65%)`;

  const handlePanelPointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    pointerX.set(px);
    pointerY.set(py);
    rawTiltY.set(((px - 50) / 50) * 1.6);
    rawTiltX.set(-((py - 50) / 50) * 1.6);
  };

  const handlePanelPointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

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
              <ParallaxLayer speed={-20}>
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
              </ParallaxLayer>
            </div>

            <div className="lg:col-span-6">
              <ParallaxLayer speed={22}>
              <figure className="group/canvas overflow-hidden rounded-2xl border border-[#142D3D]/12 bg-white shadow-[0_14px_34px_-22px_rgba(20,45,61,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#087F82]/35">
                {/* macOS Window Chrome Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#142D3D]/10 bg-[#F5F8F6] px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
                      <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57] ring-1 ring-black/10" />
                      <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E] ring-1 ring-black/10" />
                      <i className="h-2.5 w-2.5 rounded-full bg-[#28C840] ring-1 ring-black/10" />
                    </span>
                    <span className="font-[family-name:var(--font-sora)] text-xs font-semibold text-[#142D3D] sm:text-[13px]">
                      Retreat Canvas
                    </span>
                  </div>

                  <span
                    data-sb-image-slot={
                      retreatSlides.length > 1 || Boolean(activeRetreatSlide?.tag)
                        ? "canvasRetreat"
                        : undefined
                    }
                    className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#087F82]/25 bg-white px-2.5 py-1 text-[10.5px] font-semibold leading-snug text-[#087F82] shadow-[0_1px_2px_rgba(20,45,61,0.06)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A66A] ring-2 ring-[#C5A66A]/35"
                    />
                    <span>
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
                        controller={retreatMedia}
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
                        className="flex min-w-0 flex-1 items-center gap-2 font-medium leading-snug text-[#142D3D]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A66A]" />
                        <span>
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
              </ParallaxLayer>
            </div>
          </div>

          {/* Interactive 5-Category Event & Experience Portfolio with Hyper Motion & Parallax */}
          {(() => {
            const portfolio = corporateCanvasEventsData.portfolio;
            const activeIndex = Math.max(
              0,
              portfolio.findIndex((p) => p.id === activeCategory.id)
            );
            const progressPct =
              portfolio.length > 0 ? ((activeIndex + 1) / portfolio.length) * 100 : 100;

            return (
              <div ref={portfolioRef} className="mt-12 sm:mt-16" style={{ perspective: "1200px" }}>
                <motion.div
                  style={reducedMotion ? undefined : { y: windowY, scale: windowScale }}
                  className="overflow-hidden rounded-2xl border border-[#142D3D]/14 bg-white shadow-[0_24px_60px_-28px_rgba(20,45,61,0.24)] will-change-transform"
                >
                  {/* macOS Window Chrome Header + Spring Ruler Progress Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#142D3D]/10 bg-[#F5F8F6] px-4 py-3 sm:px-6">
                    <div className="flex min-w-0 items-center gap-3">
                      <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
                        <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57] ring-1 ring-black/10" />
                        <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E] ring-1 ring-black/10" />
                        <i className="h-2.5 w-2.5 rounded-full bg-[#28C840] ring-1 ring-black/10" />
                      </span>
                      <span aria-hidden="true" className="hidden h-3.5 w-[1px] bg-[#142D3D]/15 sm:block" />
                      <span className="truncate text-xs font-semibold text-[#087F82] sm:text-[13px]">
                        <RichText text={uiContent.canvasSections.portfolioBanner} />
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="eq14-metric-num text-[11px] font-medium text-[#58667B] sm:text-xs">
                        {String(activeIndex + 1).padStart(2, "0")} —{" "}
                        {String(portfolio.length).padStart(2, "0")} verticals
                      </span>
                      <div
                        aria-hidden="true"
                        className="hidden h-1.5 w-28 overflow-hidden rounded-full bg-[#142D3D]/12 sm:block"
                      >
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-[#087F82] to-[#C5A66A]"
                          animate={{ width: `${progressPct}%` }}
                          transition={{ type: "spring", stiffness: 260, damping: 28 }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Dotted Blueprint Portfolio Workspace with Parallax Depth Layer */}
                  <div className="relative overflow-hidden p-4 sm:p-6 lg:p-8">
                    <motion.div
                      aria-hidden="true"
                      style={
                        reducedMotion
                          ? {
                              backgroundImage:
                                "radial-gradient(circle at 1px 1px, rgba(8, 127, 130, 0.12) 1px, transparent 1.5px)",
                              backgroundSize: "18px 18px",
                            }
                          : {
                              y: bgParallaxY,
                              backgroundImage:
                                "radial-gradient(circle at 1px 1px, rgba(8, 127, 130, 0.13) 1px, transparent 1.5px)",
                              backgroundSize: "18px 18px",
                            }
                      }
                      className="pointer-events-none absolute -inset-y-16 inset-x-0 will-change-transform"
                    />
                    <motion.div
                      aria-hidden="true"
                      style={reducedMotion ? undefined : { y: bgParallaxY }}
                      className="pointer-events-none absolute -top-20 right-[-8%] h-72 w-72 rounded-full bg-[#087F82]/8 blur-3xl"
                    />
                    <motion.div
                      aria-hidden="true"
                      style={reducedMotion ? undefined : { y: leftRailY }}
                      className="pointer-events-none absolute -bottom-24 left-[-6%] h-72 w-72 rounded-full bg-[#FFCA20]/10 blur-3xl"
                    />

                    <div className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-7">
                      {/* Mobile Compact Horizontal Pill Selector */}
                      <div
                        role="tablist"
                        aria-label="Event and experience portfolio verticals (mobile)"
                        className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 lg:hidden"
                      >
                        {portfolio.map((cat) => {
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
                                "inline-flex min-h-[40px] shrink-0 snap-start items-center gap-2 rounded-full border px-3.5 text-left text-[11px] font-semibold transition-all duration-150 active:scale-[0.96]",
                                active
                                  ? "border-[#142D3D] bg-[#142D3D] text-white shadow-xs"
                                  : "border-[#142D3D]/14 bg-white text-[#142D3D]"
                              )}
                            >
                              <span
                                className={cn(
                                  "eq14-metric-num font-bold",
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

                      {/* Desktop 5-Vertical Track Selector (Counter-Parallax + Spring Active Pill) */}
                      <motion.div
                        role="tablist"
                        aria-label="Event and experience portfolio verticals"
                        style={reducedMotion ? undefined : { y: leftRailY }}
                        className="hidden flex-col justify-between gap-2 will-change-transform lg:col-span-5 lg:flex"
                      >
                        {portfolio.map((cat) => {
                          const active = cat.id === activeCategory.id;
                          return (
                            <motion.button
                              key={cat.id}
                              id={`portfolio-tab-${cat.id}`}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              aria-controls={`portfolio-panel-${cat.id}`}
                              onClick={() => setActivePortfolioId(cat.id)}
                              whileHover={reducedMotion || active ? undefined : { x: 4 }}
                              whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                              className={cn(
                                "group relative flex flex-1 cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-colors duration-200",
                                active
                                  ? "border-[#142D3D] text-white"
                                  : "border-[#142D3D]/10 bg-white/95 text-[#142D3D] hover:border-[#087F82]/35 hover:bg-[#F5F8F6]"
                              )}
                            >
                              {active && (
                                <motion.span
                                  layoutId="canvas-portfolio-active-pill"
                                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                  className="absolute inset-0 rounded-xl bg-[#142D3D] shadow-[0_14px_28px_-14px_rgba(20,45,61,0.55)]"
                                />
                              )}

                              <div className="relative z-10 flex min-w-0 items-center gap-3.5">
                                <span
                                  className={cn(
                                    "eq14-metric-num inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors",
                                    active
                                      ? "bg-white/14 text-[#C5A66A]"
                                      : "bg-[#F5F8F6] text-[#087F82] group-hover:bg-white"
                                  )}
                                >
                                  {cat.number}
                                </span>
                                <div className="min-w-0">
                                  <span className="block truncate font-[family-name:var(--font-sora)] text-sm font-medium">
                                    {cat.title}
                                  </span>
                                  <span
                                    className={cn(
                                      "mt-0.5 block text-[11px]",
                                      active ? "text-[#A7E4D1]" : "text-[#58667B]"
                                    )}
                                  >
                                    {cat.items.length} curated formats
                                  </span>
                                </div>
                              </div>

                              <ArrowRight
                                strokeWidth={1.6}
                                className={cn(
                                  "relative z-10 h-4 w-4 shrink-0 transition-transform duration-200",
                                  active
                                    ? "translate-x-0.5 text-[#C5A66A]"
                                    : "text-[#66748A]/55 group-hover:translate-x-1 group-hover:text-[#087F82]"
                                )}
                              />
                            </motion.button>
                          );
                        })}
                      </motion.div>

                      {/* Category Dossiers — Counter-Parallax + 3D Pointer Tilt + Spotlight */}
                      <motion.div
                        style={
                          reducedMotion
                            ? undefined
                            : { y: rightPanelY, rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }
                        }
                        onMouseMove={handlePanelPointerMove}
                        onMouseLeave={handlePanelPointerLeave}
                        className="relative will-change-transform lg:col-span-7"
                      >
                        {portfolio.map((cat) => {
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
                                  ? "relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#142D3D]/12 bg-[#F5F8F6]/95 p-5 shadow-[0_14px_36px_-22px_rgba(20,45,61,0.22)] sm:p-7"
                                  : "hidden"
                              }
                            >
                              {!reducedMotion && (
                                <motion.div
                                  aria-hidden="true"
                                  style={{ background: spotlightBg }}
                                  className="pointer-events-none absolute inset-0"
                                />
                              )}

                              <motion.div
                                key={`${cat.id}-${isActive ? "on" : "off"}`}
                                initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ type: "spring", stiffness: 290, damping: 26 }}
                                className="relative z-10"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#142D3D]/10 pb-3.5 text-[11px] sm:text-xs">
                                  <span className="inline-flex items-center gap-2 rounded-full border border-[#087F82]/25 bg-white px-2.5 py-1 font-semibold text-[#087F82]">
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C5A66A]" />
                                    <span>Category {cat.number}</span>
                                  </span>
                                  <span className="eq14-metric-num rounded-full border border-[#142D3D]/10 bg-white px-2.5 py-1 font-medium text-[#58667B]">
                                    {cat.items.length} curated formats
                                  </span>
                                </div>

                                <h3 className="mt-4 font-[family-name:var(--font-sora)] text-lg font-semibold tracking-tight text-[#142D3D] sm:text-2xl">
                                  {cat.title}
                                </h3>

                                {cat.note && (
                                  <p className="mt-3 rounded-xl border border-[#142D3D]/10 bg-white p-3.5 text-xs leading-relaxed text-[#435066] sm:p-4 sm:text-sm">
                                    {cat.note}
                                  </p>
                                )}

                                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                                  {cat.items.map((item, itemIdx) => (
                                    <motion.div
                                      key={item}
                                      initial={
                                        reducedMotion
                                          ? false
                                          : { opacity: 0, y: 12, scale: 0.94 }
                                      }
                                      animate={{ opacity: 1, y: 0, scale: 1 }}
                                      whileHover={
                                        reducedMotion
                                          ? undefined
                                          : { y: -3, scale: 1.018 }
                                      }
                                      transition={{
                                        type: "spring",
                                        stiffness: 340,
                                        damping: 24,
                                        delay: Math.min(itemIdx * 0.045, 0.24),
                                      }}
                                      className="group/item flex items-center gap-2.5 rounded-xl border border-[#142D3D]/10 bg-white px-3.5 py-3 text-xs leading-snug font-medium text-[#142D3D] shadow-[0_4px_12px_-8px_rgba(20,45,61,0.18)] transition-colors duration-150 hover:border-[#087F82]/45 hover:shadow-[0_12px_24px_-14px_rgba(8,127,130,0.3)] sm:text-[13.5px]"
                                    >
                                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#087F82]/10 text-[#087F82] transition-transform duration-200 group-hover/item:scale-110 group-hover/item:bg-[#087F82] group-hover/item:text-white">
                                        <Check strokeWidth={2} className="h-3 w-3" />
                                      </span>
                                      <span>{item}</span>
                                    </motion.div>
                                  ))}
                                </div>
                              </motion.div>

                              <div className="relative z-10 mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-[#142D3D]/10 pt-4 sm:mt-7 sm:flex-row sm:items-center sm:pt-5">
                                <span className="inline-flex items-center gap-2 text-[11px] font-medium text-[#58667B] sm:text-xs">
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#087F82]" />
                                  <span>India &amp; international execution</span>
                                </span>
                                <Link
                                  href={`/contact?division=events&scope=${encodeURIComponent(cat.title)}`}
                                  className="eq14-btn-hover inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-transparent bg-[#142D3D] px-5 text-xs font-semibold text-white shadow-[0_8px_20px_-10px_rgba(20,45,61,0.6)] transition-all duration-150 hover:border-[#FFCA20] hover:bg-[#087F82] active:scale-[0.96] sm:h-10 sm:min-h-0 sm:w-auto"
                                >
                                  <span>Plan this experience</span>
                                  <ArrowRight strokeWidth={1.6} className="h-4 w-4" />
                                </Link>
                              </div>
                            </div>
                          );
                        })}
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })()}
        </div>
      </section>

    </>
  );
}
