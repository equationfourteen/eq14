"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Users } from "lucide-react";
import { heroContent } from "@/data/home";
import { SplitTextReveal } from "../animations/SplitTextReveal";

const QUICK_ROUTES = [
  { label: "Upskill teams & leaders", target: "Corporate Training", href: "/corporate-training", accent: "#367DEB" },
  { label: "Design strategy & AI", target: "Corporate Canvas", href: "/corporate-canvas", accent: "#12A88A" },
  { label: "Host summits & hackathons", target: "Events", href: "/events", accent: "#C28A43" },
  { label: "Explore EQ14 advisory", target: "About EQ14", href: "/about", accent: "#B99A62" },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-[760px] flex-col justify-between overflow-hidden bg-[#101B33] pt-24 text-[#F4F6F9] lg:min-h-[840px]">
      {/* Architectural Navy Hero Scene — Preloaded + High Fetch Priority */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-architecture.webp"
          alt="Minimalist navy anodized architectural sculpture"
          fill
          preload
          fetchPriority="high"
          decoding="sync"
          sizes="100vw"
          className="object-cover object-right opacity-90"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #101B33 0%, #101B33 36%, rgba(16,27,51,0.78) 56%, rgba(16,27,51,0.28) 82%, rgba(16,27,51,0.5) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,27,51,0.5) 0%, rgba(16,27,51,0) 20%, rgba(16,27,51,0.4) 75%, #101B33 100%)",
          }}
        />
      </div>

      {/* Main Headline & Two Distinct Visual Division Cards — Immediately visible on SSR */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-8 pb-10 sm:px-8 lg:pt-14">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium text-[#B4C0D3]">
            EQ14 · Corporate Growth &amp; Innovation · Empower. Evolve. Execute.
          </p>

          <SplitTextReveal
            as="h1"
            lines={heroContent.headlineLines}
            immediate
            delay={0}
            stagger={0.05}
            className="eq14-hero-title text-[#F4F6F9]"
          />

          <p className="eq14-hero-rise mt-5 max-w-2xl text-base leading-relaxed text-[#B4C0D3] sm:text-lg">
            {heroContent.supportingCopy}
          </p>
        </div>

        {/* Two Equal, Visually Distinct Division Cards — eager-loaded thumbnails in viewport */}
        <div className="eq14-hero-rise mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Division 01: EQ14 Corporate Training */}
          <Link
            href="/corporate-training"
            className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-[#367DEB]/35 bg-[#172542]/92 backdrop-blur-md transition-[border-color,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#367DEB] hover:bg-[#1B2D50] sm:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-6 sm:col-span-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#93C5FD]">
                  <Users strokeWidth={1.5} className="h-3.5 w-3.5 text-[#F29A38]" />
                  <span>Division 01 · People &amp; Leadership</span>
                </div>
                <h2 className="mt-2.5 font-[family-name:var(--font-sora)] text-xl font-medium text-white sm:text-2xl">
                  EQ14 Corporate Training
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B4C0D3]">
                  Human-centric workforce learning, leadership cohorts, communication mastery, and AI skills.
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white transition-transform duration-150 group-hover:translate-x-0.5">
                <span>Explore Corporate Training</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-[#F29A38]" />
              </div>
            </div>

            <div className="relative hidden min-h-[180px] border-l border-white/10 sm:col-span-4 sm:block">
              <Image
                src="/images/training-workshop.webp"
                alt="Corporate leadership workshop"
                fill
                loading="eager"
                sizes="220px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Division 02: EQ14 Corporate Canvas */}
          <Link
            href="/corporate-canvas"
            className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-[#12A88A]/35 bg-[#142D3D]/92 backdrop-blur-md transition-[border-color,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#12A88A] hover:bg-[#163649] sm:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-6 sm:col-span-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#A7E4D1]">
                  <Compass strokeWidth={1.5} className="h-3.5 w-3.5 text-[#C5A66A]" />
                  <span>Division 02 · Strategy &amp; Innovation</span>
                </div>
                <h2 className="mt-2.5 font-[family-name:var(--font-sora)] text-xl font-medium text-white sm:text-2xl">
                  EQ14 Corporate Canvas
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B4C0D3]">
                  12 interactive business canvases, AI transformation design, and Idea-to-Execute roadmaps.
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white transition-transform duration-150 group-hover:translate-x-0.5">
                <span>Explore Corporate Canvas</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-[#A7E4D1]" />
              </div>
            </div>

            <div className="relative hidden min-h-[180px] border-l border-white/10 sm:col-span-4 sm:block">
              <Image
                src="/images/canvas-strategy.webp"
                alt="Modular architectural strategy framework"
                fill
                loading="eager"
                sizes="220px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>
        </div>
      </div>

      {/* Quick Role / Goal Router Strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#0B1426]/85 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-8 lg:grid-cols-4">
          {QUICK_ROUTES.map((route) => (
            <Link
              key={route.target}
              href={route.href}
              className="group flex items-center justify-between gap-3 py-3.5 pr-4 transition-colors duration-150 sm:px-4 sm:first:pl-0"
            >
              <div>
                <div className="text-[11px] text-[#7F8FA8]">{route.label}</div>
                <div className="mt-0.5 flex items-center gap-2 text-xs font-medium text-[#F4F6F9] group-hover:text-white">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: route.accent }}
                  />
                  <span>{route.target}</span>
                </div>
              </div>
              <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5 text-[#7F8FA8] transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
