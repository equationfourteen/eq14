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
 * Shared auto-advance hook supporting both macOS Exposé tab-switcher
 * choreography (zoom out -> show open tabs -> hop to next -> zoom in)
 * and simple slide transitions.
 */
export function useSlidingMediaState(src: SiteImageValue, intervalMs = 2400) {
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
          }, 540);
        }, 440);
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

/**
 * Renders a responsive `<Image fill>` or, when 2+ slides are configured,
 * a macOS Exposé / Cmd+Tab window-switcher animation across open photos.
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
  intervalMs = 2400,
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

  // Keep visible window strip centered around the highlighted tab when > 4 slides exist
  const visibleWindowCount = Math.min(slides.length, 4);
  const windowStart =
    slides.length <= visibleWindowCount
      ? 0
      : Math.max(
          0,
          Math.min(
            slides.length - visibleWindowCount,
            highlightedIndex - Math.floor(visibleWindowCount / 2)
          )
        );
  const visibleIndices = Array.from(
    { length: visibleWindowCount },
    (_, offset) => windowStart + offset
  );

  return (
    <div
      data-sb-image-slot={slot}
      className={cn("relative h-full w-full overflow-hidden bg-[#0B1220]", wrapperClassName)}
    >
      {/* Focused Full-Frame Image Layer (zooms back smoothly into Exposé) */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={`${safeIndex}-${activeSlide.resolvedUrl}`}
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { scale: 0.72, opacity: 0.55, borderRadius: 16 }
          }
          animate={
            isExposeActive
              ? { scale: 0.84, opacity: 0.32, borderRadius: 14, filter: "blur(5px)" }
              : { scale: 1, opacity: 1, borderRadius: 0, filter: "blur(0px)" }
          }
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { scale: 0.8, opacity: 0, filter: "blur(4px)" }
          }
          transition={{ duration: 0.42, ease: EQ14_EASE.executive }}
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

      {/* macOS Exposé / Cmd+Tab Open-Tabs Switcher Overlay */}
      <AnimatePresence>
        {isExposeActive && (
          <motion.div
            key="expose-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0B1220]/58 px-3 backdrop-blur-md sm:px-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -6 }}
              transition={{ duration: 0.34, ease: EQ14_EASE.executive }}
              className="flex w-full max-w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-2.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:gap-3 sm:p-3.5"
            >
              {visibleIndices.map((slideIdx) => {
                const slide = slides[slideIdx];
                const isSelected = slideIdx === highlightedIndex;
                return (
                  <motion.div
                    key={`${slideIdx}-${slide.resolvedUrl}`}
                    animate={{
                      scale: isSelected ? 1.07 : 0.93,
                      opacity: isSelected ? 1 : 0.68,
                    }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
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
                      "relative flex-1 min-w-0 max-w-[118px] overflow-hidden rounded-xl bg-white shadow-lg",
                      interactiveIndicators && "cursor-pointer"
                    )}
                  >
                    {/* Active macOS Switcher Ring gliding between tabs */}
                    {isSelected && (
                      <motion.div
                        layoutId={`expose-ring-${instanceId}`}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="pointer-events-none absolute inset-0 z-20 rounded-xl ring-2 ring-[#FFCA20] ring-inset shadow-[0_0_20px_rgba(255,202,32,0.45)]"
                      />
                    )}

                    {/* Mini macOS window chrome top strip */}
                    <div className="flex items-center justify-between border-b border-[#101B33]/10 bg-[#F7F9FC] px-1.5 py-1">
                      <span aria-hidden="true" className="flex items-center gap-0.5">
                        <i className="h-1.5 w-1.5 rounded-full bg-[#FF5F57]" />
                        <i className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]" />
                        <i className="h-1.5 w-1.5 rounded-full bg-[#28C840]" />
                      </span>
                      <span className="font-mono text-[8.5px] font-bold text-[#435066]">
                        {String(slideIdx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Mini Photo Thumbnail */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101B33]/10">
                      <Image
                        src={slide.resolvedUrl}
                        alt={slide.title || `${alt} preview ${slideIdx + 1}`}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </div>

                    {slide.title && (
                      <div className="truncate bg-white px-1.5 py-1 text-center text-[9px] font-semibold text-[#101B33]">
                        {slide.title}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Subtle macOS Switcher Hint Pill */}
            <div className="mt-2.5 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B1220]/70 px-2.5 py-0.5 text-[10px] font-medium text-white/85">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFCA20]" />
              <span className="max-w-[200px] truncate">
                {slides[highlightedIndex]?.title ||
                  `Tab ${String(highlightedIndex + 1).padStart(2, "0")} of ${String(slides.length).padStart(2, "0")}`}
              </span>
            </div>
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
