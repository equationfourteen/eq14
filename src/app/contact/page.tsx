import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact EQ14",
  description:
    "Connect with EQ14 Corporate Training or EQ14 Corporate Canvas for workforce programs, strategy workshops, and business transformation.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F4F6F9] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#243B60]">
              Executive inquiry desk
            </p>
            <h1 className="eq14-section-title mt-2 text-[#101B33]">
              Start a conversation with EQ14
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#435066]">
              Reach out to tailor a workforce cohort through EQ14 Corporate Training, facilitate a strategic framework with EQ14 Corporate Canvas, or explore advisory and events.
            </p>

            <div className="mt-8 space-y-3">
              <Link
                href="/corporate-training"
                className="block rounded-xl border border-[#244F91]/20 bg-white p-4 transition-colors hover:border-[#244F91]"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[#244F91]">
                  <span className="h-2 w-2 rounded-[2px] bg-[#F29A38]" />
                  <span>Division 01</span>
                </div>
                <div className="mt-1 font-[family-name:var(--font-sora)] text-sm font-medium text-[#101B33]">
                  EQ14 Corporate Training
                </div>
                <div className="mt-0.5 text-xs text-[#66748A]">
                  12 training domains · 6 flagship programs
                </div>
              </Link>

              <Link
                href="/corporate-canvas"
                className="block rounded-xl border border-[#087F82]/20 bg-white p-4 transition-colors hover:border-[#087F82]"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[#087F82]">
                  <span className="h-2 w-2 rounded-[2px] bg-[#C5A66A]" />
                  <span>Division 02</span>
                </div>
                <div className="mt-1 font-[family-name:var(--font-sora)] text-sm font-medium text-[#101B33]">
                  EQ14 Corporate Canvas
                </div>
                <div className="mt-0.5 text-xs text-[#66748A]">
                  12 strategic canvases · Idea to Execute
                </div>
              </Link>
            </div>

            <div className="mt-8 border-t border-[#101B33]/10 pt-6 text-xs text-[#66748A]">
              <div>Email: {siteConfig.contact.emailPlaceholder}</div>
              <div className="mt-1">Phone: {siteConfig.contact.phonePlaceholder}</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[#101B33]/10 bg-white p-8 text-sm text-[#66748A]">
                  Loading inquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
