"use client";

import React from "react";
import Image from "next/image";
import { useFormIntent } from "./useFormIntent";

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
}: FormAsideMediaProps) {
  const detectedIntent = useFormIntent();
  const intent = forcedIntent ?? detectedIntent;

  // Show poster image on Training (industry) and Event forms; hide on Resource application
  if (intent === "resource") return null;

  const isEvent = intent === "event";

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white shadow-[0_22px_55px_-32px_rgba(16,27,51,0.55)] ${className ?? ""}`}
    >
      {isEvent ? (
        <Image
          src="/plan_event.png"
          alt="Do you want to experience more? EQ14 event planning overview"
          width={1752}
          height={2336}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
          className={imgClassName ?? "h-auto w-full"}
        />
      ) : (
        <Image
          src="/corporate_training.webp"
          alt="Do you know your training needs? EQ14 corporate training programme overview"
          width={900}
          height={1574}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
          className={imgClassName ?? "h-auto w-full"}
        />
      )}
    </figure>
  );
}
