"use client";

import React from "react";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string | string[];
  subtitle?: string;
  dark?: boolean;
  align?: "left" | "center";
  accentColor?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = "left",
  className,
}: SectionHeaderProps) {
  const lines = Array.isArray(title) ? title : [title];
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCentered && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "mb-3 text-[13px] font-medium",
          dark ? "text-[#7F8FA8]" : "text-[#66748A]"
        )}
      >
        {eyebrow}
      </p>

      <SplitTextReveal
        lines={lines}
        className={cn(
          "eq14-section-title",
          dark ? "text-[#F4F6F9]" : "text-[#101B33]"
        )}
      />

      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            dark ? "text-[#B4C0D3]" : "text-[#435066]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
