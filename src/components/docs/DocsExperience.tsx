"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import DOMPurify from "dompurify";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  FileText,
  Image as ImageIcon,
  Menu,
  Newspaper,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  type PublicDocsCategory,
  type PublicDocsItem,
  resolvePublicMediaUrl,
  usePublicContent,
} from "../providers/PublicContentProvider";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "../sections/SectionBackdrop";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { ScrollReveal } from "../animations/ScrollReveal";

const CATEGORIES: PublicDocsCategory[] = ["Article", "Blog", "News", "Achievement", "Update"];

const CATEGORY_META: Record<
  PublicDocsCategory,
  {
    plural: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeClass: string;
    iconBoxClass: string;
  }
> = {
  Article: {
    plural: "Articles",
    icon: FileText,
    badgeClass: "border-[#244F91]/25 bg-[#244F91]/8 text-[#244F91]",
    iconBoxClass: "border-[#244F91]/20 bg-[#244F91]/8 text-[#244F91]",
  },
  Blog: {
    plural: "Blogs",
    icon: BookOpen,
    badgeClass: "border-[#087F82]/25 bg-[#087F82]/8 text-[#087F82]",
    iconBoxClass: "border-[#087F82]/20 bg-[#087F82]/8 text-[#087F82]",
  },
  News: {
    plural: "News",
    icon: Newspaper,
    badgeClass: "border-[#101B33]/20 bg-[#101B33]/6 text-[#101B33]",
    iconBoxClass: "border-[#101B33]/15 bg-[#101B33]/6 text-[#101B33]",
  },
  Achievement: {
    plural: "Achievements",
    icon: Award,
    badgeClass: "border-[#FFCA20]/50 bg-[#FFCA20]/18 text-[#735922]",
    iconBoxClass: "border-[#FFCA20]/45 bg-[#FFCA20]/18 text-[#8A6D2F]",
  },
  Update: {
    plural: "Updates",
    icon: ImageIcon,
    badgeClass: "border-emerald-600/25 bg-emerald-600/10 text-emerald-700",
    iconBoxClass: "border-emerald-600/25 bg-emerald-600/10 text-emerald-700",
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

function looksLikeHtml(value: string): boolean {
  return /<(?:p|h[1-6]|div|ul|ol|li|blockquote|figure|strong|em|u|s|a|img|br|hr)\b/i.test(
    String(value || "")
  );
}

function stripHtmlTags(value: string): string {
  return String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

function estimateReadMinutes(content: string): number {
  const plain = looksLikeHtml(content) ? stripHtmlTags(content) : String(content || "");
  const words = plain
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

function docDisplayTitle(doc: PublicDocsItem): string {
  const clean = String(doc.title || "").trim();
  if (clean) return clean;
  return doc.category === "Update" ? "EQ14 Photo Update" : "Untitled Publication";
}

function extractHeadings(content: string): Array<{ id: string; text: string }> {
  const raw = String(content || "");
  if (looksLikeHtml(raw)) {
    const headings: Array<{ id: string; text: string }> = [];
    const openRe = /<h([23])\b[^>]*>/gi;
    let match: RegExpExecArray | null;
    let idx = 0;
    while ((match = openRe.exec(raw)) !== null) {
      const level = match[1];
      const startIdx = match.index + match[0].length;
      const closeTag = `</h${level}>`;
      const closeIdx = raw.toLowerCase().indexOf(closeTag, startIdx);
      if (closeIdx === -1) continue;
      const inner = raw.slice(startIdx, closeIdx);
      const text = stripHtmlTags(inner).replace(/\s+/g, " ").trim();
      if (text) {
        headings.push({ id: `section-${idx}`, text });
        idx += 1;
      }
      openRe.lastIndex = closeIdx + closeTag.length;
    }
    return headings;
  }

  const blocks = raw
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

function removeForbiddenTagBlocks(html: string): string {
  let out = html;
  const tags = ["script", "style", "iframe", "object", "embed", "svg", "form"];
  for (const tag of tags) {
    const openPrefix = `<${tag}`;
    const closeTag = `</${tag}>`;
    let lower = out.toLowerCase();
    let start = lower.indexOf(openPrefix);
    while (start !== -1) {
      const nextChar = lower[start + openPrefix.length];
      if (nextChar && nextChar !== ">" && !/\s/.test(nextChar) && nextChar !== "/") {
        start = lower.indexOf(openPrefix, start + openPrefix.length);
        continue;
      }
      const closeIdx = lower.indexOf(closeTag, start);
      if (closeIdx === -1) {
        const tagEnd = lower.indexOf(">", start);
        if (tagEnd === -1) break;
        out = out.slice(0, start) + out.slice(tagEnd + 1);
      } else {
        out = out.slice(0, start) + out.slice(closeIdx + closeTag.length);
      }
      lower = out.toLowerCase();
      start = lower.indexOf(openPrefix);
    }
  }
  return out;
}

function stripAllEventHandlers(html: string): string {
  // Strip quoted, backticked, and unquoted inline event attributes (e.g. onerror=alert(1), ontoggle=...)
  return html
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|`[^`]*`|[^\s>]+)/gi, "")
    .replace(/\scontenteditable\s*=\s*(?:"[^"]*"|'[^']*'|`[^`]*`|[^\s>]+)/gi, "")
    .replace(/\sdraggable\s*=\s*(?:"[^"]*"|'[^']*'|`[^`]*`|[^\s>]+)/gi, "")
    .replace(/\seq-img-selected\b/g, "");
}

function removeNonAllowlistedTagsForSsr(html: string): string {
  const allowedTags = new Set([
    "p",
    "br",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "strong",
    "b",
    "em",
    "i",
    "u",
    "s",
    "del",
    "ul",
    "ol",
    "li",
    "blockquote",
    "figure",
    "figcaption",
    "a",
    "img",
    "hr",
    "code",
    "pre",
    "span",
    "div",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
  ]);
  return html.replace(/<\/?([a-z0-9-]+)([^>]*)>/gi, (full, tagName: string, attrs: string) => {
    const tag = tagName.toLowerCase();
    if (!allowedTags.has(tag)) return "";
    if (full.startsWith("</")) return `</${tag}>`;
    const cleanAttrs = stripAllEventHandlers(attrs).replace(
      /\b(href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi,
      (_m, attr: string, q1?: string, q2?: string, q3?: string) => {
        const raw = (q1 ?? q2 ?? q3 ?? "").trim();
        const decoded = raw
          .replace(/&#x([0-9a-f]+);?/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
          .replace(/&#(\d+);?/g, (_, dec: string) => String.fromCharCode(Number(dec)))
          .replace(/[\u0000-\u0020]+/g, "");
        if (/^(?:https?:|mailto:|\/(?!\/)|#)/i.test(decoded)) {
          const escaped = raw.replace(/"/g, "&quot;");
          return `${attr}="${escaped}"`;
        }
        return `${attr}="#"`;
      }
    );
    return `<${tag}${cleanAttrs}>`;
  });
}

function preparePublicWordHtml(rawHtml: string): string {
  const withoutDangerousBlocks = removeForbiddenTagBlocks(String(rawHtml || ""));
  let clean =
    typeof window !== "undefined"
      ? DOMPurify.sanitize(withoutDangerousBlocks, {
          FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "svg", "math", "form", "details"],
          FORBID_ATTR: ["contenteditable", "draggable"],
          ALLOW_DATA_ATTR: false,
        })
      : removeNonAllowlistedTagsForSsr(withoutDangerousBlocks);

  clean = stripAllEventHandlers(clean);

  clean = clean.replace(
    /(<img\b[^>]*?\bsrc\s*=\s*)(['"])([^'"]+)\2/gi,
    (_full, prefix: string, quote: string, srcValue: string) => {
      const resolved = resolvePublicMediaUrl(srcValue);
      return `${prefix}${quote}${resolved || srcValue}${quote}`;
    }
  );

  let headingIdx = 0;
  let cursor = 0;
  let withIds = "";
  const openHeadingRe = /<h([23])\b([^>]*)>/gi;
  let match: RegExpExecArray | null;
  while ((match = openHeadingRe.exec(clean)) !== null) {
    const level = match[1];
    const attrs = match[2] || "";
    const openEnd = match.index + match[0].length;
    const closeTag = `</h${level}>`;
    const closeIdx = clean.toLowerCase().indexOf(closeTag, openEnd);
    if (closeIdx === -1) continue;
    const inner = clean.slice(openEnd, closeIdx);
    const text = stripHtmlTags(inner).replace(/\s+/g, " ").trim();
    if (!text) continue;
    const cleanedAttrs = attrs.replace(/\bid\s*=\s*(['"])[^'"]*\1/gi, "");
    withIds += clean.slice(cursor, match.index);
    withIds += `<h${level} id="section-${headingIdx}"${cleanedAttrs}>`;
    cursor = openEnd;
    headingIdx += 1;
    openHeadingRe.lastIndex = closeIdx + closeTag.length;
  }
  withIds += clean.slice(cursor);

  return withIds;
}

function renderInlineMarkdown(text: string): React.ReactNode {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#101B33]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-[#101B33]/6 px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[0.9em] text-[#101B33]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const safeHref = /^https?:\/\//i.test(href) || href.startsWith("/") ? href : "#";
      return (
        <a
          key={idx}
          href={safeHref}
          target={safeHref.startsWith("http") ? "_blank" : undefined}
          rel={safeHref.startsWith("http") ? "noreferrer" : undefined}
          className="font-medium text-[#244F91] underline underline-offset-2 hover:text-[#101B33]"
        >
          {label}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderFormattedBody(
  content: string,
  onImageClick?: (src: string) => void
): React.ReactNode {
  const blocks = String(content || "")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block, idx) => {
    const imgMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(block);
    if (imgMatch) {
      const [, rawMeta, rawUrl] = imgMatch;
      const [captionPart, posPart] = rawMeta.split("|").map((s) => s.trim());
      const align = (posPart || "center").toLowerCase();
      const src = resolvePublicMediaUrl(rawUrl.trim());
      return (
        <figure
          key={idx}
          className={cn(
            "my-5 overflow-hidden rounded-xl border border-[#101B33]/10 bg-[#F7F9FC]",
            align === "left" && "sm:float-left sm:mr-6 sm:mb-4 sm:w-72",
            align === "right" && "sm:float-right sm:ml-6 sm:mb-4 sm:w-72",
            align === "center" && "mx-auto max-w-2xl",
            align === "full" && "w-full"
          )}
        >
          <button
            type="button"
            onClick={() => onImageClick?.(src)}
            className="block w-full cursor-zoom-in overflow-hidden text-left"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={captionPart || "Article illustration"}
              className="max-h-96 w-full object-cover transition-transform duration-300 hover:scale-[1.01]"
            />
          </button>
          {captionPart && (
            <figcaption className="border-t border-[#101B33]/8 px-3.5 py-2 text-xs text-[#5B6A80]">
              {captionPart}
            </figcaption>
          )}
        </figure>
      );
    }

    if (block.startsWith("## ") || block.startsWith("### ")) {
      const isH3 = block.startsWith("### ");
      const heading = block.replace(/^#{2,3}\s+/, "");
      return isH3 ? (
        <h3
          key={idx}
          id={`section-${idx}`}
          className="mt-6 clear-both scroll-mt-32 font-[family-name:var(--font-sora)] text-lg font-medium text-[#101B33]"
        >
          {heading}
        </h3>
      ) : (
        <h2
          key={idx}
          id={`section-${idx}`}
          className="mt-8 clear-both scroll-mt-32 border-b border-[#101B33]/8 pb-2 font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33]"
        >
          {heading}
        </h2>
      );
    }

    if (block.startsWith("> ")) {
      const quoteText = block
        .split("\n")
        .map((line) => line.replace(/^>\s?/, "").replace(/^\[![A-Z]+\]\s*/, ""))
        .join("\n");
      return (
        <blockquote
          key={idx}
          className="my-5 rounded-r-xl border-l-4 border-[#244F91] bg-[#F7F9FC] px-4 py-3 text-[15px] leading-relaxed text-[#202A39] italic"
        >
          {renderInlineMarkdown(quoteText)}
        </blockquote>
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
              <span>{renderInlineMarkdown(line.replace(/^[-*•]\s+/, ""))}</span>
            </li>
          ))}
        </ul>
      );
    }

    const isNumberedList = lines.length > 0 && lines.every((l) => /^\d+[.)]\s+/.test(l));
    if (isNumberedList) {
      return (
        <ol key={idx} className="my-4 list-decimal space-y-2 pl-6 text-[15px] leading-relaxed text-[#3B475C]">
          {lines.map((line, lineIdx) => (
            <li key={lineIdx}>{renderInlineMarkdown(line.replace(/^\d+[.)]\s+/, ""))}</li>
          ))}
        </ol>
      );
    }

    return (
      <p
        key={idx}
        className="my-4 text-[15px] leading-relaxed whitespace-pre-line text-[#3B475C] sm:text-base"
      >
        {renderInlineMarkdown(block)}
      </p>
    );
  });
}

export function DocsExperience({
  initialDocs,
  initialSlug,
}: {
  initialDocs?: PublicDocsItem[];
  initialSlug?: string;
} = {}) {
  const router = useRouter();
  const { docs: liveDocs } = usePublicContent();
  const docs = useMemo(
    () => (liveDocs.length > 0 ? liveDocs : (initialDocs ?? [])),
    [liveDocs, initialDocs]
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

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
      catParam === "Achievement" ||
      catParam === "Update"
        ? catParam
        : "All";
    return {
      activeCategory: validCategory,
      selectedSlugOrId: initialSlug || params.get("post"),
      onlyFeatured: params.get("view") === "featured",
    };
  }, [locationSearch, initialSlug]);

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
    setMobileNavOpen(false);
    if (initialSlug) {
      router.push(featured ? "/docs/?view=featured" : "/docs/");
      return;
    }
    updateQueryParams((params) => {
      params.delete("post");
      params.delete("category");
      if (featured) params.set("view", "featured");
      else params.delete("view");
    });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectCategory = (category: "All" | PublicDocsCategory) => {
    setMobileNavOpen(false);
    if (initialSlug) {
      router.push(category === "All" ? "/docs/" : `/docs/?category=${encodeURIComponent(category)}`);
      return;
    }
    updateQueryParams((params) => {
      params.delete("post");
      params.delete("view");
      if (category === "All") params.delete("category");
      else params.set("category", category);
    });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
    <nav aria-label="Docs navigation" className="space-y-5 text-[13px]">
      <ul className="space-y-0.5">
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
            <span>All Posts</span>
          </button>
        </li>
      </ul>

      <div>
        <p className="px-2.5 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.14em] text-[#66748A] uppercase">
          Categories
        </p>
        <ul className="mt-2 space-y-0.5">
          {CATEGORIES.map((category) => {
            const meta = CATEGORY_META[category];
            const isCatActive = !selectedDoc && activeCategory === category;

            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => selectCategory(category)}
                  className={cn(
                    "flex w-full cursor-pointer items-center rounded-lg px-2.5 py-2 text-left transition-colors",
                    isCatActive
                      ? "border-l-2 border-[#244F91] bg-[#244F91]/8 font-semibold text-[#101B33]"
                      : "text-[#435066] hover:bg-[#101B33]/5 hover:text-[#101B33]"
                  )}
                >
                  <span>{meta.plural}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );

  const sectionHeading = searchQuery.trim()
    ? `Search Results (${filteredDocs.length})`
    : onlyFeatured
      ? "Featured"
      : activeCategory === "All"
        ? "Docs"
        : CATEGORY_META[activeCategory].plural;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white pt-16 text-[#202A39]">
      <SectionBackdrop theme="docs" tone="training" className="opacity-45" />
      {/* Sticky Search Sub-Bar */}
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
              <span>Categories</span>
            </button>
          </div>

          <div className="flex flex-1 items-center justify-end sm:max-w-sm">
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
                placeholder="Search posts..."
                aria-label="Search Docs"
                className="h-9 w-full rounded-lg border border-[#101B33]/12 bg-[#F7F9FC] pr-3 pl-9 text-xs text-[#101B33] placeholder:text-[#66748A] focus:border-[#244F91] focus:bg-white focus:outline-none focus-visible:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Categories Drawer */}
      {mobileNavOpen && (
        <div className="border-b border-[#101B33]/10 bg-[#F7F9FC] px-4 py-5 lg:hidden">
          {sidebarContent}
        </div>
      )}

      {/* Clean Sidebar + Posts Feed / Reader */}
      <div className="relative z-10 mx-auto flex max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <aside className="hidden w-60 shrink-0 border-r border-[#101B33]/10 py-8 pr-6 lg:block">
          <div className="sticky top-36 max-h-[calc(100vh-10rem)] overflow-y-auto pr-1">
            {sidebarContent}
          </div>
        </aside>

        <main className="min-w-0 flex-1 py-8 lg:px-8">
          {selectedDoc ? (
            /* ============================================================
               DOCUMENT READER VIEW
               ============================================================ */
            <article className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#66748A]">
                  <Link
                    href="/docs/"
                    onClick={(e) => {
                      if (!initialSlug) {
                        e.preventDefault();
                        selectOverview(false);
                      }
                    }}
                    className="font-medium hover:text-[#101B33]"
                  >
                    Docs
                  </Link>
                  <span>/</span>
                  <Link
                    href={`/docs/?category=${encodeURIComponent(selectedDoc.category)}`}
                    onClick={(e) => {
                      if (!initialSlug) {
                        e.preventDefault();
                        selectCategory(selectedDoc.category);
                      }
                    }}
                    className="font-medium hover:text-[#101B33]"
                  >
                    {CATEGORY_META[selectedDoc.category]?.plural ?? selectedDoc.category}
                  </Link>
                  <span>/</span>
                  <span className="truncate font-medium text-[#101B33]">
                    {docDisplayTitle(selectedDoc)}
                  </span>
                </nav>

                <Link
                  href="/docs/"
                  onClick={(e) => {
                    if (!initialSlug) {
                      e.preventDefault();
                      selectOverview(false);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244F91] hover:underline"
                >
                  <ArrowLeft strokeWidth={1.5} className="h-3.5 w-3.5" />
                  <span>Back</span>
                </Link>
              </div>

              {(() => {
                const coverPos =
                  selectedDoc.coverPosition ||
                  (selectedDoc.category === "Update" ? "compact-inline" : "top-banner");
                const coverSrc = resolvePublicMediaUrl(selectedDoc.coverImageUrl);
                const showCover = Boolean(coverSrc) && coverPos !== "none";
                const isSplit = showCover && (coverPos === "left-split" || coverPos === "right-split");

                return (
                  <>
                    <div
                      className={cn(
                        "mt-6 gap-6",
                        isSplit ? "grid grid-cols-1 md:grid-cols-12 md:items-center" : ""
                      )}
                    >
                      {showCover && coverPos === "left-split" && (
                        <button
                          type="button"
                          onClick={() => setLightboxImage(coverSrc)}
                          className="relative h-60 w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#101B33]/10 bg-[#F7F9FC] md:col-span-5"
                        >
                          <Image
                            src={coverSrc}
                            alt={selectedDoc.title}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </button>
                      )}

                      <div className={isSplit ? "md:col-span-7" : ""}>
                        <div className="flex flex-wrap items-center gap-2.5">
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
                          {docDisplayTitle(selectedDoc)}
                        </h1>

                        <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-[#101B33]/10 pb-5 text-xs text-[#66748A]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            {formatDisplayDate(selectedDoc.publishedDate)}
                          </span>
                          {selectedDoc.author && <span>By {selectedDoc.author}</span>}
                          {selectedDoc.content.trim() ? (
                            <span>{estimateReadMinutes(selectedDoc.content)} min read</span>
                          ) : null}
                        </div>
                      </div>

                      {showCover && coverPos === "right-split" && (
                        <button
                          type="button"
                          onClick={() => setLightboxImage(coverSrc)}
                          className="relative h-60 w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#101B33]/10 bg-[#F7F9FC] md:col-span-5"
                        >
                          <Image
                            src={coverSrc}
                            alt={selectedDoc.title}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </button>
                      )}
                    </div>

                    {showCover && !isSplit && (
                      <button
                        type="button"
                        onClick={() => setLightboxImage(coverSrc)}
                        className={cn(
                          "relative mt-6 block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#101B33]/10 bg-[#F7F9FC]",
                          coverPos === "hero-wide"
                            ? "h-64 sm:h-[420px]"
                            : coverPos === "compact-inline"
                              ? "aspect-[16/10] sm:min-h-[380px]"
                              : "h-56 sm:h-80"
                        )}
                      >
                        <Image
                          src={coverSrc}
                          alt={selectedDoc.title}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </button>
                    )}
                  </>
                );
              })()}

              {selectedDoc.summary.trim() && (
                <p
                  id="doc-summary"
                  className="mt-6 scroll-mt-32 rounded-xl border border-[#101B33]/10 bg-[#F7F9FC] p-4 text-sm leading-relaxed text-[#202A39] sm:p-5 sm:text-[15px]"
                >
                  {selectedDoc.summary}
                </p>
              )}

              {selectedDoc.content.trim() && (
                <div className="mt-6">
                  {looksLikeHtml(selectedDoc.content) ? (
                    <div
                      className="msword-canvas"
                      onClick={(e) => {
                        const target = e.target as HTMLElement | null;
                        if (target && target.tagName === "IMG") {
                          const imgEl = target as HTMLImageElement;
                          if (imgEl.currentSrc || imgEl.src) {
                            setLightboxImage(imgEl.currentSrc || imgEl.src);
                          }
                        }
                      }}
                      dangerouslySetInnerHTML={{
                        __html: preparePublicWordHtml(selectedDoc.content),
                      }}
                    />
                  ) : (
                    renderFormattedBody(selectedDoc.content, (src) => setLightboxImage(src))
                  )}
                </div>
              )}

              {Array.isArray(selectedDoc.galleryImages) &&
                selectedDoc.galleryImages.length > 0 && (
                  <section className="clear-both mt-6 border-t border-[#101B33]/10 pt-6">
                    <h2 className="font-[family-name:var(--font-sora)] text-base font-semibold text-[#101B33]">
                      Gallery ({selectedDoc.galleryImages.length})
                    </h2>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {selectedDoc.galleryImages.map((gImg, gIdx) => {
                        const gSrc = resolvePublicMediaUrl(gImg.url);
                        if (!gSrc) return null;
                        return (
                          <figure
                            key={gImg.id || gIdx}
                            className={cn(
                              "overflow-hidden rounded-xl border border-[#101B33]/10 bg-[#F7F9FC]",
                              gImg.layout === "full-width" && "sm:col-span-2"
                            )}
                          >
                            <button
                              type="button"
                              onClick={() => setLightboxImage(gSrc)}
                              className="block w-full cursor-zoom-in overflow-hidden"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={gSrc}
                                alt={gImg.caption || `${selectedDoc.title} image ${gIdx + 1}`}
                                className={cn(
                                  "w-full object-cover transition-transform duration-300 hover:scale-[1.02]",
                                  gImg.layout === "full-width" ? "max-h-96" : "h-56"
                                )}
                              />
                            </button>
                            {gImg.caption && (
                              <figcaption className="border-t border-[#101B33]/8 px-3.5 py-2 text-xs text-[#5B6A80]">
                                {gImg.caption}
                              </figcaption>
                            )}
                          </figure>
                        );
                      })}
                    </div>
                  </section>
                )}

              {(prevDoc || nextDoc) && (
                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#101B33]/10 pt-6 sm:grid-cols-2">
                  {prevDoc ? (
                    <Link
                      href={`/docs/${encodeURIComponent(prevDoc.slug || prevDoc.id)}/`}
                      className="group flex flex-col items-start rounded-xl border border-[#101B33]/10 bg-[#F7F9FC] p-4 text-left transition-colors hover:border-[#244F91]/40 hover:bg-white"
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#66748A]">
                        <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                        <span>Previous · {prevDoc.category}</span>
                      </span>
                      <span className="mt-1 line-clamp-1 font-[family-name:var(--font-sora)] text-sm font-medium text-[#101B33] group-hover:text-[#244F91]">
                        {docDisplayTitle(prevDoc)}
                      </span>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {nextDoc && (
                    <Link
                      href={`/docs/${encodeURIComponent(nextDoc.slug || nextDoc.id)}/`}
                      className="group flex flex-col items-end rounded-xl border border-[#101B33]/10 bg-[#F7F9FC] p-4 text-right transition-colors hover:border-[#244F91]/40 hover:bg-white"
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#66748A]">
                        <span>Next · {nextDoc.category}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className="mt-1 line-clamp-1 font-[family-name:var(--font-sora)] text-sm font-medium text-[#101B33] group-hover:text-[#244F91]">
                        {docDisplayTitle(nextDoc)}
                      </span>
                    </Link>
                  )}
                </div>
              )}

              {/* Internal SEO Cross-Links connecting every publication back to EQ14 core divisions */}
              <aside className="mt-6 rounded-2xl border border-[#101B33]/10 bg-[#F7F9FC] p-5">
                <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.14em] text-[#244F91] uppercase">
                  Explore EQ14 Capabilities
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Link
                    href="/corporate-training/"
                    className="rounded-xl border border-[#101B33]/10 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#101B33] transition-colors hover:border-[#244F91]/40 hover:text-[#244F91]"
                  >
                    Corporate Training &amp; Leadership Programs →
                  </Link>
                  <Link
                    href="/corporate-canvas/"
                    className="rounded-xl border border-[#101B33]/10 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#101B33] transition-colors hover:border-[#244F91]/40 hover:text-[#244F91]"
                  >
                    Corporate Canvas Events &amp; Strategic Offsites →
                  </Link>
                  <Link
                    href="/contact/"
                    className="rounded-xl border border-[#101B33]/10 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#101B33] transition-colors hover:border-[#244F91]/40 hover:text-[#244F91]"
                  >
                    Request Program Proposal →
                  </Link>
                </div>
              </aside>
            </article>
          ) : (
            /* ============================================================
               CLEAN POSTS FEED — ONLY PUBLISHED POSTS
               ============================================================ */
            <div className="mx-auto max-w-5xl">
              <ParallaxLayer speed={-12}>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#101B33]/10 pb-6">
                  <h1 className="font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-tight text-[#101B33] sm:text-3xl">
                    {sectionHeading}
                  </h1>

                  {(activeCategory !== "All" || onlyFeatured || searchQuery.trim()) && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        selectOverview(false);
                      }}
                      className="cursor-pointer text-xs font-semibold text-[#244F91] hover:underline"
                    >
                      Show all
                    </button>
                  )}
                </div>
              </ParallaxLayer>

              {filteredDocs.length === 0 ? (
                <div className="py-20 text-center">
                  <p className="font-[family-name:var(--font-sora)] text-base font-medium text-[#101B33]">
                    {searchQuery.trim() ? "No matching posts found." : "No posts published yet."}
                  </p>
                </div>
              ) : (
                <div className="mt-6 grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredDocs.map((item, idx) => {
                    const meta = CATEGORY_META[item.category] ?? CATEGORY_META.Article;
                    const CatIcon = meta.icon;
                    const coverSrc = resolvePublicMediaUrl(item.coverImageUrl);
                    return (
                      <ParallaxLayer key={item.id} speed={idx % 3 === 1 ? 16 : 8} stretch>
                        <ScrollReveal delay={(idx % 3) * 0.04} className="h-full">
                          <Link
                            href={`/docs/${encodeURIComponent(item.slug || item.id)}/`}
                            className="group flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-xl border border-[#101B33]/10 bg-[#F7F9FC]/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#244F91]/40 hover:bg-white hover:shadow-sm"
                          >
                            <div>
                              {coverSrc && (
                                <div className="relative mb-3.5 h-36 w-full overflow-hidden rounded-lg border border-[#101B33]/8 bg-white">
                                  <Image
                                    src={coverSrc}
                                    alt={item.title}
                                    fill
                                    unoptimized
                                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                  />
                                  {(item.galleryImages?.length ?? 0) > 0 && (
                                    <span className="absolute right-2 bottom-2 rounded-md bg-[#101B33]/80 px-2 py-0.5 text-[10px] font-semibold text-white">
                                      +{item.galleryImages?.length} photos
                                    </span>
                                  )}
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

                              <h2 className="mt-3 line-clamp-2 font-[family-name:var(--font-sora)] text-sm font-semibold leading-snug text-[#101B33] group-hover:text-[#244F91]">
                                {docDisplayTitle(item)}
                              </h2>
                              {item.summary.trim() && (
                                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#435066]">
                                  {item.summary}
                                </p>
                              )}
                            </div>

                            <div className="mt-4 flex items-center justify-between border-t border-[#101B33]/8 pt-2.5 text-[11px]">
                              <span className="font-medium text-[#66748A]">
                                {item.category}
                                {item.tag ? ` · ${item.tag}` : ""}
                              </span>
                              <span className="inline-flex items-center gap-1 font-semibold text-[#244F91]">
                                <span>Read</span>
                                <ArrowRight
                                  strokeWidth={1.5}
                                  className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                                />
                              </span>
                            </div>
                          </Link>
                        </ScrollReveal>
                      </ParallaxLayer>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </main>

        {/* Right Table of Contents — only shown when viewing a post with subheadings */}
        {selectedDoc && postHeadings.length > 0 && (
          <aside className="hidden w-52 shrink-0 py-8 pl-4 xl:block">
            <div className="sticky top-36 space-y-3 border-l border-[#101B33]/10 pl-4 text-xs">
              <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.14em] text-[#66748A] uppercase">
                On This Page
              </p>
              <ul className="space-y-2 text-[#435066]">
                <li>
                  <a href="#doc-summary" className="block hover:text-[#244F91]">
                    Summary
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
            </div>
          </aside>
        )}
      </div>

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <button
            type="button"
            aria-label="Close image preview"
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightboxImage}
            alt="Document visual preview"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
