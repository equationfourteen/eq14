"use client";

import React from "react";
import { ScrollReveal } from "../animations/ScrollReveal";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { MagneticButton } from "../animations/MagneticButton";

export function FinalCTASection() {
  return (
    <section className="bg-[#101B33] py-12 text-[#F4F6F9] sm:py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-8">
        <ScrollReveal>
          <p className="text-xs font-medium text-[#B99A62] sm:text-sm">
            From ideas to impact
          </p>
        </ScrollReveal>

        <SplitTextReveal
          lines={["Let's create what's next."]}
          className="eq14-section-title mt-3 text-[#F4F6F9] sm:mt-4"
        />

        <ScrollReveal delay={0.1}>
          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#B4C0D3] sm:mt-4 sm:text-base">
            Whether you are building workforce capability, aligning corporate strategy, assessing AI readiness, or launching an execution roadmap, EQ14 is structured to partner with your organization.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            <MagneticButton
              href="/contact"
              variant="dark-cta"
              className="h-11 w-full justify-center px-3 text-xs sm:w-auto sm:px-5 sm:text-sm"
            >
              Start a conversation
            </MagneticButton>
            <MagneticButton
              href="/programs"
              variant="outline-light"
              className="h-11 w-full justify-center px-3 text-xs sm:w-auto sm:px-5 sm:text-sm"
            >
              Explore programs
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
