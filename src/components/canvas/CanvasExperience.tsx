"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { SlidingMedia } from "../ui/SlidingMedia";
import { CanvasEventsSections } from "./CanvasEventsSections";
import { IdeaToExecuteSection } from "../sections/IdeaToExecuteSection";
import { SectionBackdrop } from "../sections/SectionBackdrop";
import { useLiveSiteData, useSiteImages } from "@/components/providers/PublicContentProvider";

export function CanvasExperience() {
  const siteImages = useSiteImages();
  const { corporateCanvasData } = useLiveSiteData();
  return (
    <div className="bg-[#F5F8F6] text-[#202A39]">
      {/* 1. Architectural Dusk Event Scene Hero */}
      <section className="relative flex min-h-svh flex-col overflow-hidden bg-[#142D3D] pt-16 text-[#F5F8F6] md:min-h-dvh sm:justify-center sm:pt-24 sm:pb-12">
        <div className="pointer-events-none absolute inset-0">
          <ParallaxLayer fill hero speed={110} scaleRange={[1.04, 1.2]}>
            <SlidingMedia
              src={siteImages.canvasHero}
              slot="canvasHero"
              alt="Lakeside sunset corporate retreat pavilion with guests gathered around firepits and warm string lights"
              preload
              fetchPriority="high"
              decoding="sync"
              sizes="100vw"
              variant="slide"
              showIndicators={false}
              className="object-cover object-center sm:object-[60%_center]"
            />
          </ParallaxLayer>
          {/* Mobile vertical cinema scrim matching Home hero contrast */}
          <div
            className="absolute inset-0 sm:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,45,61,0.84) 0%, rgba(20,45,61,0.55) 48%, rgba(20,45,61,0.78) 78%, #142D3D 96%)",
            }}
          />
          <div
            className="hidden sm:block sm:absolute sm:inset-0"
            style={{
              background:
                "linear-gradient(90deg, #142D3D 0%, rgba(20,45,61,0.92) 34%, rgba(20,45,61,0.58) 58%, rgba(20,45,61,0.14) 84%, rgba(20,45,61,0.32) 100%)",
            }}
          />
          <div
            className="hidden sm:block sm:absolute sm:inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,45,61,0.45) 0%, rgba(20,45,61,0) 24%, rgba(20,45,61,0.28) 78%, rgba(20,45,61,0.88) 100%)",
            }}
          />
        </div>

        <SectionBackdrop theme="canvas-hero" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pt-3 pb-7 sm:my-auto sm:block sm:flex-none sm:px-8 sm:py-0">
          <div className="flex flex-1 flex-col justify-between sm:block sm:max-w-3xl">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#A7E4D1] sm:mb-5">
              <span className="h-[1px] w-5 bg-[#FFCA20]" />
              <span>EQ14 Corporate Canvas · India &amp; International</span>
            </div>

            <ParallaxLayer hero speed={-48} className="my-auto py-3 sm:my-0 sm:py-0">
              <SplitTextReveal
                as="h1"
                lines={corporateCanvasData.hero.headlineLines}
                immediate
                lineClassName="mt-2 first:mt-0 sm:mt-0"
                className="font-[family-name:var(--font-sora)] text-[clamp(2.45rem,10.5vw,3.55rem)] font-medium leading-[1.05] tracking-[-0.028em] text-white sm:text-[clamp(1.75rem,4.4vw,4rem)] sm:leading-[1.08]"
              />

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#D7E6E2] sm:mt-6 sm:text-lg">
                {corporateCanvasData.hero.supportingCopy}
              </p>
            </ParallaxLayer>

            <div className="flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href={corporateCanvasData.hero.primaryCta.href}
                className="eq14-btn-hover inline-flex h-12 w-full items-center justify-between rounded-lg border border-transparent bg-[#F5F8F6] px-5 text-sm font-medium text-[#142D3D] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors duration-150 hover:border-[#FFCA20] hover:bg-white sm:h-11 sm:w-auto sm:justify-center sm:gap-1.5"
              >
                <span className="truncate">{corporateCanvasData.hero.primaryCta.label}</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                href={corporateCanvasData.hero.secondaryCta.href}
                className="eq14-btn-hover inline-flex h-12 w-full items-center justify-between rounded-lg border border-white/20 bg-[#142D3D]/65 px-5 text-sm font-medium text-[#F5F8F6] backdrop-blur-xs transition-colors hover:border-[#FFCA20] hover:bg-[#142D3D]/85 sm:h-11 sm:w-auto sm:justify-center"
              >
                <span className="truncate">{corporateCanvasData.hero.secondaryCta.label}</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 shrink-0 sm:hidden" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CanvasEventsSections />

      {/* EQ14 Idea to Execute: From Concept to Completion */}
      <IdeaToExecuteSection tone="canvas" />
    </div>
  );
}
