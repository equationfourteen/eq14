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
  const intent = forcedIntent || useFormIntent();

  // Show the image for industry AND event forms
  if (intent === "resource") return null;

  // Determine which image based on intent
  const isEvent = intent === "event";

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white shadow-[0_22px_55px_-32px_rgba(16,27,51,0.55)] ${className ?? ""}`}>
      {isEvent ? (
        <Image
          src="/plan-event.webp"
          alt="EQ14 event planning illustration"
          width={900}
          height={1574}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
          className={imgClassName ?? "h-auto w-full object-cover object-top"}
        />
      ) : (
        <Image
          src="/corporate_training.webp"
          alt="EQ14 corporate training programme overview"
          width={900}
          height={1574}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
          className={imgClassName ?? "h-auto w-full object-cover object-top"}
        />
      )}
    </figure>
  );
}
