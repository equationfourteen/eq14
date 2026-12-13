import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { ContactForm } from "@/components/forms/ContactForm";
import { FormAsideMedia } from "@/components/forms/FormAsideMedia";

export const metadata: Metadata = {
  title: "Contact EQ14",
  description:
    "Connect with EQ14 Corporate Training or EQ14 Corporate Canvas for workforce programs, strategy workshops, and business transformation.",
};

export default function ContactPage() {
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
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:flex lg:flex-col lg:pt-8">
            <p className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-[#8A6D2F] uppercase sm:text-[11px]">
              <span aria-hidden="true" className="eq14-accent-mark" />
              <span>Executive inquiry desk</span>
            </p>
            <h1 className="eq14-section-title mt-2 text-[#101B33]">
              Start a conversation with EQ14
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#435066]">
              Reach out to tailor a workforce cohort through EQ14 Corporate Training, facilitate a strategic framework with EQ14 Corporate Canvas, or explore advisory and events.
            </p>

            <Suspense fallback={null}>
              <FormAsideMedia className="mt-6 hidden lg:block" />
            </Suspense>

            <div className="mt-6 space-y-6">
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

              <div className="mt-6 space-y-2">
                <a
                  href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                  className="flex items-center gap-3 rounded-xl border border-[#101B33]/10 bg-white px-4 py-3 transition-colors hover:border-[#FFCA20]"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFCA20]/18 text-[#8A6D2F]">
                    <Mail strokeWidth={1.5} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B98AC] uppercase">
                      Email
                    </span>
                    <span className="block truncate text-[13px] font-medium text-[#101B33]">
                      {siteConfig.contact.emailPlaceholder}
                    </span>
                  </span>
                </a>

                <a
                  href={`tel:${siteConfig.contact.phonePlaceholder.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 rounded-xl border border-[#101B33]/10 bg-white px-4 py-3 transition-colors hover:border-[#FFCA20]"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFCA20]/18 text-[#8A6D2F]">
                    <Phone strokeWidth={1.5} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B98AC] uppercase">
                      Phone
                    </span>
                    <span className="block truncate text-[13px] font-medium text-[#101B33]">
                      {siteConfig.contact.phonePlaceholder}
                    </span>
                  </span>
                </a>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.contact.locationPlaceholder)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[#101B33]/10 bg-white px-4 py-3 transition-colors hover:border-[#FFCA20]"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFCA20]/18 text-[#8A6D2F]">
                    <MapPin strokeWidth={1.5} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B98AC] uppercase">
                      Address
                    </span>
                    <span className="block text-[13px] font-medium text-[#101B33]">
                      {siteConfig.contact.locationPlaceholder}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 lg:flex lg:flex-col lg:min-h-[280px]">
            <Suspense
              fallback={
                <div className="overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white sm:rounded-3xl">
                  <div className="h-[3px] w-full bg-gradient-to-r from-[#FFCA20] via-[#FFCA20]/45 to-transparent" />
                  <div className="space-y-4 px-6 py-10 sm:px-9">
                    <div className="h-3 w-32 animate-pulse rounded bg-[#E4EAF2]" />
                    <div className="h-6 w-2/3 animate-pulse rounded bg-[#E4EAF2]" />
                    <div className="h-3 w-full animate-pulse rounded bg-[#EDF1F6]" />
                    <div className="grid gap-4 pt-4 sm:grid-cols-2">
                      {[0, 1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="h-11 animate-pulse rounded-xl bg-[#EDF1F6]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              }
            >
              <ContactForm />
            </Suspense>

            <Suspense fallback={null}>
              <FormAsideMedia className="mt-6 lg:hidden" />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
