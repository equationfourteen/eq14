import React from "react";
import { corporateTrainingExtendedData } from "@/data/divisions";
import { ScrollReveal } from "../animations/ScrollReveal";

export function LearningFormatsSection() {
  return (
    <section
      id="learning-formats"
      className="scroll-mt-20 bg-[#244F91] py-12 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="flex items-center gap-2 text-xs font-medium text-[#FFCA20] sm:text-[13px]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-[1px] bg-[#FFCA20]"
                />
                <span>Delivery scale</span>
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
  );
}
