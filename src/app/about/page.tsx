import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "About EQ14",
  description: siteConfig.brandStatement,
};

const CORE_VALUES = [
  {
    code: "01",
    title: "Strategic Clarity",
    detail: "Every learning intervention and advisory engagement starts with clearly defined business outcomes.",
  },
  {
    code: "02",
    title: "Human-Centric Execution",
    detail: "Systems succeed when leaders, managers, and teams are equipped to adopt them with confidence.",
  },
  {
    code: "03",
    title: "Applied Innovation",
    detail: "Emerging frameworks and AI capabilities are grounded in commercial and operational feasibility.",
  },
  {
    code: "04",
    title: "Verifiable Integrity",
    detail: "We distinguish active offerings from conceptual programs and publish only verified outcomes.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F4F6F9] pt-28 pb-24 text-[#202A39]">
      <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
        {/* Hero Intro */}
        <section className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#101B33]/10 bg-white p-8 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#243B60]">About EQ14</p>
            <h1 className="eq14-section-title mt-2 text-[#101B33]">
              Building Capabilities. Creating Possibilities.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#435066]">
              {siteConfig.brandStatement}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/corporate-training"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#244F91] px-4 text-sm font-medium text-white hover:bg-[#367DEB]"
              >
                <span>Corporate Training</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
              </Link>
              <Link
                href="/corporate-canvas"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#087F82] px-4 text-sm font-medium text-white hover:bg-[#12A88A]"
              >
                <span>Corporate Canvas</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#101B33]/10">
              <Image
                src="/images/intro-boardroom.webp"
                alt="Contemporary executive strategy studio"
                fill
                preload
                fetchPriority="high"
                decoding="sync"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Vision, Mission & Values */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#101B33]/10 bg-white p-7">
            <div className="text-xs font-medium text-[#243B60]">Vision</div>
            <h2 className="mt-2 font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33]">
              Where learning, strategy, and execution operate as one
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#435066]">
              To stand as a trusted partner for organizations seeking measurable workforce growth, structured strategic clarity, and disciplined execution of bold business ideas.
            </p>
          </div>

          <div className="rounded-2xl border border-[#101B33]/10 bg-white p-7">
            <div className="text-xs font-medium text-[#087F82]">Mission</div>
            <h2 className="mt-2 font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33]">
              Empower. Evolve. Execute.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#435066]">
              To equip leaders, professionals, and organizations with practical capability programs and structured strategy canvases that turn concepts into sustained operational impact.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-[#101B33]/10 bg-white p-8">
          <p className="text-[13px] font-medium text-[#243B60]">Core values</p>
          <h2 className="eq14-section-title mt-2 text-[#101B33]">
            Operating principles
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => (
              <div key={val.code} className="border-t-2 border-[#101B33]/15 pt-4">
                <span className="eq14-metric-num text-xs font-medium text-[#66748A]">
                  {val.code}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-sora)] text-base font-medium text-[#101B33]">
                  {val.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#435066]">
                  {val.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Editable Leadership & Network Directory Placeholders */}
        <section className="rounded-2xl border border-[#101B33]/10 bg-white p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#101B33]/10 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#66748A]">
                Organization directory
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-sora)] text-2xl font-medium text-[#101B33]">
                Leadership, trainer network &amp; partnerships
              </h2>
            </div>
            <Link
              href="/contact"
              className="text-sm font-medium text-[#243B60] hover:text-[#101B33]"
            >
              Partner with EQ14 →
            </Link>
          </div>

          <p className="mt-4 text-sm text-[#435066]">
            {siteConfig.placeholders.leadershipNote}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                role: "Executive Leadership",
                detail: "Founder & managing leadership profiles (ready for verified bios and credentials).",
              },
              {
                role: "Trainer & Subject-Matter Network",
                detail: "Certified corporate facilitators, industry practitioners, and strategy advisors.",
              },
              {
                role: "Institutional & Corporate Partnerships",
                detail: "Confirmed enterprise, academic, and industry alliance announcements.",
              },
            ].map((slot) => (
              <div
                key={slot.role}
                className="rounded-xl border border-dashed border-[#101B33]/20 bg-[#F4F6F9]/60 p-5"
              >
                <div className="text-xs font-medium text-[#243B60]">
                  Editable directory slot
                </div>
                <div className="mt-2 font-[family-name:var(--font-sora)] text-base font-medium text-[#101B33]">
                  {slot.role}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#66748A]">
                  {slot.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
