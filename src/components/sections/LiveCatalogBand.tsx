"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { usePublicContent } from "../providers/PublicContentProvider";
import { SectionBackdrop } from "./SectionBackdrop";

interface LiveCatalogBandProps {
  division: "Corporate Training" | "Corporate Canvas";
}

export function LiveCatalogBand({ division }: LiveCatalogBandProps) {
  const { catalog } = usePublicContent();
  const items = catalog.filter((item) => item.division === division);

  if (items.length === 0) return null;

  const isTraining = division === "Corporate Training";
  const accent = isTraining ? "#244F91" : "#087F82";
  const contactHref = isTraining
    ? "/contact?division=training"
    : "/contact?intent=event&division=events";

  return (
    <section
      aria-label={`${division} live offerings`}
      className="relative overflow-hidden border-t border-[#101B33]/8 bg-[#F4F6F9]/75 py-8 text-[#202A39] sm:py-10"
    >
      <SectionBackdrop theme="catalog" tone={isTraining ? "training" : "canvas"} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="flex items-center gap-2 text-xs font-medium sm:text-[13px]"
              style={{ color: accent }}
            >
              <span aria-hidden="true" className="eq14-accent-mark" />
              <span>Published {division} Catalog</span>
            </p>
            <h2 className="eq14-section-title mt-1.5 text-[#202A39]">
              Active Offerings &amp; Initiatives
            </h2>
          </div>

          <Link
            href={contactHref}
            className="inline-flex min-h-[44px] items-center gap-1.5 py-2 text-xs font-semibold transition-colors hover:text-[#101B33] sm:text-sm"
            style={{ color: accent }}
          >
            <span>Request tailored proposal</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[#101B33]/10 bg-white p-4 sm:rounded-2xl sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="eq14-index-chip eq14-index-chip--sm">{item.code}</span>
                    <span className="text-[11px] font-medium text-[#66748A]">
                      {item.trackOrCategory}
                    </span>
                  </div>
                  {item.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFCA20]/20 px-2 py-0.5 text-[10px] font-semibold text-[#735922]">
                      <Sparkles aria-hidden="true" className="h-2.5 w-2.5" />
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-sora)] text-base font-medium leading-snug text-[#101B33]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium" style={{ color: accent }}>
                  {item.formatOrScope}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#435066] sm:text-sm">
                  {item.summary}
                </p>
              </div>

              <div className="mt-4 border-t border-[#101B33]/8 pt-3">
                <Link
                  href={`${contactHref}&scope=${encodeURIComponent(item.title)}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 py-2 text-xs font-semibold hover:underline"
                  style={{ color: accent }}
                >
                  <span>Inquire about this offering</span>
                  <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
