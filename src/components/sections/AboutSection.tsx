"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { m } from "motion/react";
import { ArrowRight, BookOpen, Calendar, FileText, Image as ImageIcon, Newspaper, Sparkles, Trophy } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { FayolAnimatedBackdrop } from "./FayolAnimatedBackdrop";
import { SectionBackdrop } from "./SectionBackdrop";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { uiContent } from "@/data/ui";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EQ14_EASE, EQ14_VIEWPORT } from "@/lib/animations";
import {
  type PublicDocsCategory,
  type PublicDocsItem,
  resolvePublicMediaUrl,
  usePublicContent,
} from "../providers/PublicContentProvider";
import { cn } from "@/lib/utils";
import { RichText } from "@/components/ui/RichText";

type IconProps = { className?: string };

function DivisionOfWorkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v5.5c0 1.4-1.1 2.5-2.5 2.5H4" />
      <path d="M12 20v-5.5c0-1.4 1.1-2.5 2.5-2.5H20" />
      <path d="M14.5 12H20" opacity={0} />
      <path d="M4 12h4.2" />
      <path d="M15.8 12H20" />
      <path d="M12 4v4.2" />
      <path d="M12 15.8V20" />
    </svg>
  );
}

function AuthorityScaleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v16" />
      <path d="M8 20h8" />
      <path d="M5 7h14" />
      <path d="M5 7l-2.5 6.5h5L5 7Z" />
      <path d="M19 7l-2.5 6.5h5L19 7Z" />
      <path d="M2.5 13.5a2.8 2.8 0 0 0 5 0" />
      <path d="M16.5 13.5a2.8 2.8 0 0 0 5 0" />
    </svg>
  );
}

function DisciplineBookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v15.5H5.5A2.5 2.5 0 0 0 3 21V5.5Z" />
      <path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v15.5h6.5A2.5 2.5 0 0 1 21 21V5.5Z" />
      <path d="M15 8h3" />
      <path d="M15 11.5h3" />
    </svg>
  );
}

function PosterArrowRightIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m14 7 5 5-5 5" />
    </svg>
  );
}

function SubordinationArrowsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 12h18" />
      <path d="m17 9 4 3-4 3" />
      <path d="M4 6l15 12" />
      <path d="m15 18 4 0 0-4" />
      <path d="M4 18 19 6" />
      <path d="m15 6 4 0 0 4" />
      <path d="m11 4 4 16" />
      <path d="m11 20 4-16" />
    </svg>
  );
}

function RemunerationIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.5v11" />
      <path d="M14.8 9.2c0-1.1-1.2-1.9-2.8-1.9s-2.8.8-2.8 1.9c0 1.2 1.1 1.7 2.8 2.1 1.7.4 2.8.9 2.8 2.2 0 1.2-1.2 2-2.8 2s-2.8-.8-2.8-2" />
    </svg>
  );
}

function CentralizationMeshIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 18h14" />
      <path d="M8 12h11" />
      <path d="M12 6h7" />
      <path d="M12 6v12" />
      <path d="M19 6v12" />
      <path d="M8 12v6" />
      <path d="M5 18 12 6l7 12" />
      <path d="M8 12l4 6" />
      <circle cx="12" cy="6" r="1.1" fill="currentColor" />
      <circle cx="19" cy="6" r="1.1" fill="currentColor" />
      <circle cx="8" cy="12" r="1.1" fill="currentColor" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" />
      <circle cx="19" cy="12" r="1.1" fill="currentColor" />
      <circle cx="5" cy="18" r="1.1" fill="currentColor" />
      <circle cx="8" cy="18" r="1.1" fill="currentColor" />
      <circle cx="12" cy="18" r="1.1" fill="currentColor" />
      <circle cx="19" cy="18" r="1.1" fill="currentColor" />
    </svg>
  );
}

function ScalarChainIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 13a4 4 0 0 0 5.66.04l2.83-2.83a4 4 0 0 0-5.66-5.66l-1.5 1.5" />
      <path d="M14 11a4 4 0 0 0-5.66-.04l-2.83 2.83a4 4 0 0 0 5.66 5.66l1.5-1.5" />
    </svg>
  );
}

function OrderLinesIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M6 7h12" />
      <path d="M4 12h16" />
      <path d="M6 17h12" />
    </svg>
  );
}

function EquityDeskIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 8h18" />
      <path d="M5 8v12" />
      <path d="M19 8v12" />
      <path d="M9.5 8v12" />
      <path d="M14.5 8v12" />
      <path d="M5 13h4.5" />
      <path d="M14.5 13H19" />
      <path d="M9.5 14h5" />
      <path d="M6.5 8V5h5v3" />
    </svg>
  );
}

function StabilityClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 1.5" />
      <path d="M12 4.5v1" />
      <path d="M12 18.5v1" />
      <path d="M4.5 12h1" />
      <path d="M18.5 12h1" />
    </svg>
  );
}

function InitiativeBulbIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 17.5h6" />
      <path d="M9.5 20h5" />
      <path d="M12 3a6 6 0 0 0-3.8 10.65c.65.54 1.05 1.32 1.13 2.15h5.34c.08-.83.48-1.61 1.13-2.15A6 6 0 0 0 12 3Z" />
      <path d="M12 15.8V11m0 0-2-2m2 2 2-2" />
    </svg>
  );
}

function EspritHandshakeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m11 17 2 2a1.4 1.4 0 0 0 2-2l-1.5-1.5" />
      <path d="m14 14 2 2a1.4 1.4 0 0 0 2-2l-3.5-3.5a2 2 0 0 0-2.8 0l-.7.7a1.5 1.5 0 0 1-2.1 0 1.5 1.5 0 0 1 0-2.1L11.5 6.5a2.5 2.5 0 0 1 3.5 0l3.5 3.5" />
      <path d="M2.5 9.5 6 6l2.5 2.5-3.5 3.5Z" />
      <path d="m21.5 9.5-3.5-3.5-2.5 2.5 3.5 3.5Z" />
      <path d="m5.5 12.5 4.5 4.5a1.4 1.4 0 0 0 2-2" />
      <path d="m8 15 1.5 1.5a1.4 1.4 0 0 0 2-2" />
    </svg>
  );
}

interface FayolPrinciple {
  step: string;
  title: string;
  icon: React.ComponentType<IconProps>;
}

const FAYOL_ICONS: Array<React.ComponentType<IconProps>> = [
  DivisionOfWorkIcon,
  AuthorityScaleIcon,
  DisciplineBookIcon,
  PosterArrowRightIcon,
  PosterArrowRightIcon,
  SubordinationArrowsIcon,
  RemunerationIcon,
  CentralizationMeshIcon,
  ScalarChainIcon,
  OrderLinesIcon,
  EquityDeskIcon,
  StabilityClockIcon,
  InitiativeBulbIcon,
  EspritHandshakeIcon,
];

const FAYOL_PRINCIPLES: FayolPrinciple[] = uiContent.fayolSection.principles.map(
  (principle, idx) => ({
    step: principle.step,
    title: principle.title,
    icon: FAYOL_ICONS[idx] ?? DivisionOfWorkIcon,
  })
);

const BOARD_FLOW_NODES = [
  {
    id: "Article",
    label: "Articles",
    href: "/docs?category=Article",
    accent: "#244F91",
    icons: [FileText],
  },
  {
    id: "Blog",
    label: "Blogs",
    href: "/docs?category=Blog",
    accent: "#087F82",
    icons: [BookOpen],
  },
  {
    id: "News",
    label: "News",
    href: "/docs?category=News",
    accent: "#101B33",
    icons: [Newspaper],
  },
  {
    id: "Achievement",
    label: "Highlights",
    href: "/docs?category=Achievement",
    accent: "#B48308",
    icons: [Trophy, ImageIcon],
  },
] as const;

const DOC_BADGE_TONE: Record<PublicDocsCategory, string> = {
  Article: "border-[#244F91]/25 bg-[#244F91]/8 text-[#244F91]",
  Blog: "border-[#087F82]/25 bg-[#087F82]/8 text-[#087F82]",
  News: "border-[#101B33]/20 bg-[#101B33]/6 text-[#101B33]",
  Achievement: "border-[#FFCA20]/50 bg-[#FFCA20]/18 text-[#735922]",
  Update: "border-emerald-600/25 bg-emerald-600/10 text-emerald-700",
};

