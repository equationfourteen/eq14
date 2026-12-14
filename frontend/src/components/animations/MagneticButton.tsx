"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark-cta" | "outline-light";
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  showArrow = true,
  className,
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const variantClasses = {
    primary:
      "eq14-btn-hover bg-[#101B33] text-[#F4F6F9] border border-[#101B33] hover:bg-[#243B60] hover:border-[#FFCA20]",
    secondary:
      "eq14-btn-hover bg-white text-[#101B33] border border-[#101B33]/15 hover:border-[#FFCA20] hover:bg-[#F4F6F9]",
    "dark-cta":
      "eq14-btn-hover bg-[#F4F6F9] text-[#101B33] border border-[#F4F6F9] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:border-[#FFCA20] hover:bg-white",
    "outline-light":
      "eq14-btn-hover bg-[#172542]/60 text-[#F4F6F9] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-[#243B60]/80 hover:border-[#FFCA20]",
  }[variant];

  const baseClasses = cn(
    "group inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
    variantClasses,
    className
  );

  const innerContent = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          strokeWidth={1.5}
          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {innerContent}
    </button>
  );
}
