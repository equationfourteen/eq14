"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Users } from "lucide-react";
import { SectionBackdrop } from "./SectionBackdrop";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { SlidingMedia } from "../ui/SlidingMedia";
import { RichText } from "@/components/ui/RichText";
import { useLiveSiteData, useSiteImages } from "@/components/providers/PublicContentProvider";

export function DivisionsStripSection() {
  const siteImages = useSiteImages();
  const { ui: liveUi } = useLiveSiteData();
  const ui = liveUi.divisionsStrip;
  return (
    <section
      id="divisions"
      className="relative scroll-mt-20 overflow-hidden border-b border-[#244F91]/10 bg-[#F7F8FC] py-8 text-[#202A39] sm:py-10 lg:py-12"
    >
      <SectionBackdrop theme="divisions-dual" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end sm:gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs font-medium text-[#244F91] sm:text-[13px]">
              <span aria-hidden="true" className="eq14-accent-mark" />
              <span><RichText text={ui.eyebrow} /></span>
            </p>
            <h2 className="eq14-section-title mt-1 text-[#202A39] sm:mt-1.5">
              <RichText text={ui.heading} />
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#435066] sm:text-sm">
            <RichText text={ui.description} />
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-2">
          {/* Division 01: EQ14 Corporate Training — 2-col mobile cards + side split on sm+ */}
          <Link
            href="/corporate-training"
            className="group relative grid grid-cols-1 overflow-hidden rounded-xl border border-[#367DEB]/35 bg-[#172542] shadow-[0_14px_32px_-18px_rgba(16,27,51,0.45)] transition-[border-color,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#367DEB] hover:bg-[#1B2D50] sm:grid-cols-12 sm:rounded-2xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 sm:order-last sm:col-span-4 sm:aspect-auto sm:min-h-[190px] sm:border-b-0 sm:border-l">
              <ParallaxLayer fill speed={42} scaleRange={[1.05, 1.01]}>
                <SlidingMedia
                  src={siteImages.trainingWorkshop}
                  slot="trainingWorkshop"
                  alt={ui.training.imageAlt}
                  loading="lazy"
                  sizes="(max-width: 639px) 50vw, 220px"
                  interactiveIndicators={false}
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </ParallaxLayer>
            </div>

            <div className="flex flex-col justify-between p-3 sm:col-span-8 sm:p-6">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#93C5FD] sm:gap-2 sm:text-xs">
                  <Users strokeWidth={1.5} className="h-3 w-3 shrink-0 text-[#FFCA20] sm:h-3.5 sm:w-3.5" />
                  <span className="truncate"><RichText text={ui.training.badge} /></span>
                </div>
                <h3 className="mt-1.5 font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-white sm:mt-2.5 sm:text-2xl">
                  <RichText text={ui.training.title} />
                </h3>
                <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-[#B4C0D3] sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                  <RichText text={ui.training.description} />
                </p>
              </div>

              <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-white transition-transform duration-150 group-hover:translate-x-0.5 sm:mt-5 sm:min-h-[36px] sm:gap-1.5 sm:text-sm">
                <span><RichText text={ui.training.cta} /></span>
                <ArrowRight strokeWidth={1.5} className="h-3 w-3 shrink-0 text-[#FFCA20] sm:h-4 sm:w-4" />
              </div>
            </div>
          </Link>

          {/* Division 02: EQ14 Corporate Canvas — 2-col mobile cards + side split on sm+ */}
          <Link
            href="/corporate-canvas"
            className="group relative grid grid-cols-1 overflow-hidden rounded-xl border border-[#12A88A]/35 bg-[#142D3D] shadow-[0_14px_32px_-18px_rgba(20,45,61,0.45)] transition-[border-color,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#12A88A] hover:bg-[#163649] sm:grid-cols-12 sm:rounded-2xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 sm:order-last sm:col-span-4 sm:aspect-auto sm:min-h-[190px] sm:border-b-0 sm:border-l">
              <ParallaxLayer fill speed={42} scaleRange={[1.05, 1.01]}>
                <SlidingMedia
                  src={siteImages.canvasCard}
                  slot="canvasCard"
                  alt={ui.canvas.imageAlt}
                  loading="lazy"
                  sizes="(max-width: 639px) 50vw, 220px"
                  interactiveIndicators={false}
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </ParallaxLayer>
            </div>

            <div className="flex flex-col justify-between p-3 sm:col-span-8 sm:p-6">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#A7E4D1] sm:gap-2 sm:text-xs">
                  <Compass strokeWidth={1.5} className="h-3 w-3 shrink-0 text-[#C5A66A] sm:h-3.5 sm:w-3.5" />
                  <span className="truncate"><RichText text={ui.canvas.badge} /></span>
                </div>
                <h3 className="mt-1.5 font-[family-name:var(--font-sora)] text-sm font-medium leading-snug text-white sm:mt-2.5 sm:text-2xl">
                  <RichText text={ui.canvas.title} />
                </h3>
                <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-[#B4C0D3] sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                  <RichText text={ui.canvas.description} />
                </p>
              </div>

              <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-white transition-transform duration-150 group-hover:translate-x-0.5 sm:mt-5 sm:min-h-[36px] sm:gap-1.5 sm:text-sm">
                <span><RichText text={ui.canvas.cta} /></span>
                <ArrowRight strokeWidth={1.5} className="h-3 w-3 shrink-0 text-[#A7E4D1] sm:h-4 sm:w-4" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
