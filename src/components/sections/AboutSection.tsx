"use client";

import React from "react";
import Image from "next/image";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../animations/ScrollReveal";
import { usePublicContent } from "../providers/PublicContentProvider";
import { cn } from "@/lib/utils";

type IconProps = { className?: string };

function DivisionOfWorkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v5.5c0 1.4-1.1 2.5-2.5 2.5H4" />
      <path d="M12 20v-5.5c0-1.4 1.1-2.5 2.5-2.5H20" />
      <path d="M14.5 12H20" opacity={0} />
      <path d="M4 12h4.2" />
      <path d="M15.8 12H20" />
      <path d="M12 4v4.2" />
      <path d="M12 15.8V20" />
    </svg>
  );
}

function AuthorityScaleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v16" />
      <path d="M8 20h8" />
      <path d="M5 7h14" />
      <path d="M5 7l-2.5 6.5h5L5 7Z" />
      <path d="M19 7l-2.5 6.5h5L19 7Z" />
      <path d="M2.5 13.5a2.8 2.8 0 0 0 5 0" />
      <path d="M16.5 13.5a2.8 2.8 0 0 0 5 0" />
    </svg>
  );
}

function DisciplineBookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v15.5H5.5A2.5 2.5 0 0 0 3 21V5.5Z" />
      <path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v15.5h6.5A2.5 2.5 0 0 1 21 21V5.5Z" />
      <path d="M15 8h3" />
      <path d="M15 11.5h3" />
    </svg>
  );
}

function PosterArrowRightIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m14 7 5 5-5 5" />
    </svg>
  );
}

function SubordinationArrowsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 12h18" />
      <path d="m17 9 4 3-4 3" />
      <path d="M4 6l15 12" />
      <path d="m15 18 4 0 0-4" />
      <path d="M4 18 19 6" />
      <path d="m15 6 4 0 0 4" />
      <path d="m11 4 4 16" />
      <path d="m11 20 4-16" />
    </svg>
  );
}

function RemunerationIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.5v11" />
      <path d="M14.8 9.2c0-1.1-1.2-1.9-2.8-1.9s-2.8.8-2.8 1.9c0 1.2 1.1 1.7 2.8 2.1 1.7.4 2.8.9 2.8 2.2 0 1.2-1.2 2-2.8 2s-2.8-.8-2.8-2" />
    </svg>
  );
}

function CentralizationMeshIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 18h14" />
      <path d="M8 12h11" />
      <path d="M12 6h7" />
      <path d="M12 6v12" />
      <path d="M19 6v12" />
      <path d="M8 12v6" />
      <path d="M5 18 12 6l7 12" />
      <path d="M8 12l4 6" />
      <circle cx="12" cy="6" r="1.1" fill="currentColor" />
      <circle cx="19" cy="6" r="1.1" fill="currentColor" />
      <circle cx="8" cy="12" r="1.1" fill="currentColor" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" />
      <circle cx="19" cy="12" r="1.1" fill="currentColor" />
      <circle cx="5" cy="18" r="1.1" fill="currentColor" />
      <circle cx="8" cy="18" r="1.1" fill="currentColor" />
      <circle cx="12" cy="18" r="1.1" fill="currentColor" />
      <circle cx="19" cy="18" r="1.1" fill="currentColor" />
    </svg>
  );
}

function ScalarChainIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 13a4 4 0 0 0 5.66.04l2.83-2.83a4 4 0 0 0-5.66-5.66l-1.5 1.5" />
      <path d="M14 11a4 4 0 0 0-5.66-.04l-2.83 2.83a4 4 0 0 0 5.66 5.66l1.5-1.5" />
    </svg>
  );
}

function OrderLinesIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M6 7h12" />
      <path d="M4 12h16" />
      <path d="M6 17h12" />
    </svg>
  );
}

function EquityDeskIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 8h18" />
      <path d="M5 8v12" />
      <path d="M19 8v12" />
      <path d="M9.5 8v12" />
      <path d="M14.5 8v12" />
      <path d="M5 13h4.5" />
      <path d="M14.5 13H19" />
      <path d="M9.5 14h5" />
      <path d="M6.5 8V5h5v3" />
    </svg>
  );
}

function StabilityClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 1.5" />
      <path d="M12 4.5v1" />
      <path d="M12 18.5v1" />
      <path d="M4.5 12h1" />
      <path d="M18.5 12h1" />
    </svg>
  );
}

function InitiativeBulbIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 17.5h6" />
      <path d="M9.5 20h5" />
      <path d="M12 3a6 6 0 0 0-3.8 10.65c.65.54 1.05 1.32 1.13 2.15h5.34c.08-.83.48-1.61 1.13-2.15A6 6 0 0 0 12 3Z" />
      <path d="M12 15.8V11m0 0-2-2m2 2 2-2" />
    </svg>
  );
}

function EspritHandshakeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m11 17 2 2a1.4 1.4 0 0 0 2-2l-1.5-1.5" />
      <path d="m14 14 2 2a1.4 1.4 0 0 0 2-2l-3.5-3.5a2 2 0 0 0-2.8 0l-.7.7a1.5 1.5 0 0 1-2.1 0 1.5 1.5 0 0 1 0-2.1L11.5 6.5a2.5 2.5 0 0 1 3.5 0l3.5 3.5" />
      <path d="M2.5 9.5 6 6l2.5 2.5-3.5 3.5Z" />
      <path d="m21.5 9.5-3.5-3.5-2.5 2.5 3.5 3.5Z" />
      <path d="m5.5 12.5 4.5 4.5a1.4 1.4 0 0 0 2-2" />
      <path d="m8 15 1.5 1.5a1.4 1.4 0 0 0 2-2" />
    </svg>
  );
}

interface FayolPrinciple {
  step: string;
  title: string;
  icon: React.ComponentType<IconProps>;
}

const FAYOL_PRINCIPLES: FayolPrinciple[] = [
  { step: "01", title: "Division of Work", icon: DivisionOfWorkIcon },
  { step: "02", title: "Authority and Responsibility", icon: AuthorityScaleIcon },
  { step: "03", title: "Discipline", icon: DisciplineBookIcon },
  { step: "04", title: "Unity of Command", icon: PosterArrowRightIcon },
  { step: "05", title: "Unity of Direction", icon: PosterArrowRightIcon },
  {
    step: "06",
    title: "Subordination of Individual Interests to the General Interest",
    icon: SubordinationArrowsIcon,
  },
  { step: "07", title: "Remuneration", icon: RemunerationIcon },
  { step: "08", title: "Centralization", icon: CentralizationMeshIcon },
  { step: "09", title: "Scalar Chain", icon: ScalarChainIcon },
  { step: "10", title: "Order", icon: OrderLinesIcon },
  { step: "11", title: "Equity", icon: EquityDeskIcon },
  { step: "12", title: "Stability of Tenure of Personnel", icon: StabilityClockIcon },
  { step: "13", title: "Initiative", icon: InitiativeBulbIcon },
  { step: "14", title: "Esprit de Corps", icon: EspritHandshakeIcon },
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
      <div className="relative flex w-full items-center overflow-hidden bg-[#0A162B] py-10 text-white sm:py-12 lg:min-h-[56.25vw] lg:py-8">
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

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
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

            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-3.5 lg:grid-cols-12 lg:gap-4">
              {FAYOL_PRINCIPLES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.step}
                    className={cn(
                      "group flex flex-col justify-between rounded-xl border border-[#FFCA20]/35 bg-[#0A162B]/55 p-3.5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFCA20]/80 hover:bg-[#0A162B]/70 sm:rounded-2xl sm:p-4 lg:col-span-3",
                      idx === 12 && "lg:col-start-4"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FFCA20]/35 bg-[#FFCA20]/10 text-[#FFCA20] transition-colors group-hover:bg-[#FFCA20]/18">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#FFCA20]/85">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-sora)] text-xs font-semibold leading-snug text-white sm:text-sm">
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
