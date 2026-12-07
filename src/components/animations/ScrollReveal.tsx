"use client";

import React from "react";
import { m } from "motion/react";
import { EQ14_DURATION, EQ14_EASE, EQ14_VIEWPORT } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  immediate?: boolean;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 10,
  immediate = false,
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();

  const yOffset = reducedMotion
    ? 0
    : direction === "down"
      ? -distance
      : direction === "none"
        ? 0
        : distance;

  return (
    <m.div
      className={cn(className)}
      initial={{ opacity: 0, y: yOffset }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: EQ14_VIEWPORT,
          })}
      transition={{
        duration: reducedMotion ? 0.15 : EQ14_DURATION.section,
        delay: reducedMotion ? 0 : Math.min(delay, 0.25),
        ease: EQ14_EASE.executive,
      }}
    >
      {children}
    </m.div>
  );
}
