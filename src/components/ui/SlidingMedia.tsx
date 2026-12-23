"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { normalizeImageList, type SiteImageValue } from "@/lib/siteBuilderMerge";
import { resolvePublicMediaUrl } from "@/components/providers/PublicContentProvider";
import { cn } from "@/lib/utils";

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
}: SlidingMediaProps) {
  const reducedMotion = useReducedMotion();
  const slides = useMemo(
    () => normalizeImageList(src).map((item) => resolvePublicMediaUrl(item)).filter(Boolean),
    [src]
  );
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs]);

  if (slides.length === 0) return null;

  const safeIndex = activeIndex % slides.length;
  const activeUrl = slides[safeIndex];

  if (slides.length === 1) {
    return (
      <div
        data-sb-image-slot={slot}
        className={cn("relative h-full w-full overflow-hidden", wrapperClassName)}
      >
        <Image
          src={activeUrl}
          alt={alt}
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
          key={`${safeIndex}-${activeUrl}`}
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
            src={activeUrl}
            alt={slides.length > 1 ? `${alt} (${safeIndex + 1} of ${slides.length})` : alt}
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
          {slides.map((slideUrl, idx) => {
            const active = idx === safeIndex;
            const dotClass = cn(
              "h-1.5 rounded-full transition-all duration-300",
              active ? "w-4 bg-[#FFCA20]" : "w-1.5 bg-white/55 hover:bg-white/90"
            );
            return interactiveIndicators ? (
              <button
                key={`${idx}-${slideUrl}`}
                type="button"
                aria-label={`Show slide ${idx + 1} of ${slides.length}`}
                aria-current={active ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setActiveIndex(idx);
                }}
                className={dotClass}
              />
            ) : (
              <span key={`${idx}-${slideUrl}`} className={dotClass} />
            );
          })}
        </div>
      )}
    </div>
  );
}
