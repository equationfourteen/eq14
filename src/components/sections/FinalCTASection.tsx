"use client";

import React from "react";
import { ScrollReveal } from "../animations/ScrollReveal";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { MagneticButton } from "../animations/MagneticButton";

export function FinalCTASection() {
  return (
    <section className="bg-[#101B33] py-20 text-[#F4F6F9] lg:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <ScrollReveal>
          <p className="text-sm font-medium text-[#B99A62]">
            From ideas to impact
          </p>
        </ScrollReveal>

        <SplitTextReveal
          lines={["Let's create what's next."]}
          className="eq14-section-title mt-4 text-[#F4F6F9]"
        />

        <ScrollReveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#B4C0D3]">
            Whether you are building workforce capability, aligning corporate strategy, assessing AI readiness, or launching an execution roadmap, EQ14 is structured to partner with your organization.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton href="/contact" variant="dark-cta">
              Start a conversation
            </MagneticButton>
            <MagneticButton href="#ecosystem" variant="outline-light">
              Review ecosystem
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
