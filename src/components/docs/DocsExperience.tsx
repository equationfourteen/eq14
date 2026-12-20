"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  FileText,
  Menu,
  Newspaper,
  Search,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  type PublicDocsCategory,
  type PublicDocsItem,
  resolvePublicMediaUrl,
  usePublicContent,
} from "../providers/PublicContentProvider";
import { cn } from "@/lib/utils";

const CATEGORIES: PublicDocsCategory[] = ["Article", "Blog", "News", "Achievement"];

const CATEGORY_META: Record<
  PublicDocsCategory,
  {
    plural: string;
    shortDesc: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeClass: string;
    iconBoxClass: string;
    accentHex: string;
  }
> = {
  Article: {
    plural: "Articles",
    shortDesc: "In-depth research, executive frameworks, and capability playbooks.",
    icon: FileText,
    badgeClass: "border-[#244F91]/25 bg-[#244F91]/8 text-[#244F91]",
    iconBoxClass: "border-[#244F91]/20 bg-[#244F91]/8 text-[#244F91]",
    accentHex: "#244F91",
  },
  Blog: {
    plural: "Blogs",
    shortDesc: "Practitioner perspectives on leadership, culture, and workforce growth.",
    icon: BookOpen,
    badgeClass: "border-[#087F82]/25 bg-[#087F82]/8 text-[#087F82]",
    iconBoxClass: "border-[#087F82]/20 bg-[#087F82]/8 text-[#087F82]",
    accentHex: "#087F82",
  },
  News: {
    plural: "News",
    shortDesc: "Program launches, strategic partnerships, and EQ14 announcements.",
    icon: Newspaper,
    badgeClass: "border-[#101B33]/20 bg-[#101B33]/6 text-[#101B33]",
    iconBoxClass: "border-[#101B33]/15 bg-[#101B33]/6 text-[#101B33]",
    accentHex: "#101B33",
  },
  Achievement: {
    plural: "Achievements",
    shortDesc: "Verified client outcomes, cohort milestones, and industry recognitions.",
    icon: Award,
    badgeClass: "border-[#FFCA20]/50 bg-[#FFCA20]/18 text-[#735922]",
    iconBoxClass: "border-[#FFCA20]/45 bg-[#FFCA20]/18 text-[#8A6D2F]",
    accentHex: "#8A6D2F",
  },
};

const DOCS_QUERY_EVENT = "eq14-docs-query";

function subscribeDocsQuery(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(DOCS_QUERY_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(DOCS_QUERY_EVENT, callback);
  };
}

function getClientDocsSearch(): string {
  return window.location.search;
}

function getServerDocsSearch(): string {
  return "";
}

function updateQueryParams(updater: (params: URLSearchParams) => void) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  updater(url.searchParams);
  window.history.replaceState({}, "", url.toString());
  window.dispatchEvent(new Event(DOCS_QUERY_EVENT));
}

