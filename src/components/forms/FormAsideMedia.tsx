"use client";

import React from "react";
import Image from "next/image";
import { useFormIntent } from "./useFormIntent";
import { resolvePublicMediaUrl, useSiteImages } from "../providers/PublicContentProvider";
import { ParallaxLayer } from "../animations/ParallaxLayer";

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
  const src = resolvePublicMediaUrl(
    isEvent ? siteImages.contactEventImage : siteImages.contactTrainingImage
  );
  const alt = isEvent
    ? "Do you want to experience more? EQ14 event planning overview"
    : "Do you know your training needs? EQ14 corporate training programme overview";

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white shadow-[0_22px_55px_-32px_rgba(16,27,51,0.55)] ${fill ? "relative" : ""} ${className ?? ""}`}
    >
      {fill ? (
        <ParallaxLayer fill speed={38} scaleRange={[1.05, 1.01]}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
            className={imgClassName ?? "object-cover object-[50%_46%]"}
          />
        </ParallaxLayer>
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