function formatTickerDate(raw: string): string {
  if (!raw) return "Recent";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function DocsTickerRow({ doc }: { doc: PublicDocsItem }) {
  const badgeClass = DOC_BADGE_TONE[doc.category] ?? DOC_BADGE_TONE.Article;
  const coverSrc = resolvePublicMediaUrl(doc.coverImageUrl);
  return (
    <Link
      href={`/docs?post=${encodeURIComponent(doc.slug || doc.id)}`}
      onClick={(e) => e.stopPropagation()}
      className="group flex items-start gap-3 border-b border-[#101B33]/8 px-4 py-3.5 transition-colors hover:bg-[#F7F9FC] sm:px-5"
    >
      {coverSrc && (
        <div className="relative mt-0.5 h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[#101B33]/10 bg-[#F4F6F9]">
          <Image
            src={coverSrc}
            alt={doc.title}
            fill
            unoptimized
            className="object-cover transition-transform duration-200 group-hover:scale-105"
          />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-semibold",
                badgeClass
              )}
            >
              {doc.category}
            </span>
            {doc.featured && (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FFCA20]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#735922]">
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                <span>Featured</span>
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] text-[#66748A]">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            <span>{formatTickerDate(doc.publishedDate)}</span>
          </span>
        </div>

        <h3 className="mt-1.5 line-clamp-1 font-[family-name:var(--font-sora)] text-sm font-semibold text-[#101B33] group-hover:text-[#244F91]">
          {doc.title}
        </h3>
        {doc.summary.trim() && (
          <p className="mt-1 line-clamp-1 text-xs text-[#435066]">{doc.summary}</p>
        )}
      </div>
    </Link>
  );
}

export function AboutSection() {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [activePrincipleIdx, setActivePrincipleIdx] = useState(0);
  const [activeBoardNode, setActiveBoardNode] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);

  const {
    siteContent: { about },
    docs,
  } = usePublicContent();

  useEffect(() => {
    if (reducedMotion || hoverPaused) return;
    const timer = window.setInterval(() => {
      setActivePrincipleIdx((prev) => (prev + 1) % FAYOL_PRINCIPLES.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [reducedMotion, hoverPaused]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveBoardNode((prev) => (prev + 1) % BOARD_FLOW_NODES.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const updatesEnabled = about.updatesEnabled !== false;
  const updatesHeading = about.updatesHeading?.trim() || uiContent.aboutSection.updatesHeading;
  const categoryFilter = about.updatesCategoryFilter || "All";
  const maxItems = Math.max(1, Math.min(20, Number(about.updatesMaxItems || 8)));
  const speedSeconds = Math.max(6, Math.min(60, Number(about.updatesSpeedSeconds || 22)));

  const feedDocs = useMemo(() => {
    return docs
      .filter((doc) => {
        if (doc.status !== "Published") return false;
        if (doc.showInUpdates === false) return false;
        if (categoryFilter !== "All" && doc.category !== categoryFilter) return false;
        return true;
      })
      .slice(0, maxItems);
  }, [docs, categoryFilter, maxItems]);

  const shouldScroll = feedDocs.length >= 2;

  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-[#F4F6F9] pt-8 text-[#202A39] sm:pt-10 lg:pt-12"
    >
      <div className="relative overflow-hidden">
        <SectionBackdrop theme="about-capabilities" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 sm:px-8 sm:pb-10 lg:pb-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className={updatesEnabled ? "lg:col-span-7" : "lg:col-span-12"}>
            <ParallaxLayer speed={-24}>
              <SectionHeader
                eyebrow={about.eyebrow}
                title={about.title}
                subtitle={about.statementParagraphs}
              />
            </ParallaxLayer>
          </div>

          {updatesEnabled && (
            <div className="lg:col-span-5">
              <ParallaxLayer speed={28}>
              <div
                onClick={() => router.push("/docs")}
                className="group/mac cursor-pointer select-none overflow-hidden rounded-2xl border border-[#101B33]/12 bg-white shadow-[0_14px_34px_-22px_rgba(16,27,51,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#244F91]/35"
              >
                {/* macOS Window Chrome Header */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-[#101B33]/10 bg-[#F7F9FC] px-4 py-3 sm:px-5">
                  <span aria-hidden="true" className="flex items-center gap-1.5">
                    <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57] ring-1 ring-black/10" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E] ring-1 ring-black/10" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#28C840] ring-1 ring-black/10" />
                  </span>

                  <span className="truncate text-center font-[family-name:var(--font-sora)] text-xs font-semibold text-[#101B33] sm:text-[13px]">
                    <RichText text={updatesHeading} />
                  </span>

                  <Link
                    href="/docs"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 justify-self-end whitespace-nowrap rounded-full border border-[#244F91]/20 bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#244F91] shadow-[0_1px_2px_rgba(16,27,51,0.06)] transition-colors hover:border-[#244F91]/45 hover:bg-[#F7F9FC]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#FFCA20] ring-2 ring-[#FFCA20]/35"
                    />
                    <span>Open Docs</span>
                    <ArrowRight strokeWidth={1.75} className="h-3 w-3" />
                  </Link>
                </div>

                {/* Dotted Blueprint Canvas Body */}
                <div
                  className="relative bg-white"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, rgba(36, 79, 145, 0.14) 1px, transparent 1.5px)",
                    backgroundSize: "18px 18px",
                  }}
                >
                  {feedDocs.length === 0 ? (
                    <div className="flex min-h-[246px] flex-col justify-between px-4 py-6 sm:min-h-[268px] sm:px-6 sm:py-7">
                      {/* 4 Connected Node Flow (matching board style in EQ14 palette) */}
                      <div className="my-auto grid grid-cols-2 gap-2.5 sm:grid-cols-[1fr_18px_1fr_18px_1fr_18px_1fr] sm:items-center sm:gap-0">
                        {BOARD_FLOW_NODES.map((node, idx) => {
                          const isActive = !reducedMotion && activeBoardNode === idx;
                          return (
                            <React.Fragment key={node.id}>
                              <Link
                                href={node.href}
                                onClick={(e) => e.stopPropagation()}
                                className={cn(
                                  "group flex aspect-[1/0.88] flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-3 text-center transition-all duration-300",
                                  isActive
                                    ? "border-[#244F91]/45 bg-white shadow-[0_8px_22px_-12px_rgba(36,79,145,0.32),0_0_0_3px_rgba(36,79,145,0.08)]"
                                    : "border-[#101B33]/12 bg-[#F7F9FC]/95 hover:border-[#244F91]/35 hover:bg-white"
                                )}
                              >
                                <span
                                  className="flex items-center justify-center gap-1.5 transition-transform duration-300 group-hover:scale-105"
                                  style={{ color: isActive ? node.accent : "#435066" }}
                                >
                                  {node.icons.map((Icon, iconIdx) => (
                                    <Icon key={iconIdx} strokeWidth={1.75} className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                                  ))}
                                </span>
                                <span className="font-[family-name:var(--font-sora)] text-xs font-semibold tracking-tight text-[#101B33]">
                                  {node.label}
                                </span>
                              </Link>

                              {idx < BOARD_FLOW_NODES.length - 1 && (
                                <div
                                  aria-hidden="true"
                                  className="relative hidden h-[2px] w-full bg-[#101B33]/15 sm:block"
                                >
                                  {!reducedMotion && (
                                    <span
                                      className="eq14-wire-packet absolute top-1/2 h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-[#244F91] shadow-[0_0_0_2px_rgba(255,202,32,0.45)]"
                                      style={{ animationDelay: `${idx * 0.45}s` }}
                                    />
                                  )}
                                </div>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#101B33]/8 pt-3 text-[11px] text-[#58667B]">
                        <span>Fresh updates from EQ14 Docs appear here once published.</span>
                        <span className="font-semibold text-[#244F91]">
                          Explore Docs →
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col">
                      {/* Compact Connected Node Bar above live scrolling Docs feed */}
                      <div className="border-b border-[#101B33]/10 px-3.5 py-3 sm:px-5">
                        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-[1fr_14px_1fr_14px_1fr_14px_1fr] sm:items-center sm:gap-0">
                          {BOARD_FLOW_NODES.map((node, idx) => {
                            const isActive = !reducedMotion && activeBoardNode === idx;
                            return (
                              <React.Fragment key={node.id}>
                                <Link
                                  href={node.href}
                                  onClick={(e) => e.stopPropagation()}
                                  className={cn(
                                    "flex items-center justify-center gap-1.5 rounded-xl border px-2 py-1.5 text-[11px] font-semibold transition-all duration-300",
                                    isActive
                                      ? "border-[#244F91]/40 bg-white text-[#101B33] shadow-[0_4px_12px_-6px_rgba(36,79,145,0.28)]"
                                      : "border-[#101B33]/10 bg-[#F7F9FC]/95 text-[#435066] hover:border-[#244F91]/30 hover:bg-white hover:text-[#101B33]"
                                  )}
                                >
                                  {React.createElement(node.icons[0], {
                                    strokeWidth: 1.75,
                                    className: "h-3.5 w-3.5 shrink-0",
                                    style: { color: isActive ? node.accent : "#58667B" },
                                  })}
                                  <span className="truncate">{node.label}</span>
                                </Link>
                                {idx < BOARD_FLOW_NODES.length - 1 && (
                                  <div
                                    aria-hidden="true"
                                    className="relative hidden h-[1.5px] w-full bg-[#101B33]/15 sm:block"
                                  >
                                    {!reducedMotion && (
                                      <span
                                        className="eq14-wire-packet absolute top-1/2 h-[5px] w-[5px] -translate-y-1/2 rounded-full bg-[#244F91]"
                                        style={{ animationDelay: `${idx * 0.45}s` }}
                                      />
                                    )}
                                  </div>
                                )}
                              </React.Fragment>
                            );
                          })}
                        </div>
                      </div>

                      <div className="eq14-updates-viewport relative h-[196px] overflow-hidden bg-white/88 sm:h-[214px]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-4 bg-gradient-to-b from-white to-transparent"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-5 bg-gradient-to-t from-white to-transparent"
                        />

                        {shouldScroll ? (
                          <div
                            className="eq14-updates-track"
                            style={{ animationDuration: `${speedSeconds}s` }}
                          >
                            <div>
                              {feedDocs.map((doc) => (
                                <DocsTickerRow key={`a-${doc.id}`} doc={doc} />
                              ))}
                            </div>
                            <div aria-hidden="true">
                              {feedDocs.map((doc) => (
                                <DocsTickerRow key={`b-${doc.id}`} doc={doc} />
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div>
                            {feedDocs.map((doc) => (
                              <DocsTickerRow key={doc.id} doc={doc} />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              </ParallaxLayer>
            </div>
          )}
        </div>
        </div>
      </div>

      {/* Henri Fayol's 14 Principles with Equation 14 & 14-Principle interactive backdrop */}
      <div className="relative flex w-full items-center overflow-hidden bg-[#060E1F] py-12 text-white sm:py-16 lg:min-h-[42.85vw] lg:py-12">
        <FayolAnimatedBackdrop reducedMotion={reducedMotion} activeIndex={activePrincipleIdx} />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
          <m.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={EQ14_VIEWPORT}
            transition={{ duration: 0.45, ease: EQ14_EASE.executive }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-[family-name:var(--font-sora)] text-2xl font-bold tracking-tight text-white sm:text-4xl">
              <span><RichText text={uiContent.fayolSection.headingPrefix} /></span>{" "}
              <span className="text-[#FFCA20]"><RichText text={uiContent.fayolSection.headingHighlight} /></span>
            </h2>
            <p className="mt-2 text-xs text-slate-300 sm:text-sm">
              <RichText text={uiContent.fayolSection.subheading} />
            </p>
          </m.div>

          <div
            onMouseLeave={() => setHoverPaused(false)}
            className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:gap-3.5 lg:grid-cols-12 lg:gap-4"
          >
            {FAYOL_PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = !reducedMotion && idx === activePrincipleIdx;
              return (
                <m.article
                  key={item.step}
                  initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={EQ14_VIEWPORT}
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.42,
                    delay: reducedMotion ? 0 : idx * 0.045,
                    ease: EQ14_EASE.executive,
                  }}
                  onMouseEnter={() => {
                    setHoverPaused(true);
                    setActivePrincipleIdx(idx);
                  }}
                  onFocus={() => {
                    setHoverPaused(true);
                    setActivePrincipleIdx(idx);
                  }}
                  className={cn(
                    "group flex flex-col justify-between rounded-xl border p-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 sm:rounded-2xl sm:p-4 lg:col-span-3",
                    isHighlighted
                      ? "border-[#FFCA20]/85 bg-[#0C1C38]/80 shadow-[0_0_24px_-6px_rgba(255,202,32,0.42)]"
                      : "border-[#FFCA20]/30 bg-[#0A162B]/60 hover:border-[#FFCA20]/75 hover:bg-[#0A162B]/75",
                    idx === 12 && "lg:col-start-4"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-300",
                        isHighlighted
                          ? "scale-105 border-[#FFCA20]/75 bg-[#FFCA20]/22 text-[#FFCA20]"
                          : "border-[#FFCA20]/35 bg-[#FFCA20]/10 text-[#FFCA20] group-hover:bg-[#FFCA20]/18"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#FFCA20]/90">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-sora)] text-xs font-semibold leading-snug text-white sm:text-sm">
                    <RichText text={item.title} />
                  </h3>
                </m.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
