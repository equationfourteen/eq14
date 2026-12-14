import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ContactWorkspace } from "@/components/forms/ContactWorkspace";
import { ContactDetailsCards } from "@/components/forms/ContactDetailsCards";
import { FormAsideMedia } from "@/components/forms/FormAsideMedia";

export const metadata: Metadata = {
  title: "Contact EQ14",
  description:
    "Connect with EQ14 Corporate Training or EQ14 Corporate Canvas for workforce programs, strategy workshops, and business transformation.",
};

export default function ContactPage() {
  const inquiryIntro = (
    <>
      <p className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-[#8A6D2F] uppercase sm:text-[11px]">
        <span aria-hidden="true" className="eq14-accent-mark" />
        <span>Executive inquiry desk</span>
      </p>
      <h1 className="eq14-section-title mt-2 text-[#101B33]">
        Start a conversation with EQ14
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#435066] lg:mt-4">
        Reach out to tailor a workforce cohort through EQ14 Corporate Training, facilitate a strategic framework with EQ14 Corporate Canvas, or explore advisory and events.
      </p>
    </>
  );

  const inquiryDetails = (
    <>
      <FormAsideMedia className="mt-6 hidden lg:block" />

      <div className="space-y-5 lg:mt-6 lg:space-y-6">
        <div className="rounded-xl border border-[#101B33]/10 bg-white/70 p-4">
          <p className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.16em] text-[#8B98AC] uppercase">
            <span aria-hidden="true" className="eq14-accent-mark" />
            What happens next
          </p>
          <ol className="mt-3 space-y-2.5">
            {[
              "We review your requirement and context.",
              "Our team proposes a tailored program design.",
              "You get a scoped plan with timeline and pricing.",
            ].map((step, index) => (
              <li key={step} className="flex gap-2.5 text-xs leading-relaxed text-[#5B6A80]">
                <span className="eq14-index-chip eq14-index-chip--sm mt-[1px] shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <ContactDetailsCards />
      </div>
    </>
  );

  return (
    <div className="relative overflow-hidden bg-[#F4F6F9] pt-24 pb-12 sm:pb-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#FFCA20]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-[#367DEB]/8 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white sm:rounded-3xl">
              <div className="h-[3px] w-full bg-gradient-to-r from-[#FFCA20] via-[#FFCA20]/45 to-transparent" />
              <div className="space-y-4 px-6 py-10 sm:px-9">
                <div className="eq14-skeleton h-3 w-32 rounded" />
                <div className="eq14-skeleton h-6 w-2/3 rounded" />
                <div className="eq14-skeleton h-3 w-full rounded" />
                <div className="grid gap-4 pt-4 sm:grid-cols-2">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="eq14-skeleton h-11 rounded-xl"
                    />
                  ))}
                </div>
              </div>
            </div>
          }
        >
          <ContactWorkspace intro={inquiryIntro} details={inquiryDetails} />
        </Suspense>
      </div>
    </div>
  );
}
