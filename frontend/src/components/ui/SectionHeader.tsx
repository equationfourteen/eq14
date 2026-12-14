"use client";

import React from "react";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string | string[];
  subtitle?: string | string[];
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
          "mb-2 flex items-center gap-2 text-xs font-medium sm:mb-3 sm:text-[13px]",
          dark ? "text-[#7F8FA8]" : "text-[#66748A]",
          isCentered && "justify-center"
        )}
      >
        <span
          aria-hidden="true"
          className="eq14-accent-mark"
        />
        <span>{eyebrow}</span>
      </p>

      <SplitTextReveal
        lines={lines}
        className={cn(
          "eq14-section-title",
          dark ? "text-[#F4F6F9]" : "text-[#101B33]"
        )}
      />

      <span
        aria-hidden="true"
        className={cn(
          "mt-3 block h-0.5 w-7 rounded-full bg-[#FFCA20] sm:mt-4",
          isCentered && "mx-auto"
        )}
      />

      {subtitle &&
        (Array.isArray(subtitle) ? (
          <div
            className={cn(
              "mt-2.5 space-y-1.5 text-xs leading-relaxed sm:mt-4 sm:space-y-2 sm:text-base",
              dark ? "text-[#B4C0D3]" : "text-[#435066]"
            )}
          >
            {subtitle.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : (
          <p
            className={cn(
              "mt-2.5 text-xs leading-relaxed sm:mt-4 sm:text-base",
              dark ? "text-[#B4C0D3]" : "text-[#435066]"
            )}
          >
            {subtitle}
          </p>
        ))}
    </div>
  );
}
