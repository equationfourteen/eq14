"use client";

import React, { useEffect, useId, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  normalizeImageSlides,
  type SiteImageSlide,
  type SiteImageValue,
} from "@/lib/siteBuilderMerge";
import { resolvePublicMediaUrl } from "@/components/providers/PublicContentProvider";
import { cn } from "@/lib/utils";

export interface ResolvedMediaSlide extends SiteImageSlide {
  resolvedUrl: string;
}

export type ExposePhase = "focused" | "overview" | "hopping";

/**
 * Shared auto-advance hook supporting macOS Mission Control / Exposé
 * choreography (zoom out to show all open windows -> glide focus to next
 * window -> expand selected window into full frame).
 */
export function useSlidingMediaState(src: SiteImageValue, intervalMs = 2600) {
  const reducedMotion = useReducedMotion();
  const slides = useMemo<ResolvedMediaSlide[]>(
    () =>
      normalizeImageSlides(src)
        .map((slide) => ({
          ...slide,
          resolvedUrl: resolvePublicMediaUrl(slide.url),
        }))
        .filter((slide) => Boolean(slide.resolvedUrl)),
    [src]
  );

  const [rawIndex, setRawIndex] = useState(0);
  const [phase, setPhase] = useState<ExposePhase>("focused");
  const [manualTick, setManualTick] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    if (reducedMotion) {
      const timer = window.setInterval(() => {
        setRawIndex((prev) => (prev + 1) % slides.length);
      }, intervalMs);
      return () => window.clearInterval(timer);
    }

    let t1 = 0;
    let t2 = 0;
    let t3 = 0;
    let cancelled = false;

    const scheduleCycle = () => {
      t1 = window.setTimeout(() => {
        if (cancelled) return;
        setPhase("overview");
        t2 = window.setTimeout(() => {
          if (cancelled) return;
          setPhase("hopping");
          t3 = window.setTimeout(() => {
            if (cancelled) return;
            setRawIndex((prev) => (prev + 1) % slides.length);
            setPhase("focused");
            scheduleCycle();
          }, 680);
        }, 520);
      }, intervalMs);
    };

    scheduleCycle();

    return () => {
      cancelled = true;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [slides.length, intervalMs, reducedMotion, manualTick]);

  const activeIndex = slides.length > 0 ? rawIndex % slides.length : 0;
  const effectivePhase: ExposePhase =
    slides.length <= 1 || reducedMotion ? "focused" : phase;
  const highlightedIndex =
    effectivePhase === "hopping" && slides.length > 1
      ? (activeIndex + 1) % slides.length
      : activeIndex;
  const activeSlide = slides[activeIndex];

  const selectIndex = (idx: number) => {
    setPhase("focused");
    setRawIndex(idx);
    setManualTick((prev) => prev + 1);
  };

  return {
    slides,
    activeIndex,
    highlightedIndex,
    phase: effectivePhase,
    activeSlide,
    setActiveIndex: selectIndex,
  };
}

export type SlidingMediaController = ReturnType<typeof useSlidingMediaState>;

interface SlidingMediaProps {
  src: SiteImageValue;
  alt: string;
  slot?: string;
  sizes?: string;
  className?: string;
  wrapperClassName?: string;
  preload?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  loading?: "eager" | "lazy";
  decoding?: "sync" | "async" | "auto";
  intervalMs?: number;
  variant?: "expose" | "slide";
  showIndicators?: boolean;
  interactiveIndicators?: boolean;
  controller?: SlidingMediaController;
}

function getExposeGridClass(count: number): string {
  if (count <= 2) return "grid-cols-2 max-w-[360px]";
  if (count === 3) return "grid-cols-3 max-w-[460px]";
  if (count === 4) return "grid-cols-4";
  if (count <= 6) return "grid-cols-3 max-w-[440px]";
  if (count <= 8) return "grid-cols-4";
  return "grid-cols-4 sm:grid-cols-5";
}

/**
 * Renders a responsive `<Image fill>` or, when 2+ slides are configured,
 * a macOS Mission Control / Exposé switcher showing all open photo windows
 * before expanding into the next slide.
 */
