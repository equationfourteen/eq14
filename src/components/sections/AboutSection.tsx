"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  CircleDollarSign,
  Clock,
  Columns3,
  Crosshair,
  Handshake,
  Lightbulb,
  Link2,
  Menu,
  Network,
  Scale,
  Shuffle,
} from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../animations/ScrollReveal";
import { usePublicContent } from "../providers/PublicContentProvider";
import { cn } from "@/lib/utils";

interface FayolPrinciple {
  step: string;
  title: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const FAYOL_PRINCIPLES: FayolPrinciple[] = [
  { step: "01", title: "Division of Work", icon: Crosshair },
  { step: "02", title: "Authority and Responsibility", icon: Scale },
  { step: "03", title: "Discipline", icon: BookOpen },
  { step: "04", title: "Unity of Command", icon: ArrowRight },
  { step: "05", title: "Unity of Direction", icon: ArrowRight },
  {
    step: "06",
    title: "Subordination of Individual Interests to the General Interest",
    icon: Shuffle,
  },
  { step: "07", title: "Remuneration", icon: CircleDollarSign },
  { step: "08", title: "Centralization", icon: Network },
  { step: "09", title: "Scalar Chain", icon: Link2 },
  { step: "10", title: "Order", icon: Menu },
  { step: "11", title: "Equity", icon: Columns3 },
  { step: "12", title: "Stability of Tenure of Personnel", icon: Clock },
  { step: "13", title: "Initiative", icon: Lightbulb },
  { step: "14", title: "Esprit de Corps", icon: Handshake },
];

export function AboutSection() {
  const {
    siteContent: { about },
  } = usePublicContent();

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#F4F6F9] pt-8 text-[#202A39] sm:pt-10 lg:pt-12"
    >
      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-8 sm:pb-10 lg:pb-12">
        <SectionHeader
          eyebrow={about.eyebrow}
          title={about.title}
          subtitle={about.statementParagraphs}
        />
      </div>

      {/* Henri Fayol's 14 Principles over The value we Aim to Create background */}
      <div className="relative w-full overflow-hidden bg-[#0A162B] py-10 text-white sm:py-14 lg:py-16">
        <Image
          src="/images/value-aim-to-create.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#071122]/75 via-[#071122]/60 to-[#071122]/80"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-[family-name:var(--font-sora)] text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Henri Fayol&apos;s{" "}
                <span className="text-[#FFCA20]">14 Principles</span>
              </h2>
              <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                Foundational management principles shaping people, structure, and execution
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-12 lg:gap-5">
              {FAYOL_PRINCIPLES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.step}
                    className={cn(
                      "group flex flex-col justify-between rounded-xl border border-[#FFCA20]/35 bg-[#0A162B]/55 p-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFCA20]/80 hover:bg-[#0A162B]/70 sm:rounded-2xl sm:p-5 lg:col-span-3",
                      idx === 12 && "lg:col-start-4"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FFCA20]/35 bg-[#FFCA20]/10 text-[#FFCA20] transition-colors group-hover:bg-[#FFCA20]/18">
                        <Icon strokeWidth={1.75} className="h-4 w-4" />
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#FFCA20]/85">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-sora)] text-xs font-semibold leading-snug text-white sm:text-sm">
                      {item.title}
                    </h3>
                  </article>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
