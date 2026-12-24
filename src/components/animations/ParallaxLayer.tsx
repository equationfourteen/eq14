"use client";

import React, { useRef } from "react";
import { m, useScroll, useSpring, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical travel in pixels across the scroll pass (positive moves downward as you scroll down). */
  speed?: number;
  /** Optional horizontal glide in pixels across the scroll pass for multi-axis hyperlax depth. */
  xSpeed?: number;
  /** Enable hero scroll curve anchored from viewport top (`["start start", "end start"]`). */
  hero?: boolean;
  /** Optional subtle zoom range across the scroll pass (e.g. `[1.04, 1.18]`). */
  scaleRange?: [number, number];
  /** Optional subtle tilt range in degrees across the scroll pass (e.g. `[-1.5, 1.5]`). */
  rotateRange?: [number, number];
  /** Optional opacity curve across `[0, 0.25, 0.75, 1]` scroll pass. */
  opacityRange?: [number, number, number, number];
  /** Makes both outer tracker and inner bled frame cover `next/image fill` / `<video>` without edge gaps. */
  fill?: boolean;
  /** Stretches both outer tracker and inner motion frame to `h-full` for equal-height CSS Grid cards. */
  stretch?: boolean;
}

/**
 * GPU-composited scroll hyperlax & parallax wrapper compatible with `LazyMotion` (`domAnimation`).
 * Uses spring-damped scroll progress for fluid inertial glide and respects `prefers-reduced-motion`.
 */
export function ParallaxLayer({
  children,
  className,
  speed = 36,
  xSpeed = 0,
  hero = false,
  scaleRange,
  rotateRange,
  opacityRange,
  fill = false,
  stretch = false,
}: ParallaxLayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: hero ? ["start start", "end start"] : ["start end", "end start"],
  });

  // Spring-damped scroll progress creates smooth inertial "hyperlax" momentum across every layer
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.4,
  });

  const y = useTransform(
    smoothProgress,
    [0, 1],
    hero ? [0, speed] : [-speed, speed]
  );

  const x = useTransform(
    smoothProgress,
    [0, 1],
    hero ? [0, xSpeed] : [-xSpeed, xSpeed]
  );

  const scale = useTransform(
    smoothProgress,
    [0, 1],
    scaleRange ?? [1, 1]
  );

  const rotate = useTransform(
    smoothProgress,
    [0, 1],
    rotateRange ?? [0, 0]
  );

  const opacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    opacityRange ?? [1, 1, 1, 1]
  );

  const style = reducedMotion
    ? undefined
    : {
        y,
        ...(xSpeed !== 0 ? { x } : {}),
        ...(scaleRange ? { scale } : {}),
        ...(rotateRange ? { rotate } : {}),
        ...(opacityRange ? { opacity } : {}),
      };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative",
        stretch && "h-full",
        fill && "h-full w-full overflow-hidden",
        className
      )}
    >
      <m.div
        style={style}
        className={cn(
          "will-change-transform",
          stretch && !fill && "h-full",
          fill && "absolute inset-x-0 -inset-y-16"
        )}
      >
        {children}
      </m.div>
    </div>
  );
}
