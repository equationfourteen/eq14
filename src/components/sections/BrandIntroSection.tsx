"use client";

import React from "react";
import Image from "next/image";
import { brandIntroContent } from "@/data/home";
import { businessPillars } from "@/data/pillars";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../animations/ScrollReveal";
import { MagneticButton } from "../animations/MagneticButton";

export function BrandIntroSection() {
  return (
    <section
      id="intro"
      className="scroll-mt-20 bg-white py-12 text-[#202A39] sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <SectionHeader
            eyebrow="Positioning"
            title={brandIntroContent.headline}
          />

          <ScrollReveal delay={0.08} className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
            <p className="eq14-subheading text-[#101B33]">
              {brandIntroContent.lead}
            </p>
            {brandIntroContent.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-xs leading-relaxed text-[#435066] sm:text-[15px]"
              >
                {paragraph}
              </p>
            ))}
          </ScrollReveal>

          {/* Clean Hairline Capability Index */}
          <ScrollReveal delay={0.14} className="mt-5 divide-y divide-[#101B33]/10 border-y border-[#101B33]/10 sm:mt-8">
            {brandIntroContent.highlights.map((item, idx) => {
              const accent = businessPillars[idx]?.accentHex ?? "#243B60";
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3 py-2.5 sm:gap-4 sm:py-3.5"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span
                      className="h-2 w-2 shrink-0 rounded-[2px]"
                      style={{ backgroundColor: accent }}
                    />
                    <span className="text-xs font-medium text-[#101B33] sm:text-sm">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-right text-[11px] text-[#66748A] sm:text-[13px]">
                    {item.detail}
                  </span>
                </div>
              );
            })}
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="mt-5 sm:mt-8">
            <MagneticButton href="/#about" variant="primary">
              About EQ14
            </MagneticButton>
          </ScrollReveal>
        </div>

        {/* Right Architectural Photography */}
        <div className="lg:col-span-6">
          <ScrollReveal delay={0.12}>
            <figure className="overflow-hidden rounded-2xl border border-[#101B33]/10 bg-[#F4F6F9]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/intro-boardroom.webp"
                  alt="Contemporary executive strategy studio with pale oak table and natural daylight"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 border-t border-[#101B33]/8 bg-white px-3.5 py-2.5 text-[11px] text-[#66748A] sm:px-5 sm:py-3.5 sm:text-xs">
                <span>Integrated advisory, workforce readiness, and execution</span>
                <span className="eq14-metric-num font-medium text-[#101B33]">04 Divisions</span>
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