function formatDisplayDate(raw: string): string {
  if (!raw) return "Recent";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function estimateReadMinutes(content: string): number {
  const words = String(content || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

function extractHeadings(content: string): Array<{ id: string; text: string }> {
  const blocks = String(content || "")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const headings: Array<{ id: string; text: string }> = [];
  blocks.forEach((block, idx) => {
    if (block.startsWith("## ") || block.startsWith("### ")) {
      const text = block.replace(/^#{2,3}\s+/, "").trim();
      if (text) headings.push({ id: `section-${idx}`, text });
    }
  });
  return headings;
}

function renderFormattedBody(content: string): React.ReactNode {
  const blocks = String(content || "")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block, idx) => {
    if (block.startsWith("## ") || block.startsWith("### ")) {
      const heading = block.replace(/^#{2,3}\s+/, "");
      return (
        <h2
          key={idx}
          id={`section-${idx}`}
          className="mt-8 scroll-mt-32 border-b border-[#101B33]/8 pb-2 font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33]"
        >
          {heading}
        </h2>
      );
    }

    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const isBulletList = lines.length > 0 && lines.every((l) => /^[-*•]\s+/.test(l));
    if (isBulletList) {
      return (
        <ul key={idx} className="my-4 space-y-2.5 pl-1">
          {lines.map((line, lineIdx) => (
            <li
              key={lineIdx}
              className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#3B475C]"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#244F91]"
              />
              <span>{line.replace(/^[-*•]\s+/, "")}</span>
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={idx}
        className="my-4 text-[15px] leading-relaxed whitespace-pre-line text-[#3B475C] sm:text-base"
      >
        {block}
      </p>
    );
  });
}

export function DocsExperience() {
  const { docs } = usePublicContent();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const locationSearch = useSyncExternalStore(
    subscribeDocsQuery,
    getClientDocsSearch,
    getServerDocsSearch
  );

  const { activeCategory, selectedSlugOrId, onlyFeatured } = useMemo(() => {
    const params = new URLSearchParams(locationSearch);
    const catParam = params.get("category");
    const validCategory: "All" | PublicDocsCategory =
      catParam === "Article" ||
      catParam === "Blog" ||
      catParam === "News" ||
      catParam === "Achievement"
        ? catParam
        : "All";
    return {
      activeCategory: validCategory,
      selectedSlugOrId: params.get("post"),
      onlyFeatured: params.get("view") === "featured",
    };
  }, [locationSearch]);

  const selectedDoc = useMemo<PublicDocsItem | null>(() => {
    if (!selectedSlugOrId) return null;
    return (
      docs.find(
        (d) => d.slug === selectedSlugOrId || d.id === selectedSlugOrId
      ) ?? null
    );
  }, [docs, selectedSlugOrId]);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const onGlobalKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [mobileNavOpen]);

  const selectOverview = (featured = false) => {
    updateQueryParams((params) => {
      params.delete("post");
      params.delete("category");
      if (featured) params.set("view", "featured");
      else params.delete("view");
    });
    setMobileNavOpen(false);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectCategory = (category: "All" | PublicDocsCategory) => {
    updateQueryParams((params) => {
      params.delete("post");
      params.delete("view");
      if (category === "All") params.delete("category");
      else params.set("category", category);
    });
    setMobileNavOpen(false);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openDoc = (doc: PublicDocsItem) => {
    const key = doc.slug || doc.id;
    updateQueryParams((params) => {
      params.set("post", key);
    });
    setMobileNavOpen(false);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const docsByCategory = useMemo(() => {
    const grouped: Record<PublicDocsCategory, PublicDocsItem[]> = {
      Article: [],
      Blog: [],
      News: [],
      Achievement: [],
    };
    for (const item of docs) {
      if (grouped[item.category]) grouped[item.category].push(item);
    }
    return grouped;
  }, [docs]);

  const filteredDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return docs.filter((item) => {
      if (onlyFeatured && !item.featured) return false;
      if (activeCategory !== "All" && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q)
      );
    });
  }, [docs, activeCategory, onlyFeatured, searchQuery]);

  const selectedIndex = selectedDoc
    ? docs.findIndex((d) => d.id === selectedDoc.id)
    : -1;
  const prevDoc = selectedIndex > 0 ? docs[selectedIndex - 1] : null;
  const nextDoc =
    selectedIndex >= 0 && selectedIndex < docs.length - 1
      ? docs[selectedIndex + 1]
      : null;

  const postHeadings = useMemo(
    () => (selectedDoc ? extractHeadings(selectedDoc.content) : []),
    [selectedDoc]
  );

  const sidebarContent = (
    <nav aria-label="Docs navigation" className="space-y-6 text-[13px]">
      <div>
        <p className="px-2.5 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.14em] text-[#66748A] uppercase">
          Getting Started
        </p>
        <ul className="mt-2 space-y-0.5">
          <li>
            <button
              type="button"
              onClick={() => selectOverview(false)}
              className={cn(
                "flex w-full cursor-pointer items-center rounded-lg px-2.5 py-2 text-left transition-colors",
                !selectedDoc && activeCategory === "All" && !onlyFeatured
                  ? "border-l-2 border-[#244F91] bg-[#244F91]/8 font-semibold text-[#101B33]"
                  : "text-[#435066] hover:bg-[#101B33]/5 hover:text-[#101B33]"
              )}
            >
              Overview
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => selectOverview(true)}
              className={cn(
                "flex w-full cursor-pointer items-center rounded-lg px-2.5 py-2 text-left transition-colors",
                !selectedDoc && onlyFeatured
                  ? "border-l-2 border-[#244F91] bg-[#244F91]/8 font-semibold text-[#101B33]"
                  : "text-[#435066] hover:bg-[#101B33]/5 hover:text-[#101B33]"
              )}
            >
              Featured Highlights
            </button>
          </li>
        </ul>
      </div>

      <div>
        <p className="px-2.5 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.14em] text-[#66748A] uppercase">
          Publications
        </p>
        <ul className="mt-2 space-y-0.5">
          {CATEGORIES.map((category) => {
            const meta = CATEGORY_META[category];
            const items = docsByCategory[category];
            const isCatActive = !selectedDoc && activeCategory === category;

            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => selectCategory(category)}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors",
                    isCatActive
                      ? "border-l-2 border-[#244F91] bg-[#244F91]/8 font-semibold text-[#101B33]"
                      : "text-[#435066] hover:bg-[#101B33]/5 hover:text-[#101B33]"
                  )}
                >
                  <span>{meta.plural}</span>
                  {items.length > 0 && (
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#66748A]">
                      {items.length}
                    </span>
                  )}
                </button>

                {items.length > 0 && (
                  <ul className="mt-1 mb-2 space-y-0.5 border-l border-[#101B33]/10 pl-2">
                    {items.map((item) => {
                      const active = selectedDoc?.id === item.id;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => openDoc(item)}
                            className={cn(
                              "line-clamp-2 w-full cursor-pointer rounded-md px-2 py-1.5 text-left text-[12.5px] leading-snug transition-colors",
                              active
                                ? "bg-[#244F91]/10 font-semibold text-[#244F91]"
                                : "text-[#435066] hover:bg-[#101B33]/5 hover:text-[#101B33]"
                            )}
                          >
                            {item.title}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-white pt-16 text-[#202A39]">
      {/* Sticky Documentation Utility Sub-Bar */}
      <div className="sticky top-16 z-30 border-b border-[#101B33]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <button
              type="button"
              aria-label="Toggle documentation menu"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#101B33]/12 bg-[#F7F9FC] px-3 text-xs font-semibold text-[#101B33] hover:border-[#244F91] lg:hidden"
            >
              {mobileNavOpen ? (
                <X strokeWidth={1.5} className="h-4 w-4" />
              ) : (
                <Menu strokeWidth={1.5} className="h-4 w-4" />
              )}
              <span>Browse Docs</span>
            </button>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2.5 sm:max-w-md">
            <div className="relative w-full">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#66748A]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (selectedDoc) {
                    updateQueryParams((params) => params.delete("post"));
                  }
                }}
                placeholder="Search docs, articles, news..."
                aria-label="Search Docs"
                className="h-9 w-full rounded-lg border border-[#101B33]/12 bg-[#F7F9FC] pr-3 pl-9 text-xs text-[#101B33] placeholder:text-[#66748A] focus:border-[#244F91] focus:bg-white focus:outline-none focus-visible:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Docs Navigation Drawer */}
      {mobileNavOpen && (
        <div className="border-b border-[#101B33]/10 bg-[#F7F9FC] px-4 py-5 lg:hidden">
          {sidebarContent}
        </div>
      )}

      {/* 3-Column Mintlify / Blog-Doc Inspired Workspace */}
      <div className="mx-auto flex max-w-[1440px] gap-0 px-4 sm:px-6 lg:px-8">
        {/* Left Navigation Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-[#101B33]/10 py-8 pr-5 lg:block">
          <div className="sticky top-36 max-h-[calc(100vh-10rem)] overflow-y-auto pr-1">
            {sidebarContent}
          </div>
        </aside>

        {/* Main Documentation Content Area */}
        <main className="min-w-0 flex-1 py-8 lg:px-10 xl:px-14">
          {selectedDoc ? (
            /* ============================================================
               DOCUMENT READER VIEW
               ============================================================ */
            <article className="mx-auto max-w-3xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#66748A]">
                  <button
                    type="button"
                    onClick={() => selectOverview(false)}
                    className="cursor-pointer font-medium hover:text-[#101B33]"
                  >
                    Docs
                  </button>
                  <span>/</span>
                  <button
                    type="button"
                    onClick={() => selectCategory(selectedDoc.category)}
                    className="cursor-pointer font-medium hover:text-[#101B33]"
                  >
                    {CATEGORY_META[selectedDoc.category]?.plural ?? selectedDoc.category}
                  </button>
                  <span>/</span>
                  <span className="truncate font-medium text-[#101B33]">
                    {selectedDoc.title}
                  </span>
                </nav>

                <button
                  type="button"
                  onClick={() => selectOverview(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#244F91] hover:underline"
                >
                  <ArrowLeft strokeWidth={1.5} className="h-3.5 w-3.5" />
                  <span>All Docs</span>
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                    (CATEGORY_META[selectedDoc.category] ?? CATEGORY_META.Article).badgeClass
                  )}
                >
                  {selectedDoc.category}
                </span>
                {selectedDoc.tag && (
                  <span className="rounded-md border border-[#101B33]/10 bg-[#F7F9FC] px-2 py-0.5 text-[11px] font-medium text-[#435066]">
                    {selectedDoc.tag}
                  </span>
                )}
                {selectedDoc.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFCA20]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#735922]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>Featured</span>
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-[family-name:var(--font-sora)] text-2xl font-medium tracking-tight text-[#101B33] sm:text-4xl">
                {selectedDoc.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-[#101B33]/10 pb-5 text-xs text-[#66748A]">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  {selectedDoc.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDisplayDate(selectedDoc.publishedDate)}
                </span>
                <span>{estimateReadMinutes(selectedDoc.content)} min read</span>
              </div>

              {selectedDoc.coverImageUrl && (
                <div className="relative mt-6 h-56 w-full overflow-hidden rounded-xl border border-[#101B33]/10 bg-[#F7F9FC] sm:h-80">
                  <Image
                    src={resolvePublicMediaUrl(selectedDoc.coverImageUrl)}
                    alt={selectedDoc.title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              )}

              {/* Summary Callout */}
              <div
                id="doc-summary"
                className="mt-6 scroll-mt-32 rounded-xl border border-[#244F91]/20 bg-[#F7F9FC] p-4 sm:p-5"
              >
                <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.14em] text-[#244F91] uppercase">
                  Executive Summary
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#202A39] sm:text-[15px]">
                  {selectedDoc.summary}
                </p>
              </div>

              {/* Body */}
              <div className="mt-6">{renderFormattedBody(selectedDoc.content)}</div>

              {/* Previous / Next Docs Navigation */}
              <div className="mt-12 grid grid-cols-1 gap-3 border-t border-[#101B33]/10 pt-6 sm:grid-cols-2">
                {prevDoc ? (
                  <button
                    type="button"
                    onClick={() => openDoc(prevDoc)}
                    className="group flex cursor-pointer flex-col items-start rounded-xl border border-[#101B33]/10 bg-[#F7F9FC] p-4 text-left transition-colors hover:border-[#244F91]/40 hover:bg-white"
                  >
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#66748A]">
                      <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                      <span>Previous · {prevDoc.category}</span>
                    </span>
                    <span className="mt-1 line-clamp-1 font-[family-name:var(--font-sora)] text-sm font-medium text-[#101B33] group-hover:text-[#244F91]">
                      {prevDoc.title}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {nextDoc && (
                  <button
                    type="button"
                    onClick={() => openDoc(nextDoc)}
                    className="group flex cursor-pointer flex-col items-end rounded-xl border border-[#101B33]/10 bg-[#F7F9FC] p-4 text-right transition-colors hover:border-[#244F91]/40 hover:bg-white"
                  >
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#66748A]">
                      <span>Next · {nextDoc.category}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="mt-1 line-clamp-1 font-[family-name:var(--font-sora)] text-sm font-medium text-[#101B33] group-hover:text-[#244F91]">
                      {nextDoc.title}
                    </span>
                  </button>
                )}
              </div>
            </article>
          ) : (
            /* ============================================================
               STRUCTURED DOCUMENTATION OVERVIEW & CATEGORY INDEX
               ============================================================ */
            <div className="mx-auto max-w-4xl space-y-10">
              {/* 1. Simple Documentation Hero Block */}
              <section id="overview-hero" className="scroll-mt-32">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.16em] text-[#244F91] uppercase">
                  Documentation &amp; Publications
                </p>
                <h1 className="mt-2 font-[family-name:var(--font-sora)] text-3xl font-semibold tracking-tight text-[#101B33] sm:text-4xl">
                  {activeCategory === "All"
                    ? onlyFeatured
                      ? "Featured Highlights"
                      : "EQ14 Docs"
                    : `EQ14 ${CATEGORY_META[activeCategory].plural}`}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#435066] sm:text-base">
                  {activeCategory === "All"
                    ? "Articles, leadership blogs, company news, and verified achievements from EQ14 Corporate Training and Corporate Canvas."
                    : CATEGORY_META[activeCategory].shortDesc}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (filteredDocs[0]) openDoc(filteredDocs[0]);
                    }}
                    disabled={filteredDocs.length === 0}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#101B33] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#244F91] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span>Read Latest</span>
                    <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5 text-[#FFCA20]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectCategory(activeCategory === "All" ? "Article" : "All")}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#101B33]/15 bg-white px-4 text-xs font-semibold text-[#101B33] transition-colors hover:border-[#244F91]/40"
                  >
                    <span>{activeCategory === "All" ? "Browse Articles" : "All Categories"}</span>
                  </button>
                </div>
              </section>

              {/* Published Cards Grid (Matches "What's included" compact grid) */}
              <section id="publications-grid" className="scroll-mt-32 border-t border-[#101B33]/10 pt-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-[family-name:var(--font-sora)] text-lg font-semibold text-[#101B33]">
                    {searchQuery.trim()
                      ? `Search Results (${filteredDocs.length})`
                      : activeCategory === "All"
                        ? "Published Articles, Blogs, News & Achievements"
                        : `${CATEGORY_META[activeCategory].plural} (${filteredDocs.length})`}
                  </h2>

                  {activeCategory !== "All" || onlyFeatured || searchQuery.trim() ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        selectOverview(false);
                      }}
                      className="cursor-pointer text-xs font-semibold text-[#244F91] hover:underline"
                    >
                      Reset filters
                    </button>
                  ) : null}
                </div>

                {filteredDocs.length === 0 ? (
                  <div className="mt-4 rounded-xl border border-dashed border-[#101B33]/15 bg-[#F7F9FC] p-8 text-center">
                    <p className="font-[family-name:var(--font-sora)] text-sm font-medium text-[#101B33]">
                      {searchQuery.trim()
                        ? "No publications match your search query."
                        : "Ready for publications from the Admin Console."}
                    </p>
                    <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#66748A]">
                      {searchQuery.trim()
                        ? "Try a different keyword or clear the search filter."
                        : "Once Articles, Blogs, News, or Achievements are set to Published in Admin -> Docs & Publications, they appear cleanly in this grid."}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredDocs.map((item) => {
                      const meta = CATEGORY_META[item.category] ?? CATEGORY_META.Article;
                      const CatIcon = meta.icon;
                      const coverSrc = resolvePublicMediaUrl(item.coverImageUrl);
                      return (
                        <article
                          key={item.id}
                          onClick={() => openDoc(item)}
                          className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#101B33]/10 bg-[#F7F9FC]/60 p-4 transition-all duration-150 hover:border-[#244F91]/40 hover:bg-white hover:shadow-xs"
                        >
                          <div>
                            {coverSrc && (
                              <div className="relative mb-3.5 h-32 w-full overflow-hidden rounded-lg border border-[#101B33]/8 bg-white">
                                <Image
                                  src={coverSrc}
                                  alt={item.title}
                                  fill
                                  unoptimized
                                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                />
                              </div>
                            )}

                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={cn(
                                  "inline-flex h-7 w-7 items-center justify-center rounded-lg border",
                                  meta.iconBoxClass
                                )}
                              >
                                <CatIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                              <span className="font-[family-name:var(--font-mono)] text-[10.5px] text-[#66748A]">
                                {formatDisplayDate(item.publishedDate)}
                              </span>
                            </div>

                            <h3 className="mt-3 line-clamp-2 font-[family-name:var(--font-sora)] text-sm font-semibold leading-snug text-[#101B33] group-hover:text-[#244F91]">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#435066]">
                              {item.summary}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-[#101B33]/8 pt-2.5 text-[11px]">
                            <span className="font-medium text-[#66748A]">
                              {item.category}
                              {item.tag ? ` · ${item.tag}` : ""}
                            </span>
                            <span className="inline-flex items-center gap-1 font-semibold text-[#244F91]">
                              <span>Open</span>
                              <ArrowRight
                                strokeWidth={1.5}
                                className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                              />
                            </span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* 3. Explore by Category */}
              <section id="explore-docs" className="scroll-mt-32 border-t border-[#101B33]/10 pt-8">
                <h2 className="font-[family-name:var(--font-sora)] text-lg font-semibold text-[#101B33]">
                  Explore by Category
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {CATEGORIES.map((category) => {
                    const meta = CATEGORY_META[category];
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => selectCategory(category)}
                        className="group cursor-pointer rounded-xl border border-[#101B33]/10 bg-[#F7F9FC]/70 p-4 text-left transition-all hover:border-[#244F91]/40 hover:bg-white"
                      >
                        <p
                          className="font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-[0.14em] uppercase"
                          style={{ color: meta.accentHex }}
                        >
                          {category}
                        </p>
                        <p className="mt-1.5 font-[family-name:var(--font-sora)] text-sm font-semibold text-[#101B33] group-hover:text-[#244F91]">
                          {meta.plural}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#435066]">
                          {meta.shortDesc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          )}
        </main>

        {/* Right Table of Contents ("On This Page") */}
        <aside className="hidden w-52 shrink-0 py-8 pl-4 xl:block">
          <div className="sticky top-36 space-y-3 border-l border-[#101B33]/10 pl-4 text-xs">
            <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.14em] text-[#66748A] uppercase">
              On This Page
            </p>
            {selectedDoc ? (
              <ul className="space-y-2 text-[#435066]">
                <li>
                  <a href="#doc-summary" className="block hover:text-[#244F91]">
                    Executive Summary
                  </a>
                </li>
                {postHeadings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="block line-clamp-2 hover:text-[#244F91]">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-2 text-[#435066]">
                <li>
                  <a href="#overview-hero" className="block hover:text-[#244F91]">
                    EQ14 Docs
                  </a>
                </li>
                <li>
                  <a href="#publications-grid" className="block hover:text-[#244F91]">
                    Published Feed
                  </a>
                </li>
                <li>
                  <a href="#explore-docs" className="block hover:text-[#244F91]">
                    Explore by Category
                  </a>
                </li>
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
