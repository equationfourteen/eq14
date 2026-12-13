"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { heroContent } from "@/data/home";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { MagneticButton } from "../animations/MagneticButton";
import { TypewriterPhrases } from "./TypewriterPhrases";

const QUICK_ROUTES = [
  { label: "Upskill teams & leaders", target: "Corporate Training", href: "/corporate-training", accent: "#367DEB" },
  { label: "Curate events & experiences", target: "Corporate Canvas", href: "/corporate-canvas", accent: "#12A88A" },
  { label: "Host summits & hackathons", target: "Events", href: "/events", accent: "#FFCA20" },
  { label: "Explore EQ14 advisory", target: "About EQ14", href: "/#about", accent: "#B99A62" },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-[500px] flex-col justify-between overflow-hidden bg-[#101B33] pt-18 text-[#F4F6F9] sm:min-h-[680px] sm:pt-24 lg:min-h-[780px]">
      {/* Cinematic Video Hero Backdrop — Right-aligned, autoplay muted loop */}
      <div className="pointer-events-none absolute inset-0">
        <video
          className="absolute inset-0 h-full w-full object-cover object-right opacity-55 sm:opacity-95"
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
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-9 sm:px-8 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="mb-2.5 flex items-start gap-2 text-[11px] font-medium text-[#B4C0D3] sm:mb-4 sm:text-sm">
            <span
              aria-hidden="true"
              className="eq14-accent-mark mt-[0.45em]"
            />
            <TypewriterPhrases className="text-[#B4C0D3]" />
          </p>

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

      {/* Quick Role / Goal Router Strip — 2x2 Grid on Mobile, 4-col on Desktop */}
      <div className="relative z-10 border-t border-white/10 bg-[#0B1426]/90 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 sm:px-8 lg:grid-cols-4 lg:divide-y-0">
          {QUICK_ROUTES.map((route) => (
            <Link
              key={route.target}
              href={route.href}
              className="group flex min-h-[54px] items-center justify-between gap-2 px-3 py-2.5 transition-colors duration-150 hover:bg-white/5 sm:min-h-[60px] sm:px-4 sm:py-3 lg:first:pl-0"
            >
              <div className="min-w-0">
                <div className="truncate text-[10px] text-[#7F8FA8] sm:text-[11px]">
                  {route.label}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-[#F4F6F9] group-hover:text-white sm:gap-2 sm:text-xs">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: route.accent }}
                  />
                  <span className="truncate">{route.target}</span>
                </div>
              </div>
              <ArrowRight
                strokeWidth={1.5}
                className="h-3.5 w-3.5 shrink-0 text-[#7F8FA8] transition-transform group-hover:translate-x-0.5 group-hover:text-white"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
