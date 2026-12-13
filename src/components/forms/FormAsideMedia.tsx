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

  // Show only on the Plan Your Event form
  if (intent !== "event") return null;

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white shadow-[0_22px_55px_-32px_rgba(16,27,51,0.55)] ${className ?? ""}`}
    >
      <Image
        src="/plan_event.png"
        alt="Do you want to experience more? EQ14 event planning overview"
        width={1752}
        height={2336}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
        className={imgClassName ?? "h-auto w-full"}
      />
    </figure>
  );
}