export function SlidingMedia({
  src,
  alt,
  slot,
  sizes = "100vw",
  className = "object-cover",
  wrapperClassName,
  preload,
  fetchPriority,
  loading,
  decoding,
  intervalMs = 2600,
  variant = "expose",
  showIndicators = true,
  interactiveIndicators = true,
  controller,
}: SlidingMediaProps) {
  const reducedMotion = useReducedMotion();
  const instanceId = useId();
  const internal = useSlidingMediaState(controller ? "" : src, intervalMs);
  const activeState = controller ?? internal;

  const slides = activeState.slides;
  if (slides.length === 0) return null;

  const safeIndex = activeState.activeIndex;
  const phase = activeState.phase;
  const highlightedIndex = activeState.highlightedIndex;
  const activeSlide = slides[safeIndex];
  const selectIndex = (idx: number) => activeState.setActiveIndex(idx);

  const slideAlt = activeSlide.title || alt;

  if (slides.length === 1) {
    return (
      <div
        data-sb-image-slot={slot}
        className={cn("relative h-full w-full overflow-hidden", wrapperClassName)}
      >
        <Image
          src={activeSlide.resolvedUrl}
          alt={slideAlt}
          fill
          preload={preload}
          fetchPriority={fetchPriority}
          loading={loading}
          decoding={decoding}
          sizes={sizes}
          className={className}
        />
      </div>
    );
  }

  // Hero backdrop / compact slide fallback
  if (variant === "slide") {
    return (
      <div
        data-sb-image-slot={slot}
        className={cn("relative h-full w-full overflow-hidden", wrapperClassName)}
      >
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={`${safeIndex}-${activeSlide.resolvedUrl}`}
            initial={reducedMotion ? { opacity: 0 } : { x: "100%", opacity: 0.9 }}
            animate={reducedMotion ? { opacity: 1 } : { x: "0%", opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { x: "-28%", opacity: 0 }}
            transition={
              reducedMotion
                ? { duration: 0.25, ease: "linear" }
                : { duration: 0.72, ease: EQ14_EASE.executive }
            }
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={activeSlide.resolvedUrl}
              alt={`${slideAlt} (${safeIndex + 1} of ${slides.length})`}
              fill
              preload={preload && safeIndex === 0}
              fetchPriority={safeIndex === 0 ? fetchPriority : undefined}
              loading={safeIndex === 0 ? loading : "eager"}
              decoding={decoding}
              sizes={sizes}
              className={className}
            />
          </motion.div>
        </AnimatePresence>

        {showIndicators && (
          <div
            aria-label="Slide progress"
            className="pointer-events-auto absolute right-3 bottom-3 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#101B33]/55 px-2.5 py-1.5 backdrop-blur-sm"
          >
            {slides.map((slide, idx) => {
              const active = idx === safeIndex;
              const dotClass = cn(
                "h-1.5 rounded-full transition-all duration-300",
                active ? "w-4 bg-[#FFCA20]" : "w-1.5 bg-white/55 hover:bg-white/90"
              );
              return interactiveIndicators ? (
                <button
                  key={`${idx}-${slide.resolvedUrl}`}
                  type="button"
                  aria-label={`Show slide ${idx + 1} of ${slides.length}`}
                  aria-current={active ? "true" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    selectIndex(idx);
                  }}
                  className={dotClass}
                />
              ) : (
                <span key={`${idx}-${slide.resolvedUrl}`} className={dotClass} />
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const isExposeActive = phase !== "focused" && !reducedMotion;
  const highlightedSlide = slides[highlightedIndex];
  const gridClass = getExposeGridClass(slides.length);

  return (
    <div
      data-sb-image-slot={slot}
      className={cn("relative h-full w-full overflow-hidden bg-[#0B1220]", wrapperClassName)}
    >
      {/* Focused Full-Frame Photo Layer (zooms smoothly out & back in like macOS Exposé) */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={`${safeIndex}-${activeSlide.resolvedUrl}`}
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { scale: 0.78, opacity: 0.5, borderRadius: 18 }
          }
          animate={
            isExposeActive
              ? { scale: 0.86, opacity: 0.28, borderRadius: 16, filter: "blur(6px)" }
              : { scale: 1, opacity: 1, borderRadius: 0, filter: "blur(0px)" }
          }
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { scale: 0.82, opacity: 0, filter: "blur(4px)" }
          }
          transition={{ duration: 0.54, ease: EQ14_EASE.executive }}
          className="absolute inset-0 overflow-hidden will-change-transform"
        >
          <Image
            src={activeSlide.resolvedUrl}
            alt={`${slideAlt} (${safeIndex + 1} of ${slides.length})`}
            fill
            preload={preload && safeIndex === 0}
            fetchPriority={safeIndex === 0 ? fetchPriority : undefined}
            loading={safeIndex === 0 ? loading : "eager"}
            decoding={decoding}
            sizes={sizes}
            className={className}
          />
        </motion.div>
      </AnimatePresence>

      {/* macOS Mission Control / Exposé All-Windows Grid Overlay */}
      <AnimatePresence>
        {isExposeActive && (
          <motion.div
            key="expose-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: EQ14_EASE.executive }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0B1220]/62 px-2.5 py-2 backdrop-blur-md sm:px-4 sm:py-3"
          >
            {/* Responsive Exposé Grid showing ALL open image windows */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -4 }}
              transition={{ duration: 0.36, ease: EQ14_EASE.executive }}
              className={cn(
                "grid w-full gap-1.5 rounded-2xl border border-white/15 bg-white/[0.08] p-2 shadow-[0_24px_54px_-18px_rgba(0,0,0,0.68)] backdrop-blur-xl sm:gap-2.5 sm:p-3",
                gridClass
              )}
            >
              {slides.map((slide, slideIdx) => {
                const isSelected = slideIdx === highlightedIndex;
                return (
                  <motion.div
                    key={`${slideIdx}-${slide.resolvedUrl}`}
                    initial={{ opacity: 0, scale: 0.84, y: 8 }}
                    animate={{
                      opacity: isSelected ? 1 : 0.76,
                      scale: isSelected ? 1.05 : 0.96,
                      y: 0,
                    }}
                    transition={{
                      opacity: { duration: 0.28, delay: Math.min(slideIdx * 0.028, 0.22) },
                      y: { duration: 0.32, delay: Math.min(slideIdx * 0.028, 0.22), ease: EQ14_EASE.executive },
                      scale: { type: "spring", stiffness: 310, damping: 24 },
                    }}
                    onClick={
                      interactiveIndicators
                        ? (event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            selectIndex(slideIdx);
                          }
                        : undefined
                    }
                    className={cn(
                      "group/tab relative overflow-hidden rounded-lg bg-white shadow-md transition-shadow sm:rounded-xl",
                      isSelected ? "z-30 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.75)]" : "z-10 hover:opacity-100",
                      interactiveIndicators && "cursor-pointer"
                    )}
                  >
                    {/* Smoothly gliding macOS Switcher Focus Frame */}
                    {isSelected && (
                      <motion.div
                        layoutId={`expose-ring-${instanceId}`}
                        transition={{ type: "spring", stiffness: 270, damping: 25 }}
                        className="pointer-events-none absolute inset-0 z-20 rounded-lg ring-2 ring-[#FFCA20] ring-inset shadow-[0_0_18px_rgba(255,202,32,0.45)] sm:rounded-xl"
                      />
                    )}

                    {/* Mini macOS Window Header */}
                    <div className="flex items-center justify-between border-b border-[#101B33]/10 bg-[#F7F9FC] px-1.5 py-0.5 sm:py-1">
                      <span aria-hidden="true" className="flex items-center gap-0.5">
                        <i className="h-1 w-1 rounded-full bg-[#FF5F57] sm:h-1.5 sm:w-1.5" />
                        <i className="h-1 w-1 rounded-full bg-[#FEBC2E] sm:h-1.5 sm:w-1.5" />
                        <i className="h-1 w-1 rounded-full bg-[#28C840] sm:h-1.5 sm:w-1.5" />
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[8px] font-bold sm:text-[8.5px]",
                          isSelected ? "text-[#142D3D]" : "text-[#58667B]"
                        )}
                      >
                        {String(slideIdx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Mini Window Thumbnail */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101B33]/10">
                      <Image
                        src={slide.resolvedUrl}
                        alt={slide.title || `${alt} preview ${slideIdx + 1}`}
                        fill
                        sizes="140px"
                        className="object-cover"
                      />
                    </div>

                    {/* Window Title (shown cleanly on sm+, compact on desktop) */}
                    {slide.title && (
                      <div
                        className={cn(
                          "hidden truncate bg-white px-1.5 py-0.5 text-center text-[8.5px] font-semibold sm:block sm:py-1",
                          isSelected ? "text-[#101B33]" : "text-[#435066]"
                        )}
                      >
                        {slide.title}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Active Window Switcher HUD Bar */}
            <motion.div
              key={`hud-${highlightedIndex}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: EQ14_EASE.executive }}
              className="mt-2 flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1220]/78 px-2.5 py-1 text-[10px] font-medium text-white/90 shadow-md backdrop-blur-md sm:mt-2.5 sm:px-3"
            >
              <span className="rounded bg-white/12 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white/75">
                ⌘ Tab
              </span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFCA20]" />
              <span className="max-w-[160px] truncate sm:max-w-[220px]">
                {highlightedSlide?.title || `Window ${String(highlightedIndex + 1).padStart(2, "0")}`}
              </span>
              <span className="font-mono text-[9px] text-white/55">
                {String(highlightedIndex + 1).padStart(2, "0")}/
                {String(slides.length).padStart(2, "0")}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {showIndicators && !isExposeActive && (
        <div
          aria-label="Slide progress"
          className="pointer-events-auto absolute right-3 bottom-3 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#101B33]/55 px-2.5 py-1.5 backdrop-blur-sm"
        >
          {slides.map((slide, idx) => {
            const active = idx === safeIndex;
            const dotClass = cn(
              "h-1.5 rounded-full transition-all duration-300",
              active ? "w-4 bg-[#FFCA20]" : "w-1.5 bg-white/55 hover:bg-white/90"
            );
            return interactiveIndicators ? (
              <button
                key={`${idx}-${slide.resolvedUrl}`}
                type="button"
                aria-label={`Show slide ${idx + 1} of ${slides.length}`}
                aria-current={active ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  selectIndex(idx);
                }}
                className={dotClass}
              />
            ) : (
              <span key={`${idx}-${slide.resolvedUrl}`} className={dotClass} />
            );
          })}
        </div>
      )}
    </div>
  );
}
