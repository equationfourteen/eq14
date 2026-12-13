"use client";

import React from "react";
import Image from "next/image";
import { useFormIntent } from "./useFormIntent";

interface FormAsideMediaProps {
  className?: string;
  imgClassName?: string;
}

export function FormAsideMedia({ className, imgClassName }: FormAsideMediaProps) {
  const intent = useFormIntent();

  if (intent !== "industry") return null;

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white shadow-[0_22px_55px_-32px_rgba(16,27,51,0.55)] ${className ?? ""}`}
    >
      <Image
        src="/corporate_training.webp"
        alt="EQ14 corporate training programme overview"
        width={900}
        height={1574}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
        className={imgClassName ?? "h-auto w-full"}
      />
    </figure>
  );
}
