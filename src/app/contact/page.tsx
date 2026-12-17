import React from "react";
import type { Metadata } from "next";
import { ContactWorkspace } from "@/components/forms/ContactWorkspace";
import { ContactDetailsCards } from "@/components/forms/ContactDetailsCards";
import { FormAsideMedia } from "@/components/forms/FormAsideMedia";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
  DEFAULT_OG_IMAGE,
  serializeJsonLd,
} from "@/lib/seo";

const PAGE_DESCRIPTION =
  "Connect with EQ14 Corporate Training or EQ14 Corporate Canvas for workforce programs, corporate events, leadership retreats, strategic workshops, or resource person applications.";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact EQ14",
  description: PAGE_DESCRIPTION,
  path: "/contact/",
  image: DEFAULT_OG_IMAGE,
});

const contactSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    buildWebPageSchema({
      path: "/contact/",
      name: "Contact EQ14",
      description: PAGE_DESCRIPTION,
      type: "ContactPage",
      hasBreadcrumb: true,
    }),
    buildBreadcrumbSchema("/contact/", [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact/" },
    ]),
  ],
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
      <FormAsideMedia
        fill
        className="my-5 hidden min-h-[340px] w-full flex-1 lg:block"
      />

      <div className="space-y-4">
        <div className="rounded-xl border border-[#101B33]/10 bg-white/70 p-4">
          <p className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.16em] text-[#5B6A80] uppercase">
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

        <ContactDetailsCards className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1" />
      </div>
    </>
  );

  return (
    <div className="relative overflow-hidden bg-[#F4F6F9] pt-24 pb-12 sm:pb-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(contactSchemaGraph),
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#FFCA20]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-[#367DEB]/8 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <ContactWorkspace intro={inquiryIntro} details={inquiryDetails} />
      </div>
    </div>
  );
}
