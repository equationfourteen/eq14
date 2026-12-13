"use client";

import React from "react";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../animations/ScrollReveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#F4F6F9] py-8 text-[#202A39] sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:space-y-10 sm:px-8">
        <SectionHeader
          eyebrow="Who We Are"
          title="Building Capabilities. Creating Possibilities."
          subtitle={siteConfig.brandStatementParagraphs}
        />

        {/* Vision & Mission — 2-col side-by-side on mobile */}
        <ScrollReveal>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#101B33]/10 bg-white p-3.5 sm:rounded-2xl sm:p-7">
              <div className="text-[11px] font-medium text-[#243B60] sm:text-xs">Vision</div>
              <h3 className="mt-1 font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-[#101B33] sm:mt-2 sm:text-xl">
                Where learning, strategy, and execution operate as one
              </h3>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#435066] sm:mt-3 sm:text-sm">
                To stand as a trusted partner for organizations seeking measurable workforce growth, structured strategic clarity, and disciplined execution of bold business ideas.
              </p>
            </div>

            <div className="rounded-xl border border-[#101B33]/10 bg-white p-3.5 sm:rounded-2xl sm:p-7">
              <div className="text-[11px] font-medium text-[#087F82] sm:text-xs">Mission</div>
              <h3 className="mt-1 font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-[#101B33] sm:mt-2 sm:text-xl">
                Empower. Evolve. Execute.
              </h3>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#435066] sm:mt-3 sm:text-sm">
                To equip leaders, professionals, and organizations with practical capability programs and structured strategy canvases that turn concepts into sustained operational impact.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
