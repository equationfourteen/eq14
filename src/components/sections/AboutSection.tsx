"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../animations/ScrollReveal";

const CORE_VALUES = [
  {
    code: "01",
    title: "Strategic Clarity",
    detail:
      "Every learning intervention and advisory engagement starts with clearly defined business outcomes.",
  },
  {
    code: "02",
    title: "Human-Centric Execution",
    detail:
      "Systems succeed when leaders, managers, and teams are equipped to adopt them with confidence.",
  },
  {
    code: "03",
    title: "Applied Innovation",
    detail:
      "Emerging frameworks and AI capabilities are grounded in commercial and operational feasibility.",
  },
  {
    code: "04",
    title: "Verifiable Integrity",
    detail:
      "We distinguish active offerings from conceptual programs and publish only verified outcomes.",
  },
];

const DIRECTORY_SLOTS = [
  {
    role: "Executive Leadership",
    detail:
      "Founder & managing leadership profiles (ready for verified bios and credentials).",
  },
  {
    role: "Trainer & Subject-Matter Network",
    detail:
      "Certified corporate facilitators, industry practitioners, and strategy advisors.",
  },
  {
    role: "Institutional & Corporate Partnerships",
    detail:
      "Confirmed enterprise, academic, and industry alliance announcements.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#F4F6F9] py-12 text-[#202A39] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:space-y-10 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="About EQ14"
            title="Building Capabilities. Creating Possibilities."
            subtitle={siteConfig.brandStatement}
          />
          <Link
            href="/contact"
            className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-[#FFCA20]/65 bg-[#101B33] hover:border-[#FFCA20] px-4 text-xs font-medium text-white transition-colors hover:bg-[#243B60] sm:min-h-0 sm:h-10 sm:w-auto sm:text-sm lg:self-auto"
          >
            <span>Partner with EQ14</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
          </Link>
        </div>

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

        {/* Core Values — 2x2 Grid on mobile */}
        <ScrollReveal delay={0.05}>
          <div className="rounded-xl border border-[#101B33]/10 bg-white p-4 sm:rounded-2xl sm:p-8">
            <div className="flex flex-col justify-between gap-1 border-b border-[#101B33]/10 pb-3 sm:flex-row sm:items-center sm:gap-2 sm:pb-4">
              <h3 className="font-[family-name:var(--font-sora)] text-base font-medium text-[#101B33] sm:text-lg">
                Operating principles
              </h3>
              <span className="text-[11px] text-[#66748A] sm:text-xs">Core values</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3.5 sm:mt-6 sm:gap-6 lg:grid-cols-4">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.code}
                  className="border-t-2 border-[#FFCA20] pt-3 sm:pt-4"
                >
                  <span className="eq14-metric-num text-[11px] font-medium text-[#66748A] sm:text-xs">
                    {val.code}
                  </span>
                  <h4 className="mt-1 font-[family-name:var(--font-sora)] text-xs font-medium text-[#101B33] sm:mt-2 sm:text-base">
                    {val.title}
                  </h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#435066] sm:mt-2 sm:text-xs">
                    {val.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Leadership, Trainer Network & Partnerships Directory */}
        <ScrollReveal delay={0.08}>
          <div className="rounded-xl border border-[#101B33]/10 bg-white p-4 sm:rounded-2xl sm:p-8">
            <div className="flex flex-col justify-between gap-2 border-b border-[#101B33]/10 pb-3 sm:flex-row sm:items-end sm:gap-3 sm:pb-4">
              <div>
                <h3 className="font-[family-name:var(--font-sora)] text-base font-medium text-[#101B33] sm:text-lg">
                  Leadership, trainer network &amp; partnerships
                </h3>
                <p className="mt-1 text-[11px] text-[#66748A] sm:text-xs">
                  {siteConfig.placeholders.leadershipNote}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-5 md:grid-cols-3">
              {DIRECTORY_SLOTS.map((slot) => (
                <div
                  key={slot.role}
                  className="rounded-xl border border-dashed border-[#101B33]/18 bg-[#F4F6F9]/60 p-3 last:col-span-2 sm:p-5 md:last:col-span-1"
                >
                  <div className="font-[family-name:var(--font-sora)] text-xs font-medium text-[#101B33] sm:text-sm">
                    {slot.role}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#66748A] sm:mt-2 sm:text-xs">
                    {slot.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
