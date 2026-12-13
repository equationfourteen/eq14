"use client";

import React from "react";
import Image from "next/image";
import { useFormIntent } from "./useFormIntent";

interface FormAsideMediaProps {
  className?: string;
  imgClassName?: string;
  fill?: boolean;
}

export function FormAsideMedia({
  className,
  imgClassName,
  fill = false,
}: FormAsideMediaProps) {
  const intent = useFormIntent();

  if (intent !== "industry") return null;

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white shadow-[0_22px_55px_-32px_rgba(16,27,51,0.55)] ${fill ? "relative" : ""} ${className ?? ""}`}
    >
      {fill ? (
        <Image
          src="/corporate_training.webp"
          alt="EQ14 corporate training programme overview"
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
          className={imgClassName ?? "object-cover object-top"}
        />
      ) : (
        <Image
          src="/corporate_training.webp"
          alt="EQ14 corporate training programme overview"
          width={900}
          height={1574}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 80vw, 100vw"
          className={imgClassName ?? "h-auto w-full"}
        />
      )}
    </figure>
  );
}
