"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface EQ14LogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function EQ14Logo({
  variant = "light",
  showTagline = false,
  className,
}: EQ14LogoProps) {
  const textColor = variant === "light" ? "text-[#F4F6F9]" : "text-[#101B33]";
  const numColor = variant === "light" ? "text-[#38BBD0]" : "text-[#243B60]";
  const subColor = variant === "light" ? "text-[#B4C0D3]" : "text-[#435066]";

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "inline-block h-2 w-2 rounded-[2px]",
          variant === "light" ? "bg-[#38BBD0]" : "bg-[#243B60]"
        )}
      />
      <div className="flex flex-col">
        <span
          className={cn(
            "font-[family-name:var(--font-sora)] text-[18px] leading-none font-semibold tracking-[-0.02em]",
            textColor
          )}
        >
          EQ<span className={numColor}>14</span>
        </span>
        {showTagline && (
          <span className={cn("mt-1 text-xs leading-none", subColor)}>
            Empower. Evolve. Execute.
          </span>
        )}
      </div>
    </div>
  );
}
