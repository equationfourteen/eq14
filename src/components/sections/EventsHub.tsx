"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface EventConcept {
  id: string;
  category: "Conferences & Summits" | "Innovation & Pitch" | "Workshops & Training";
  title: string;
  format: string;
  audience: string;
  description: string;
  status: "Planned format" | "Proposed concept";
  accent: string;
}

const EVENT_CONCEPTS: EventConcept[] = [
  {
    id: "leadership-summit",
    category: "Conferences & Summits",
    title: "Corporate Leadership Summit",
    format: "Leadership summit · Executive roundtable",
    audience: "CEOs, business owners, and HR directors",
    description:
      "Keynote dialogues and executive roundtables examining talent readiness, organizational resilience, and strategic growth.",
    status: "Proposed concept",
    accent: "#244F91",
  },
  {
    id: "corporate-conference",
    category: "Conferences & Summits",
    title: "EQ14 Business Transformation Forum",
    format: "Corporate conference · Business expo",
    audience: "Department heads, industrial leaders, and consultants",
    description:
      "Multi-track conference exploring operational excellence, cross-departmental alignment, and practical technology adoption.",
    status: "Planned format",
    accent: "#168A91",
  },
  {
    id: "innovation-hackathon",
    category: "Innovation & Pitch",
    title: "EQ14 Innovation Challenge & Hackathon",
    format: "Innovation hackathon · Startup pitch",
    audience: "Corporate intrapreneurs, founders, and university teams",
    description:
      "Time-boxed problem-solving competitions turning real enterprise bottlenecks into structured prototypes using EQ14 canvases.",
    status: "Proposed concept",
    accent: "#8061B2",
  },
  {
    id: "startup-pitch",
    category: "Innovation & Pitch",
    title: "EQ14 Launchpad Pitch Forum",
    format: "Startup pitch event · Business networking",
    audience: "Startup founders, mentors, and venture stakeholders",
    description:
      "Structured founder showcase centered on validated problem discovery, business model clarity, and execution readiness.",
    status: "Planned format",
    accent: "#087F82",
  },
  {
    id: "canvas-workshop",
    category: "Workshops & Training",
    title: "Executive Corporate Canvas Intensive",
    format: "Corporate workshop",
    audience: "Leadership and strategy teams",
    description:
      "Hands-on facilitated working session applying Business Model, Value Proposition, and AI Transformation Canvases.",
    status: "Proposed concept",
    accent: "#C28A43",
  },
  {
    id: "skillx-clinic",
    category: "Workshops & Training",
    title: "Workforce Readiness & SkillX Day",
    format: "Training event",
    audience: "HR teams, managers, and young professionals",
    description:
      "Interactive capability clinics focused on communication, structured problem solving, and digital workplace fluency.",
    status: "Planned format",
    accent: "#F29A38",
  },
];

const CATEGORIES = [
  "All",
  "Conferences & Summits",
  "Innovation & Pitch",
  "Workshops & Training",
] as const;

export function EventsHub() {
  const [filter, setFilter] = useState<string>("All");

  const items =
    filter === "All"
      ? EVENT_CONCEPTS
      : EVENT_CONCEPTS.filter((e) => e.category === filter);

  return (
    <div className="bg-[#F4F6F9] pt-28 pb-24 text-[#202A39]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#101B33]/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#C28A43]">
              Events &amp; experiences
            </p>
            <h1 className="eq14-section-title mt-2 text-[#101B33]">
              Corporate summits, hackathons, and executive workshops
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#435066]">
              Planned and conceptual event formats designed for enterprise networking, leadership dialogue, and hands-on innovation. Upcoming initiatives are explicitly labeled as proposed or planned.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  "h-9 rounded-lg border px-3.5 text-xs font-medium transition-colors",
                  filter === cat
                    ? "border-[#101B33] bg-[#101B33] text-white"
                    : "border-[#101B33]/12 bg-white text-[#435066] hover:border-[#101B33]/35"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((ev) => (
            <article
              key={ev.id}
              className="flex flex-col justify-between rounded-xl border border-[#101B33]/10 bg-white p-6"
              style={{ borderTopWidth: "2px", borderTopColor: ev.accent }}
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#243B60]">{ev.category}</span>
                  <span className="text-[#66748A]">{ev.status}</span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-sora)] text-lg font-medium text-[#101B33]">
                  {ev.title}
                </h2>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-[#66748A]">
                  <Calendar strokeWidth={1.5} className="h-3.5 w-3.5" />
                  <span>{ev.format}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#435066]">
                  {ev.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#101B33]/8 pt-4 text-xs">
                <span className="text-[#66748A]">{ev.audience}</span>
                <Link
                  href={`/contact?division=events&scope=${encodeURIComponent(ev.title)}`}
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-[#101B33] hover:text-[#243B60]"
                >
                  <span>Inquire</span>
                  <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
