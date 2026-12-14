"use client";

import React from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../animations/ScrollReveal";
import { usePublicContent } from "../providers/PublicContentProvider";

export function AboutSection() {
  const {
    siteContent: { about },
  } = usePublicContent();

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#F4F6F9] py-8 text-[#202A39] sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:space-y-10 sm:px-8">
        <SectionHeader
          eyebrow={about.eyebrow}
          title={about.title}
          subtitle={about.statementParagraphs}
        />

        {/* Vision & Mission — 2-col side-by-side on mobile */}
        <ScrollReveal>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#101B33]/10 bg-white p-3.5 sm:rounded-2xl sm:p-7">
              <div className="text-[11px] font-medium text-[#243B60] sm:text-xs">Vision</div>
              <h3 className="mt-1 font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-[#101B33] sm:mt-2 sm:text-xl">
                {about.visionTitle}
              </h3>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#435066] sm:mt-3 sm:text-sm">
                {about.visionBody}
              </p>
            </div>

            <div className="rounded-xl border border-[#101B33]/10 bg-white p-3.5 sm:rounded-2xl sm:p-7">
              <div className="text-[11px] font-medium text-[#087F82] sm:text-xs">Mission</div>
              <h3 className="mt-1 font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-[#101B33] sm:mt-2 sm:text-xl">
                {about.missionTitle}
              </h3>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#435066] sm:mt-3 sm:text-sm">
                {about.missionBody}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
