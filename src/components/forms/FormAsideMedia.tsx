"use client";

import React from "react";
import Image from "next/image";
import { useFormIntent } from "./useFormIntent";
import { resolvePublicMediaUrl, useSiteImages } from "../providers/PublicContentProvider";
import { normalizeImageList, primaryImage } from "@/lib/siteBuilderMerge";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { SlidingMedia } from "../ui/SlidingMedia";

interface FormAsideMediaProps {
  className?: string;
  imgClassName?: string;
  intent?: "industry" | "event" | "resource";
  fill?: boolean;
}

export function FormAsideMedia({
  className,
  imgClassName,
  intent: forcedIntent,
  fill = false,
}: FormAsideMediaProps) {
  const siteImages = useSiteImages();
  const detectedIntent = useFormIntent();
  const intent = forcedIntent ?? detectedIntent;

  // Show poster image on Training (industry) and Event forms; hide on Resource application
  if (intent === "resource") return null;

  const isEvent = intent === "event";
  const slot = isEvent ? "contactEventImage" : "contactTrainingImage";
  const rawSrc = isEvent ? siteImages.contactEventImage : siteImages.contactTrainingImage;
  const slides = normalizeImageList(rawSrc);
  const src = resolvePublicMediaUrl(primaryImage(rawSrc));
  const alt = isEvent
    ? "Do you want to experience more? EQ14 event planning overview"
    : "Do you know your training needs? EQ14 corporate training programme overview";

  return (
    <figure
      data-sb-image-slot={slot}
      className={`overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white shadow-[0_22px_55px_-32px_rgba(16,27,51,0.55)] ${fill ? "relative" : ""} ${className ?? ""}`}
    >
      {fill ? (
        <ParallaxLayer fill speed={38} scaleRange={[1.05, 1.01]}>
          <SlidingMedia
            src={rawSrc}
            slot={slot}
            alt={alt}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
            className={imgClassName ?? "object-cover object-[50%_46%]"}
          />
        </ParallaxLayer>
      ) : slides.length > 1 ? (
        <div className="relative aspect-[900/1574] w-full overflow-hidden">
          <SlidingMedia
            src={rawSrc}
            slot={slot}
            alt={alt}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          width={900}
          height={1574}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
          className={imgClassName ?? "h-auto w-full"}
        />
      )}
    </figure>
  );
}
