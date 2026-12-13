import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface StagePreviewShellProps {
  eyebrow: string;
  title: string;
  description: string;
  accentColor?: string;
  badgeLabel: string;
  primaryHref?: string;
  primaryLabel?: string;
  highlights?: Array<{ title: string; items: string[] }>;
  note?: string;
}

export function StagePreviewShell({
  eyebrow,
  title,
  description,
  accentColor = "#243B60",
  badgeLabel,
  primaryHref = "/contact",
  primaryLabel = "Start a conversation",
  highlights,
  note,
}: StagePreviewShellProps) {
  return (
    <div className="bg-[#F4F6F9] pt-24 pb-12 sm:pb-14">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="rounded-2xl border border-[#101B33]/10 bg-white p-8 shadow-[0_1px_2px_rgba(16,27,51,0.04)] sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#101B33]/10 pb-5">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#101B33]">
              <span
                className="h-2 w-2 rounded-[2px]"
                style={{ backgroundColor: accentColor }}
              />
              <span>{eyebrow}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#66748A]">
              <span
                aria-hidden="true"
                className="eq14-accent-mark"
              />
              <span>{badgeLabel}</span>
            </span>
          </div>

          <h1 className="eq14-section-title mt-6 text-[#101B33]">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#435066] sm:text-lg">
            {description}
          </p>

          {note && (
            <div className="mt-6 rounded-xl border border-[#101B33]/10 bg-[#F4F6F9] px-5 py-4 text-sm text-[#435066]">
              {note}
            </div>
          )}

          {highlights && highlights.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {highlights.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-[#101B33]/10 bg-[#F4F6F9]/55 p-5"
                  style={{ borderTopWidth: "2px", borderTopColor: accentColor }}
                >
                  <h2 className="font-[family-name:var(--font-sora)] text-base font-medium text-[#101B33]">
                    {group.title}
                  </h2>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#435066]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: accentColor }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[#101B33]/10 pt-7">
            <Link
              href={primaryHref}
              className="eq14-btn-hover inline-flex h-10 items-center gap-2 rounded-lg border border-transparent bg-[#101B33] hover:border-[#FFCA20] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#243B60]"
            >
              <span>{primaryLabel}</span>
              <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="eq14-btn-hover inline-flex h-10 items-center gap-2 rounded-lg border border-[#101B33]/15 bg-white px-4 hover:border-[#FFCA20] text-sm font-medium text-[#101B33] transition-colors duration-150 hover:bg-[#F4F6F9]"
            >
              <ArrowLeft strokeWidth={1.5} className="h-4 w-4" />
              <span>Back to EQ14 Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
