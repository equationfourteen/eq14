"use client";

import React, { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical travel in pixels across the scroll pass (positive moves downward as you scroll down). */
  speed?: number;
  /** Enable hero scroll curve anchored from viewport top (`["start start", "end start"]`). */
  hero?: boolean;
  /** Optional subtle zoom range across the scroll pass (e.g. `[1.04, 1.18]`). */
  scaleRange?: [number, number];
  /** Makes both outer tracker and inner bled frame cover `next/image fill` / `<video>` without edge gaps. */
  fill?: boolean;
}

/**
 * GPU-composited scroll parallax wrapper compatible with `LazyMotion` (`domAnimation`).
 * Respects `prefers-reduced-motion` by keeping transforms static when enabled.
 */
export function ParallaxLayer({
  children,
  className,
  speed = 36,
  hero = false,
  scaleRange,
  fill = false,
}: ParallaxLayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: hero ? ["start start", "end start"] : ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    hero ? [0, speed] : [-speed, speed]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    scaleRange ?? [1, 1]
  );

  const style = reducedMotion
    ? undefined
    : scaleRange
      ? { y, scale }
      : { y };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative",
        fill && "h-full w-full overflow-hidden",
        className
      )}
    >
      <m.div
        style={style}
        className={cn(
          "will-change-transform",
          fill && "absolute inset-x-0 -inset-y-16"
        )}
      >
        {children}
      </m.div>
    </div>
  );
}
