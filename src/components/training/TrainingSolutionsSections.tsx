"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { corporateTrainingExtendedData } from "@/data/divisions";
import { ScrollReveal } from "../animations/ScrollReveal";
import { cn } from "@/lib/utils";

export function TrainingSolutionsSections() {
  const [activeTrackId, setActiveTrackId] = useState<string>(
    corporateTrainingExtendedData.tracks[0].id
  );

  const activeTrack =
    corporateTrainingExtendedData.tracks.find((t) => t.id === activeTrackId) ??
    corporateTrainingExtendedData.tracks[0];

  return (
    <>
      {/* New Section 1: Capabilities, TNA & Delivery Formats */}
      <section className="texture-training-dots bg-[#F7F8FC] py-12 text-[#202A39] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#244F91] sm:text-[13px]">
                India &amp; international markets
              </p>
              <h2 className="eq14-section-title mt-1.5 text-[#202A39] sm:mt-2">
                {corporateTrainingExtendedData.heading}
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#435066] sm:mt-4 sm:text-base">
                {corporateTrainingExtendedData.visionStatement}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#435066] sm:mt-4 sm:text-[15px]">
                {corporateTrainingExtendedData.deliveryAndTna}
              </p>
            </div>

            <div className="rounded-xl border border-[#244F91]/15 bg-white p-4 sm:rounded-2xl sm:p-7 lg:col-span-5">
              <div className="text-[11px] font-medium text-[#244F91] sm:text-xs">
                Customised delivery formats
              </div>
              <h3 className="mt-1.5 font-[family-name:var(--font-sora)] text-base font-medium text-[#202A39] sm:mt-2 sm:text-lg">
                Training Needs Analysis (TNA) &amp; multi-modal delivery
              </h3>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#435066] sm:mt-2 sm:text-xs">
                Every intervention begins with identifying skill gaps and competency requirements aligned with organisational goals.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                {corporateTrainingExtendedData.deliveryModes.map((mode) => (
                  <span
                    key={mode}
                    className="rounded-lg border border-[#244F91]/15 bg-[#F7F8FC] px-2.5 py-1 text-[11px] font-medium text-[#244F91] sm:px-3 sm:py-1.5 sm:text-xs"
                  >
                    {mode}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Section 2: CXOs ETHOS & Corporate Workforce Development */}
      <section className="bg-white py-12 text-[#202A39] sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#367DEB] sm:text-[13px]">
                Specialised practice tracks
              </p>
              <h2 className="eq14-section-title mt-1.5 text-[#202A39] sm:mt-2">
                Executive leadership and workforce excellence
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2">
              {corporateTrainingExtendedData.tracks.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrackId(track.id)}
                  className={cn(
                    "min-h-[42px] rounded-lg border px-2.5 text-[11px] font-medium transition-colors sm:min-h-0 sm:h-10 sm:px-4 sm:text-xs",
                    activeTrackId === track.id
                      ? "border-[#244F91] bg-[#244F91] text-white"
                      : "border-[#101B33]/12 bg-[#F7F8FC] text-[#435066] hover:border-[#244F91]/40"
                  )}
                >
                  {track.number}. {track.title}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-8 lg:grid-cols-12">
            {/* Active Practice Overview */}
            <div
              className="flex flex-col justify-between rounded-xl border border-[#101B33]/10 bg-[#F7F8FC] p-4 sm:rounded-2xl sm:p-7 lg:col-span-5"
              style={{ borderTopWidth: "3px", borderTopColor: activeTrack.accent }}
            >
              <div>
                <div className="flex items-center justify-between text-[11px] sm:text-xs">
                  <span
                    className="eq14-metric-num font-semibold"
                    style={{ color: activeTrack.accent }}
                  >
                    Track {activeTrack.number}
                  </span>
                  <span className="text-[#66748A]">{activeTrack.pillarsLabel}</span>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-sora)] text-lg font-medium text-[#202A39] sm:mt-3 sm:text-2xl">
                  {activeTrack.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#244F91] sm:text-sm">
                  {activeTrack.subtitle}
                </p>
                <p className="mt-3 text-xs font-medium text-[#202A39] sm:mt-4 sm:text-sm">
                  {activeTrack.tagline}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#435066] sm:mt-2.5 sm:text-sm">
                  {activeTrack.description}
                </p>
              </div>

              <div className="mt-5 border-t border-[#101B33]/10 pt-4 sm:mt-8 sm:pt-5">
                <Link
                  href={`/contact?division=training&scope=${encodeURIComponent(activeTrack.title)}`}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#244F91] px-4 text-xs font-medium text-white transition-colors hover:bg-[#367DEB] sm:min-h-0 sm:h-10 sm:w-auto"
                >
                  <span>Inquire about {activeTrack.title}</span>
                  <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Key Focus Areas Grid — 2-col on mobile */}
            <div className="rounded-xl border border-[#101B33]/10 bg-white p-4 sm:rounded-2xl sm:p-7 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#101B33]/10 pb-3 sm:pb-4">
                <span className="font-[family-name:var(--font-sora)] text-sm font-medium text-[#202A39] sm:text-base">
                  Key focus areas
                </span>
                <span className="eq14-metric-num text-[11px] text-[#66748A] sm:text-xs">
                  {activeTrack.focusAreas.length} modules
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3">
                {activeTrack.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-start gap-1.5 rounded-lg border border-[#101B33]/8 bg-[#F7F8FC]/65 px-2.5 py-2 text-[11px] leading-snug text-[#202A39] sm:gap-2.5 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
                  >
                    <Check
                      strokeWidth={1.5}
                      className="mt-0.5 h-3 w-3 shrink-0 sm:h-4 sm:w-4"
                      style={{ color: activeTrack.accent }}
                    />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Section 3: Our Learning Formats & Markets Served */}
      <section className="bg-[#244F91] py-12 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium text-[#F29A38] sm:text-[13px]">
                  Delivery scale
                </p>
                <h2 className="eq14-section-title mt-1.5 text-white sm:mt-2">
                  {corporateTrainingExtendedData.learningFormats.title}
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-white/85 sm:mt-4 sm:text-base">
                  {corporateTrainingExtendedData.learningFormats.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:col-span-6">
                <div className="rounded-xl border border-white/15 bg-[#1B3C70] p-3.5 sm:rounded-2xl sm:p-6">
                  <div className="text-[11px] font-medium text-[#F29A38] sm:text-xs">
                    Learning formats
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-[11px] text-white/90 sm:mt-4 sm:space-y-2 sm:text-sm">
                    {corporateTrainingExtendedData.learningFormats.formats.map(
                      (fmt) => (
                        <li key={fmt} className="flex items-start gap-1.5 sm:items-center sm:gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F29A38] sm:mt-0" />
                          <span>{fmt}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/15 bg-[#1B3C70] p-3.5 sm:rounded-2xl sm:p-6">
                  <div className="text-[11px] font-medium text-[#93C5FD] sm:text-xs">
                    Organisations served
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-[11px] text-white/90 sm:mt-4 sm:space-y-2 sm:text-sm">
                    {corporateTrainingExtendedData.learningFormats.audiences.map(
                      (aud) => (
                        <li key={aud} className="flex items-start gap-1.5 sm:items-center sm:gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#367DEB] sm:mt-0" />
                          <span>{aud}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
