"use client";

import React, { useEffect, useMemo, useState } from "react";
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

/**
 * Shared auto-advance hook so parent cards can synchronize dynamic captions
 * or tags directly with the currently visible slide.
 */
export function useSlidingMediaState(src: SiteImageValue, intervalMs = 2600) {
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

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setRawIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs]);

  const activeIndex = slides.length > 0 ? rawIndex % slides.length : 0;
  const activeSlide = slides[activeIndex];

  return {
    slides,
    activeIndex,
    activeSlide,
    setActiveIndex: setRawIndex,
  };
}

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
  showIndicators?: boolean;
  interactiveIndicators?: boolean;
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
}

/**
 * Renders a single responsive `<Image fill>` or a smooth auto-sliding gallery
 * whenever multiple URLs are configured for the image slot.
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
  showIndicators = true,
  interactiveIndicators = true,
  activeIndex: controlledIndex,
  onIndexChange,
}: SlidingMediaProps) {
  const reducedMotion = useReducedMotion();
  const isControlled = typeof controlledIndex === "number";
  const internal = useSlidingMediaState(isControlled ? "" : src, intervalMs);
  const controlledSlides = useMemo<ResolvedMediaSlide[]>(
    () =>
      isControlled
        ? normalizeImageSlides(src)
            .map((slide) => ({
              ...slide,
              resolvedUrl: resolvePublicMediaUrl(slide.url),
            }))
            .filter((slide) => Boolean(slide.resolvedUrl))
        : [],
    [isControlled, src]
  );

  const slides = isControlled ? controlledSlides : internal.slides;
  if (slides.length === 0) return null;

  const safeIndex = isControlled
    ? (controlledIndex as number) % slides.length
    : internal.activeIndex;
  const activeSlide = slides[safeIndex];
  const selectIndex = (idx: number) => {
    if (onIndexChange) onIndexChange(idx);
    if (!isControlled) internal.setActiveIndex(idx);
  };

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
