"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useSiteImages } from "@/components/providers/PublicContentProvider";
import { resolvePublicMediaUrl } from "@/components/providers/PublicContentProvider";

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
  const siteImages = useSiteImages();
  const subColor = variant === "light" ? "text-[#B4C0D3]" : "text-[#435066]";

  return (
    <div className={cn("inline-flex flex-col select-none", className)}>
      <img
        src={resolvePublicMediaUrl(siteImages.logo)}
        srcSet={`${resolvePublicMediaUrl(siteImages.logoSmall)} 240w, ${resolvePublicMediaUrl(siteImages.logo)} 420w`}
        sizes="(min-width: 640px) 160px, 140px"
        alt="EQ14 — Empower. Evolve. Execute."
        width={420}
        height={280}
        decoding="async"
        fetchPriority="high"
        className={cn(
          "h-12 w-auto object-contain sm:h-14",
          variant === "light" && "brightness-0 invert"
        )}
      />
      {showTagline && (
        <span className={cn("mt-0.5 text-xs leading-none", subColor)}>
          Empower. Evolve. Execute.
        </span>
      )}
    </div>
  );
}
