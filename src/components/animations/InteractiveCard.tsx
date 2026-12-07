"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface InteractiveCardProps {
  children: React.ReactNode;
  accentColor?: string;
  enableTilt?: boolean;
  dark?: boolean;
  className?: string;
  onClick?: () => void;
}

export function InteractiveCard({
  children,
  dark = false,
  className,
  onClick,
}: InteractiveCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "relative rounded-xl border transition-[border-color,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
        dark
          ? "border-white/10 bg-[#172542] text-[#F4F6F9] hover:border-white/20 hover:bg-[#1B2C4D]"
          : "border-[#101B33]/10 bg-white text-[#202A39] shadow-[0_1px_2px_rgba(16,27,51,0.04)] hover:border-[#101B33]/25",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}
