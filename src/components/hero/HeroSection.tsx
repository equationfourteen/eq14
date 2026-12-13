"use client";

import React from "react";
import { heroContent } from "@/data/home";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { MagneticButton } from "../animations/MagneticButton";
import { TypewriterPhrases } from "./TypewriterPhrases";

export function HeroSection() {
  return (
    <section className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-[#101B33] pt-16 text-[#F4F6F9] md:min-h-dvh">
      {/* Cinematic Video Hero Backdrop — Right-aligned, autoplay muted loop */}
      <div className="pointer-events-none absolute inset-0">
        <video
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-65 sm:object-right sm:opacity-95"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #101B33 0%, rgba(16,27,51,0.92) 34%, rgba(16,27,51,0.72) 55%, rgba(16,27,51,0.16) 80%, rgba(16,27,51,0.35) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,27,51,0.5) 0%, rgba(16,27,51,0) 20%, rgba(16,27,51,0.35) 78%, #101B33 100%)",
          }}
        />
      </div>

      {/* Main Editorial Content — Compact proportional sizing for mobile */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-6 sm:px-8 sm:py-9 lg:py-12">
        <div className="max-w-2xl">
          <div className="mb-2.5 sm:mb-4">
            <TypewriterPhrases className="text-[11px] font-medium text-[#B4C0D3] sm:text-sm" />
          </div>

          <SplitTextReveal
            as="h1"
            lines={heroContent.headlineLines}
            immediate
            delay={0}
            stagger={0.05}
            className="eq14-hero-title text-[#F4F6F9]"
          />

          <p className="eq14-hero-rise mt-3.5 max-w-xl text-xs leading-relaxed text-[#B4C0D3] sm:mt-6 sm:text-lg">
            {heroContent.supportingCopy}
          </p>

          <div className="eq14-hero-rise mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <MagneticButton
              href="/corporate-training"
              variant="dark-cta"
              className="h-11 w-full justify-center px-2.5 text-[11px] sm:w-auto sm:px-5 sm:text-sm"
            >
              Explore Corporate Training
            </MagneticButton>
            <MagneticButton
              href="/corporate-canvas"
              variant="outline-light"
              className="h-11 w-full justify-center px-2.5 text-[11px] sm:w-auto sm:px-5 sm:text-sm"
            >
              Explore Corporate Canvas
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
