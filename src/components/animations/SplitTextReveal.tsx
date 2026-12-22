"use client";

import React from "react";
import { m } from "motion/react";
import { EQ14_DURATION, EQ14_EASE, EQ14_VIEWPORT } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface SplitTextRevealProps {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  as?: "h1" | "h2" | "h3" | "p";
}

export function SplitTextReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.055,
  immediate = false,
  as: Tag = "h2",
}: SplitTextRevealProps) {
  const reducedMotion = useReducedMotion();

  if (immediate || reducedMotion) {
    return (
      <Tag className={className}>
        {lines.map((line, idx) => (
          <span
            key={idx}
            className={cn(
              "block",
              immediate && !reducedMotion && "eq14-hero-rise",
              lineClassName
            )}
            style={
              immediate && !reducedMotion
                ? { animationDelay: `${Math.round((delay + idx * stagger) * 1000)}ms` }
                : undefined
            }
          >
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {lines.map((line, idx) => (
        <m.span
          key={idx}
          className={cn("block", lineClassName)}
          initial={{ y: 8 }}
          whileInView={{ y: 0 }}
          viewport={EQ14_VIEWPORT}
          transition={{
            duration: EQ14_DURATION.text,
            delay: delay + idx * stagger,
            ease: EQ14_EASE.executive,
          }}
        >
          {line}
        </m.span>
      ))}
    </Tag>
  );
}
