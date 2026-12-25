"use client";

import { ParallaxLayer } from "@/components/animations/ParallaxLayer";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useLiveSiteData } from "@/components/providers/PublicContentProvider";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "../sections/SectionBackdrop";
import { RichText } from "@/components/ui/RichText";

interface TrainingSolutionsSectionsProps {
  activeTrackId: string;
}

export function TrainingSolutionsSections({
  activeTrackId,
}: TrainingSolutionsSectionsProps) {
  const { corporateTrainingExtendedData, ui: uiContent } = useLiveSiteData();
  const activeTrack =
    corporateTrainingExtendedData.tracks.find((t) => t.id === activeTrackId) ??
    corporateTrainingExtendedData.tracks[0];

  return (
    <>
      {/* CXO ETHOS & Corporate Workforce Development */}
      <section
        id="practice-tracks"
        className="relative scroll-mt-20 overflow-hidden bg-white py-8 text-[#202A39] sm:py-10 lg:py-12"
      >
        <SectionBackdrop theme="training-tracks" accentColor={activeTrack.accent} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <ParallaxLayer speed={-18}>
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-medium text-[#244F91] sm:text-[13px]">
              <span
                aria-hidden="true"
                className="eq14-accent-mark"
              />
              <span><RichText text={uiContent.trainingSections.tracksEyebrow} /></span>
            </p>
            <h2 className="eq14-section-title mt-1.5 text-[#202A39] sm:mt-2">
              <RichText text={uiContent.trainingSections.tracksHeading} />
            </h2>
          </div>
          </ParallaxLayer>

          {corporateTrainingExtendedData.tracks.map((track) => {
            const isActive = track.id === activeTrack.id;
            return (
              <div
                key={track.id}
                role="tabpanel"
                id={`track-panel-${track.id}`}
                aria-labelledby={`track-tab-${track.id}`}
                hidden={!isActive}
                className={cn(
                  "mt-6 gap-5 transition-opacity duration-200 sm:mt-8 sm:gap-8 lg:grid-cols-12",
                  isActive ? "grid grid-cols-1 opacity-100" : "hidden opacity-0"
                )}
              >
                {/* Practice Overview */}
                <ParallaxLayer speed={14} className="lg:col-span-5">
                <div
                  className="flex h-full flex-col justify-between rounded-xl border border-[#101B33]/10 bg-[#F7F8FC] p-4 transition-all duration-300 hover:shadow-md sm:rounded-2xl sm:p-7"
                  style={{ borderTopWidth: "3px", borderTopColor: track.accent }}
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] sm:text-xs">
                      <span
                        className="flex items-center gap-1.5 eq14-metric-num font-semibold"
                        style={{ color: track.accent }}
                      >
                        Track <span className="eq14-index-chip eq14-index-chip--sm">{track.number}</span>
                      </span>
                      <span className="text-[#66748A]">{track.pillarsLabel}</span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-sora)] text-lg font-medium text-[#202A39] sm:mt-3 sm:text-2xl">
                      {track.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#244F91] sm:text-sm">
                      {track.subtitle}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#202A39] sm:mt-4 sm:text-sm">
                      {track.tagline}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#435066] sm:mt-2.5 sm:text-sm">
                      {track.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#101B33]/10 pt-4 sm:mt-8 sm:pt-5">
                    <Link
                      href={`/contact?division=training&scope=${encodeURIComponent(track.title)}`}
                      className="eq14-btn-hover inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-transparent bg-[#244F91] hover:border-[#FFCA20] px-4 text-xs font-medium text-white transition-colors hover:bg-[#367DEB] sm:min-h-0 sm:h-10 sm:w-auto"
                    >
                      <span>Inquire about {track.title}</span>
                      <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                </ParallaxLayer>

                {/* Key Focus Areas Grid — 2-col on mobile */}
                <ParallaxLayer speed={-10} className="lg:col-span-7">
                <div className="h-full rounded-xl border border-[#101B33]/10 bg-white p-4 sm:rounded-2xl sm:p-7">
                  <div className="flex items-center justify-between border-b border-[#101B33]/10 pb-3 sm:pb-4">
                    <span className="font-[family-name:var(--font-sora)] text-sm font-medium text-[#202A39] sm:text-base">
                      <RichText text={uiContent.trainingSections.focusAreasLabel} />
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3">
                    {track.focusAreas.map((area) => (
                      <div
                        key={area}
                        className="flex items-start gap-1.5 rounded-lg border border-[#101B33]/8 bg-[#F7F8FC]/65 px-2.5 py-2 text-[11px] leading-snug text-[#202A39] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244F91]/25 hover:bg-white sm:gap-2.5 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
                      >
                        <Check
                          strokeWidth={1.5}
                          className="mt-0.5 h-3 w-3 shrink-0 sm:h-4 sm:w-4"
                          style={{ color: track.accent }}
                        />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
                </ParallaxLayer>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
