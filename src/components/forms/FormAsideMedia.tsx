"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useFormIntent } from "./useFormIntent";
import { resolvePublicMediaUrl, useSiteImages } from "../providers/PublicContentProvider";
import { primaryImage } from "@/lib/siteBuilderMerge";
import { EQ14_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { SlidingMedia, useSlidingMediaState } from "../ui/SlidingMedia";
import { RichText } from "@/components/ui/RichText";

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
  const reducedMotion = useReducedMotion();
  const intent = forcedIntent ?? detectedIntent;
  const isEvent = intent === "event";
  const slot = isEvent ? "contactEventImage" : "contactTrainingImage";
  const rawSrc = isEvent ? siteImages.contactEventImage : siteImages.contactTrainingImage;
  const asideMedia = useSlidingMediaState(rawSrc, 2400);
  const { slides, activeIndex, activeSlide } = asideMedia;

  // Show poster image on Training (industry) and Event forms; hide on Resource application
  if (intent === "resource") return null;

  const src = resolvePublicMediaUrl(primaryImage(rawSrc));
  const alt = isEvent
    ? "Do you want to experience more? EQ14 event planning overview"
    : "Do you know your training needs? EQ14 corporate training programme overview";
  const hasCaption = Boolean(activeSlide?.title || activeSlide?.tag);

  return (
    <figure
      data-sb-image-slot={slot}
      className={`overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white shadow-[0_22px_55px_-32px_rgba(16,27,51,0.55)] ${fill ? "relative flex flex-col" : ""} ${className ?? ""}`}
    >
      {fill ? (
        <div
          className={`relative w-full overflow-hidden ${hasCaption ? "min-h-0 flex-1" : "h-full min-h-[340px] flex-1"}`}
        >
          <ParallaxLayer fill speed={38} scaleRange={[1.05, 1.01]}>
            <SlidingMedia
              src={rawSrc}
              slot={slot}
              controller={asideMedia}
              alt={alt}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
              className={imgClassName ?? "object-cover object-[50%_46%]"}
            />
          </ParallaxLayer>
        </div>
      ) : slides.length > 1 ? (
        <div className="relative aspect-[900/1574] w-full overflow-hidden">
          <SlidingMedia
            src={rawSrc}
            slot={slot}
            controller={asideMedia}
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
      {hasCaption && (
        <figcaption className="flex min-h-[40px] shrink-0 items-center justify-between gap-2 border-t border-[#101B33]/8 bg-white px-4 py-2.5 text-xs text-[#435066]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeIndex}-${activeSlide?.title || ""}-${activeSlide?.tag || ""}`}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease: EQ14_EASE.executive }}
              className="flex w-full items-center justify-between gap-2"
            >
              <span className="flex min-w-0 items-center gap-2 font-medium text-[#101B33]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFCA20]" />
                <span className="truncate">
                  {activeSlide?.title ? <RichText text={activeSlide.title} /> : null}
                </span>
              </span>
              {activeSlide?.tag && (
                <span className="shrink-0 text-[11px] text-[#58667B]">
                  <RichText text={activeSlide.tag} />
                </span>
              )}
            </motion.div>
          </AnimatePresence>
        </figcaption>
      )}
    </figure>
  );
}
