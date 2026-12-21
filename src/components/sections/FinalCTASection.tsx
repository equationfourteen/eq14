"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Building2, UserPlus } from "lucide-react";
import { ScrollReveal } from "../animations/ScrollReveal";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { SectionBackdrop } from "./SectionBackdrop";

const ENGAGEMENT_ROUTES = [
  {
    label: "Share your Training requirements",
    description: "Share your requirements",
    detail: "Tell us about your team, goals, and timeline.",
    href: "/contact?intent=industry",
    icon: Building2,
    accent: "#7FA8FF",
    accentSoft: "rgba(127,168,255,0.12)",
  },
  {
    label: "Apply as Resource Person",
    description: "Join our expert network",
    detail: "Bring your domain expertise to EQ14 engagements.",
    href: "/contact?intent=resource",
    icon: UserPlus,
    accent: "#7FD9C4",
    accentSoft: "rgba(127,217,196,0.12)",
  },
];

export function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-[#101B33] py-8 text-[#F4F6F9] sm:py-10 lg:py-12">
      <SectionBackdrop theme="final-cta" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-8">
        <ScrollReveal>
          <p className="text-xs font-medium text-[#FFCA20] sm:text-sm">
            From ideas to impact
          </p>
        </ScrollReveal>

        <SplitTextReveal
          lines={["Let's create what's next"]}
          className="eq14-section-title mt-3 text-[#F4F6F9] sm:mt-4"
        />

        <ScrollReveal delay={0.1}>
          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#B4C0D3] sm:mt-4 sm:text-base">
            Whether you are building workforce capability, aligning corporate strategy, assessing AI readiness, or launching an execution roadmap, EQ14 is structured to partner with your organization.
          </p>
        </ScrollReveal>

        <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-2.5 text-left sm:mt-8 sm:grid-cols-2 sm:gap-4">
          {ENGAGEMENT_ROUTES.map((route, idx) => {
            const Icon = route.icon;
            return (
              <ScrollReveal key={route.label} delay={0.15 + idx * 0.06} className="h-full">
                <Link
                  href={route.href}
                  style={{ "--route-accent": route.accent } as React.CSSProperties}
                  className="group relative flex h-full items-center gap-3.5 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.07] sm:gap-4 sm:p-5"
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12"
                    style={{ backgroundColor: route.accentSoft, color: route.accent }}
                  >
                    <Icon strokeWidth={1.5} className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-[#F4F6F9] sm:text-base">
                      {route.label}
                    </span>
                    <span
                      className="mt-0.5 block text-[11px] font-medium sm:text-xs"
                      style={{ color: route.accent }}
                    >
                      {route.description}
                    </span>
                    <span className="mt-1 hidden text-xs leading-relaxed text-[#B4C0D3] sm:block">
                      {route.detail}
                    </span>
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#B4C0D3] transition-all duration-200 group-hover:border-transparent group-hover:bg-[var(--route-accent)] group-hover:text-[#101B33] sm:h-9 sm:w-9">
                    <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                  </span>

                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full"
                    style={{ backgroundColor: route.accent }}
                  />
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
