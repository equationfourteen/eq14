import React from "react";
import { corporateTrainingExtendedData } from "@/data/divisions";

export function TrainingCapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-20 texture-training-dots bg-[#F7F8FC] py-12 text-[#202A39] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 text-xs font-medium text-[#244F91] sm:text-[13px]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-[1px] bg-[#FFCA20]"
              />
              <span>India &amp; international markets</span>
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
  );
}
