"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { resolvePublicMediaUrl } from "./PublicContentProvider";
import { hasColorTokens, parseColorTokens, stripColorTokens } from "@/lib/richText";

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

type DraftConfig = Record<string, JsonValue>;

interface IndexedField {
  pathStr: string;
  path: Array<string | number>;
  section: string;
  label: string;
  value: string;
  normalized: string;
  contextPathStr?: string;
  kind: "text" | "link" | "faq" | "object";
}

interface SyncMessage {
  type: "EQ14_SB_SYNC";
  draft?: DraftConfig;
  baselineDefaults?: DraftConfig;
  publishedBaseline?: DraftConfig;
  lastEdit?: { path: string; previousValue?: JsonValue } | null;
  textOrigins?: Record<string, string>;
  editMode?: boolean;
  selectedPath?: string;
}

const STYLE_ELEMENT_ID = "eq14-sb-preview-style";
const BADGE_ELEMENT_ID = "eq14-sb-hover-pill";

const DEFAULT_MEDIA_HINTS: Record<string, string[]> = {
  logo: ["/logo.webp"],
  logoSmall: ["/logo-sm.webp"],
  heroVideo: ["/hero.mp4"],
  heroPoster: ["/images/canvas-events-hero.webp"],
  canvasHero: ["/images/canvas-events-hero.jpg"],
  canvasCard: ["/images/canvas-events-hero-sm.webp"],
  canvasRetreat: ["/images/canvas-retreat-spotlight.jpg"],
  trainingWorkshop: ["/images/training-workshop-sm.webp"],
  contactTrainingImage: ["/corporate_training.webp"],
  contactEventImage: ["/plan-event.webp"],
  ogDefault: ["/eq14-logo.webp"],
};

function isTrustedAdminOrigin(origin: string): boolean {
  if (!origin || origin === "null") return false;
  if (typeof window !== "undefined" && origin === window.location.origin) return true;
  const configured = process.env.NEXT_PUBLIC_ADMIN_URL?.trim();
  if (configured) {
    try {
      if (origin === new URL(configured).origin) return true;
    } catch {
      // Ignore invalid env URL
    }
  }
  try {
    const parsed = new URL(origin);
    if (
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname.endsWith(".equation14.com") ||
      parsed.hostname === "equation14.com" ||
      parsed.hostname.endsWith(".vercel.app")
    ) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

function normalizeText(raw: string): string {
  return stripColorTokens(raw).replace(/\s+/g, " ").trim();
}

const PREVIEW_SECTION_NAMES: Record<string, string> = {
  images: "Media",
  heroContent: "Home › Hero",
  siteConfig: "Brand & Contact",
  primaryNavigation: "Header Menu",
  footerColumns: "Footer",
  faqContent: "FAQs",
  corporateTrainingData: "Training",
  corporateTrainingExtendedData: "Training Tracks",
  corporateCanvasData: "Canvas",
  corporateCanvasEventsData: "Canvas Events",
  ui: "Page Copy",
};

const PREVIEW_SUBSECTION_NAMES: Record<string, string> = {
  navbar: "Header",
  whatsapp: "WhatsApp",
  privacyBanner: "Cookie Notice",
  divisionsStrip: "Home › Services Vertical",
  finalCta: "Home › Bottom CTA",
  contactPage: "Contact › Header",
  heroTypewriter: "Home › Hero Typewriter",
  aboutSection: "Home › Who We Are",
  fayolSection: "Home › Fayol 14 Principles",
  trainingSections: "Training › Headers",
  canvasSections: "Canvas › Labels",
  ideaToExecute: "Idea to Execute",
  portfolio: "Event Portfolio",
  tracks: "Practice Tracks",
  categories: "16 Programs",
  methodology: "Delivery Methodology",
  home: "Home Page",
  training: "Training Card",
  canvas: "Canvas Card",
};

const IMAGE_SLOT_NAMES: Record<string, string> = {
  logo: "Header & Footer Logo",
  logoSmall: "Compact Mobile Logo",
  heroVideo: "Home Hero Background Video",
  heroPoster: "Home Hero Poster",
  canvasHero: "Canvas Hero Background",
  canvasCard: "Home › Canvas Card Photo",
  canvasRetreat: "Canvas › Destination Retreats Photo Gallery",
  trainingWorkshop: "Training Showcase Photo Gallery",
  contactTrainingImage: "Contact › Training Visual",
  contactEventImage: "Contact › Event Visual",
  ogDefault: "Social Share OG Image",
};

function formatFriendlyLabel(path: Array<string | number>): string {
  if (path.length === 0) return "Content";
  const root = String(path[0]);
  if (root === "images" && path[1]) {
    const slot = String(path[1]);
    return IMAGE_SLOT_NAMES[slot] || `Media › ${slot}`;
  }

  const parts: string[] = [];
  const rootName = PREVIEW_SECTION_NAMES[root];
  const second = path[1] !== undefined ? String(path[1]) : "";
  const secondName = second ? PREVIEW_SUBSECTION_NAMES[second] : "";

  if (root === "ui" && secondName) {
    parts.push(secondName);
  } else {
    if (rootName) parts.push(rootName);
    if (secondName) parts.push(secondName);
    else if (typeof path[1] === "number") parts.push(`#${path[1] + 1}`);
    else if (second) parts.push(second.replace(/([A-Z])/g, " $1").trim());
  }

  for (const part of path.slice(2)) {
    if (typeof part === "number") {
      parts.push(`#${part + 1}`);
    } else {
      const mapped = PREVIEW_SUBSECTION_NAMES[part];
      parts.push(mapped || part.replace(/([A-Z])/g, " $1").trim());
    }
  }
  return parts.join(" › ");
}

function classifyField(
  path: Array<string | number>,
  parentObj: Record<string, JsonValue> | null
): { kind: IndexedField["kind"]; contextPathStr?: string } {
  const section = String(path[0] || "");
  if (section === "faqContent" && path.length >= 2) {
    const last = String(path[path.length - 1]);
    if (last === "question" || last === "answer") {
      return {
        kind: "faq",
        contextPathStr: path.slice(0, -1).map(String).join("."),
      };
    }
  }
  if (parentObj && typeof parentObj.href === "string") {
    return {
      kind: "link",
      contextPathStr: path.slice(0, -1).map(String).join("."),
    };
  }
  if (
    parentObj &&
    (typeof parentObj.cta === "string" ||
      typeof parentObj.focus === "string" ||
      typeof parentObj.summary === "string" ||
      typeof parentObj.subtitle === "string")
  ) {
    return {
      kind: "object",
      contextPathStr: path.slice(0, -1).map(String).join("."),
    };
  }
  return { kind: "text" };
}

function indexDraftFields(
  draft: DraftConfig,
  baselineDefaults?: DraftConfig | null,
  publishedBaseline?: DraftConfig | null
): {
  byExactText: Map<string, IndexedField[]>;
  byPath: Map<string, string>;
  fields: IndexedField[];
} {
  const fields: IndexedField[] = [];
  const byPath = new Map<string, string>();
  const byExactText = new Map<string, IndexedField[]>();
  const seenPathText = new Set<string>();

  const walk = (
    node: JsonValue | undefined,
    path: Array<string | number>,
    parentObj: Record<string, JsonValue> | null,
    isBaseline: boolean
  ) => {
    if (typeof node === "string") {
      const pathStr = path.map(String).join(".");
      if (!isBaseline) {
        byPath.set(pathStr, node);
      }
      const key = String(path[path.length - 1] || "");
      const section = String(path[0] || "");
      if (
        section === "images" ||
        key === "href" ||
        key === "id" ||
        key === "slug" ||
        key === "accent" ||
        key === "accentHex" ||
        key === "path" ||
        key === "status" ||
        section === "rebuildWebhookUrl"
      ) {
        return;
      }
      const norm = normalizeText(node);
      if (norm.length < 2) return;
      const dedupeKey = `${pathStr}::${norm}`;
      if (seenPathText.has(dedupeKey)) return;
      seenPathText.add(dedupeKey);

      const meta = classifyField(path, parentObj);
      const entry: IndexedField = {
        pathStr,
        path,
        section,
        label: formatFriendlyLabel(path) || section,
        value: node,
        normalized: norm,
        contextPathStr: meta.contextPathStr,
        kind: meta.kind,
      };
      fields.push(entry);
      const list = byExactText.get(norm);
      if (list) {
        list.push(entry);
      } else {
        byExactText.set(norm, [entry]);
      }
      return;
    }

    if (Array.isArray(node)) {
      node.forEach((child, idx) => walk(child, [...path, idx], null, isBaseline));
      return;
    }

    if (node && typeof node === "object") {
      const obj = node as Record<string, JsonValue>;
      for (const [k, child] of Object.entries(obj)) {
        walk(child, [...path, k], obj, isBaseline);
      }
    }
  };

  for (const [section, value] of Object.entries(draft)) {
    if (section === "rebuildWebhookUrl") continue;
    walk(value, [section], null, false);
  }
  if (publishedBaseline) {
    for (const [section, value] of Object.entries(publishedBaseline)) {
      if (section === "rebuildWebhookUrl") continue;
      walk(value, [section], null, true);
    }
  }
  if (baselineDefaults) {
    for (const [section, value] of Object.entries(baselineDefaults)) {
      if (section === "rebuildWebhookUrl") continue;
      walk(value, [section], null, true);
    }
  }

  return { byExactText, byPath, fields };
}

function pickBestMatch(candidates: IndexedField[] | undefined, host: HTMLElement): IndexedField | null {
  if (!candidates || candidates.length === 0) return null;
  if (candidates.length === 1) return candidates[0];

  if (host.closest("header")) {
    return (
      candidates.find((c) => c.section === "primaryNavigation" || c.pathStr.startsWith("ui.navbar")) ??
      candidates[0]
    );
  }
  if (host.closest("footer")) {
    return (
      candidates.find((c) => c.section === "footerColumns" || c.section === "siteConfig") ??
      candidates[0]
    );
  }
  return (
    candidates.find(
      (c) =>
        c.section !== "primaryNavigation" &&
        c.section !== "footerColumns" &&
        !c.pathStr.startsWith("siteConfig.contact.inquiryCategories")
    ) ?? candidates[0]
  );
}

function getValueAtPath(root: DraftConfig, pathStr: string): JsonValue | undefined {
  if (!pathStr) return undefined;
  const parts = pathStr.split(".");
  let curr: JsonValue | undefined = root as JsonValue;
  for (const part of parts) {
    if (curr === null || typeof curr !== "object") return undefined;
    if (Array.isArray(curr)) {
      const idx = Number.parseInt(part, 10);
      if (!Number.isFinite(idx)) return undefined;
      curr = curr[idx];
    } else {
      curr = (curr as Record<string, JsonValue>)[part];
    }
  }
  return curr;
}

function pickStampHost(textNode: Text): HTMLElement | null {
  const el = textNode.parentElement;
  if (!el) return null;
  if (el.closest('[data-sb-rich="1"]')) return null;
  if (el.closest(`#${BADGE_ELEMENT_ID}`)) return null;
  const tag = el.tagName;
  if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "SVG" || tag === "PATH") {
    return null;
  }
  if (el.getAttribute("aria-hidden") === "true" && !el.closest("svg")) {
    // Allow decorative headline blocks only if they aren't typewriter carets/icons
    if (el.classList.contains("eq14-type-caret") || el.classList.contains("eq14-accent-mark")) {
      return null;
    }
  }
  return el;
}

/**
 * Activates only when loaded inside the Admin Full Site Builder iframe (`?sbEdit=1`).
 * Connects via `postMessage` so admins can click text/links/images in Live Preview
 * to open contextual editors and see edits/deletions update in real time.
 */
export function SiteBuilderPreviewBridge() {
  const pathname = usePathname();
  const isBridgeEnabledRef = useRef(false);
  const parentOriginRef = useRef<string>("");
  const draftRef = useRef<DraftConfig | null>(null);
  const baselineRef = useRef<DraftConfig | null>(null);
  const publishedBaselineRef = useRef<DraftConfig | null>(null);
  const lastEditRef = useRef<SyncMessage["lastEdit"]>(null);
  const textOriginsRef = useRef<Record<string, string>>({});
  const editModeRef = useRef(true);
  const selectedPathRef = useRef("");

  const stampedTextsRef = useRef<Map<string, Set<Text>>>(new Map());
  // Remembers which deployed text was first bound to a path, so re-rendered
  // hosts keep matching even after the draft value changed.
  const pathByOriginalTextRef = useRef<Map<string, string>>(new Map());
  const hostElementDefaultsRef = useRef<WeakMap<HTMLElement, string>>(new WeakMap());
  const mediaOriginalSrcRef = useRef<WeakMap<Element, string>>(new WeakMap());
  const textOriginalRef = useRef<WeakMap<Text, string>>(new WeakMap());
  const richHolderRef = useRef<WeakMap<Text, HTMLElement>>(new WeakMap());
  const richHolderSourcesRef = useRef<Map<HTMLElement, Text>>(new Map());

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.parent === window) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("sbEdit") !== "1") return;

    isBridgeEnabledRef.current = true;
    if (document.referrer) {
      try {
        const refOrigin = new URL(document.referrer).origin;
        if (isTrustedAdminOrigin(refOrigin)) {
          parentOriginRef.current = refOrigin;
        }
      } catch {
        // Ignore malformed referrer
      }
    }

    const postToAdmin = (payload: Record<string, unknown>) => {
      const target = parentOriginRef.current || "*";
      window.parent.postMessage(payload, target);
    };

    const ensureStyleAndBadge = (enabled: boolean) => {
      let styleEl = document.getElementById(STYLE_ELEMENT_ID) as HTMLStyleElement | null;
      if (enabled) {
        if (!styleEl) {
          styleEl = document.createElement("style");
          styleEl.id = STYLE_ELEMENT_ID;
          styleEl.textContent = `
            [data-sb-path] {
              cursor: pointer !important;
              transition: outline-color 140ms ease, background-color 140ms ease;
              outline: 1px dashed rgba(54, 125, 235, 0.28);
              outline-offset: 2px;
              border-radius: 3px;
            }
            [data-sb-path]:hover {
              outline: 2px solid #FFCA20 !important;
              background-color: rgba(255, 202, 32, 0.12) !important;
            }
            [data-sb-selected="true"] {
              outline: 2.5px solid #367DEB !important;
              box-shadow: 0 0 0 4px rgba(54, 125, 235, 0.22) !important;
            }
            #${BADGE_ELEMENT_ID} {
              position: fixed;
              z-index: 999999;
              pointer-events: none;
              background: #101B33;
              color: #FFCA20;
              border: 1px solid rgba(255, 202, 32, 0.55);
              border-radius: 6px;
              padding: 3px 8px;
              font-size: 11px;
              font-weight: 600;
              font-family: ui-sans-serif, system-ui, sans-serif;
              box-shadow: 0 6px 18px rgba(16, 27, 51, 0.35);
              white-space: nowrap;
              display: none;
            }
          `;
          document.head.appendChild(styleEl);
        }
        if (!document.getElementById(BADGE_ELEMENT_ID)) {
          const badge = document.createElement("div");
          badge.id = BADGE_ELEMENT_ID;
          document.body.appendChild(badge);
        }
      } else {
        styleEl?.remove();
        const badge = document.getElementById(BADGE_ELEMENT_ID);
        if (badge) badge.style.display = "none";
      }
    };

    const paintRichText = (textNode: Text, value: string) => {
      const parent = textNode.parentElement;
      if (!parent) {
        textNode.nodeValue = value;
        return;
      }
      const existingHolder = richHolderRef.current.get(textNode);
      if (!hasColorTokens(value)) {
        if (existingHolder) {
          existingHolder.remove();
          richHolderSourcesRef.current.delete(existingHolder);
          richHolderRef.current.delete(textNode);
        }
        if (textNode.nodeValue !== value) textNode.nodeValue = value;
        return;
      }
      if (textNode.nodeValue !== "") textNode.nodeValue = "";
      let holder = existingHolder?.isConnected ? existingHolder : undefined;
      if (!holder) {
        holder = document.createElement("span");
        holder.dataset.sbRich = "1";
        parent.insertBefore(holder, textNode.nextSibling);
        richHolderRef.current.set(textNode, holder);
        richHolderSourcesRef.current.set(holder, textNode);
      }
      holder.textContent = "";
      for (const segment of parseColorTokens(value)) {
        if (segment.color) {
          const span = document.createElement("span");
          span.style.color = segment.color;
          span.textContent = segment.text;
          holder.appendChild(span);
        } else {
          holder.appendChild(document.createTextNode(segment.text));
        }
      }
    };

    const syncDomWithDraft = () => {
      const draft = draftRef.current;
      if (!draft) return;

      for (const [holder, source] of richHolderSourcesRef.current) {
        if (!holder.isConnected || !source.isConnected) {
          holder.remove();
          richHolderSourcesRef.current.delete(holder);
        }
      }

      const { byExactText, byPath } = indexDraftFields(
        draft,
        baselineRef.current,
        publishedBaselineRef.current
      );
      const originsByText = new Map<string, string>();
      for (const [originPath, originText] of Object.entries(textOriginsRef.current)) {
        const originNorm = normalizeText(originText);
        if (originNorm && !originsByText.has(originNorm)) originsByText.set(originNorm, originPath);
      }
      const lastEdit = lastEditRef.current;
      const lastEditPath = lastEdit?.path || "";
      const lastEditPrevNorm =
        typeof lastEdit?.previousValue === "string"
          ? normalizeText(lastEdit.previousValue)
          : "";

      // 1) Scan and tag unmatched DOM text nodes
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      let current = walker.nextNode();
      while (current) {
        textNodes.push(current as Text);
        current = walker.nextNode();
      }

      for (const textNode of textNodes) {
        const host = pickStampHost(textNode);
        if (!host) continue;

        if (!textOriginalRef.current.has(textNode)) {
          textOriginalRef.current.set(textNode, textNode.nodeValue || "");
        }
        const rawOriginal = textOriginalRef.current.get(textNode) || "";
        const norm = normalizeText(rawOriginal);
        if (norm.length < 2) continue;

        const existingPath = host.dataset.sbPath || "";
        let match = pickBestMatch(byExactText.get(norm), host);

        // Once a host is stamped, keep all of its text nodes bound to that exact
        // path — including React re-renders and edits made after a stale publish.
        if (existingPath && (!match || match.pathStr !== existingPath)) {
          match = {
            pathStr: existingPath,
            path: existingPath.split(".").map((p) => (/^\d+$/.test(p) ? Number(p) : p)),
            section: host.dataset.sbSection || existingPath.split(".")[0] || "",
            label: host.dataset.sbLabel || existingPath,
            value: rawOriginal,
            normalized: norm,
            kind: (host.dataset.sbKind as IndexedField["kind"]) || "text",
          };
        }

        // First edit of a field whose deployed text differs from every known
        // baseline: the admin sends the exact previous value of the edited field.
        if (!match && lastEditPath && lastEditPrevNorm && norm === lastEditPrevNorm) {
          match = {
            pathStr: lastEditPath,
            path: lastEditPath.split(".").map((p) => (/^\d+$/.test(p) ? Number(p) : p)),
            section: lastEditPath.split(".")[0] || "",
            label: lastEditPath,
            value: rawOriginal,
            normalized: norm,
            kind: "text",
          };
        }

        // Text that was bound to a path on an earlier pass (possibly in a host
        // that React has since replaced, or after a preview reload) keeps its binding.
        if (!match) {
          const remembered = pathByOriginalTextRef.current.get(norm) || originsByText.get(norm);
          if (remembered) {
            match = {
              pathStr: remembered,
              path: remembered.split(".").map((p) => (/^\d+$/.test(p) ? Number(p) : p)),
              section: remembered.split(".")[0] || "",
              label: remembered,
              value: rawOriginal,
              normalized: norm,
              kind: "text",
            };
          }
        }

        if (match) {
          const stampedPath = existingPath || match.pathStr;
          if (!existingPath) {
            host.dataset.sbPath = stampedPath;
            host.dataset.sbSection = match.section;
            host.dataset.sbLabel = match.label;
            host.dataset.sbKind = match.kind;
            if (match.contextPathStr) {
              host.dataset.sbContext = match.contextPathStr;
            }
            if (!hostElementDefaultsRef.current.has(host)) {
              hostElementDefaultsRef.current.set(host, host.style.display || "");
            }
          }
          if (!pathByOriginalTextRef.current.has(norm)) {
            pathByOriginalTextRef.current.set(norm, stampedPath);
          }
          let set = stampedTextsRef.current.get(stampedPath);
          if (!set) {
            set = new Set<Text>();
            stampedTextsRef.current.set(stampedPath, set);
          }
          set.add(textNode);
        }
      }

      // 2) Tag media elements (img & video) and patch them live.
      // Every image-like value in the config is indexed, so any section image
      // can be selected in the preview, not just the images slots.
      const normalizeSrc = (raw: string): string => {
        const value = String(raw || "").trim();
        if (!value) return "";
        try {
          return new URL(value, window.location.origin).pathname.replace(/\/+$/, "");
        } catch {
          return value.split("?")[0].replace(/\/+$/, "");
        }
      };

      const isMediaValue = (value: string): boolean =>
        /^(?:https?:)?\//.test(value) &&
        (/\.(png|jpe?g|webp|avif|gif|svg|mp4|webm|mov)(\?|$)/i.test(value) ||
          value.includes("/api/public/media/") ||
          value.includes("/images/"));

      type MediaMatch = { pathStr: string; section: string };
      const mediaIndex = new Map<string, MediaMatch>();

      const indexMedia = (
        node: JsonValue | undefined,
        path: Array<string | number>,
        section: string,
        out: Map<string, MediaMatch> = mediaIndex
      ) => {
        if (typeof node === "string") {
          if (!isMediaValue(node)) return;
          const key = normalizeSrc(node);
          if (key && !out.has(key)) {
            out.set(key, { pathStr: path.map(String).join("."), section });
          }
          return;
        }
        if (Array.isArray(node)) {
          node.forEach((child, idx) => indexMedia(child, [...path, idx], section, out));
          return;
        }
        if (node && typeof node === "object") {
          for (const [key, child] of Object.entries(node as Record<string, JsonValue>)) {
            indexMedia(child, [...path, key], section, out);
          }
        }
      };

      for (const [section, value] of Object.entries(draft)) {
        if (section === "rebuildWebhookUrl") continue;
        indexMedia(value, [section], section);
      }
      // Stale deploys may still show previously published media.
      for (const source of [publishedBaselineRef.current, baselineRef.current]) {
        if (!source) continue;
        for (const [section, value] of Object.entries(source)) {
          if (section === "rebuildWebhookUrl") continue;
          const scratch = new Map<string, MediaMatch>();
          indexMedia(value, [section], section, scratch);
          for (const [key, match] of scratch) {
            if (!mediaIndex.has(key)) mediaIndex.set(key, match);
          }
        }
      }

      const findMediaMatch = (rawSrc: string): MediaMatch | undefined => {
        const key = normalizeSrc(rawSrc);
        if (!key) return undefined;
        const direct = mediaIndex.get(key);
        if (direct) return direct;
        for (const [indexed, match] of mediaIndex) {
          if (key.endsWith(indexed) || indexed.endsWith(key)) return match;
        }
        for (const [slot, hints] of Object.entries(DEFAULT_MEDIA_HINTS)) {
          if (hints.some((hint) => rawSrc.includes(hint))) {
            return { pathStr: `images.${slot}`, section: "images" };
          }
        }
        return undefined;
      };

      document.querySelectorAll("img").forEach((img) => {
        if (!mediaOriginalSrcRef.current.has(img)) {
          mediaOriginalSrcRef.current.set(img, img.getAttribute("src") || "");
        }
        const slotAttr = img.closest<HTMLElement>("[data-sb-image-slot]")?.dataset.sbImageSlot;
        const origSrc = mediaOriginalSrcRef.current.get(img) || "";
        const match = slotAttr
          ? { pathStr: `images.${slotAttr}`, section: "images" }
          : findMediaMatch(origSrc);
        if (!match) return;
        if (!img.dataset.sbPath) {
          img.dataset.sbPath = match.pathStr;
          img.dataset.sbSection = match.section;
          const slotKey = match.pathStr.startsWith("images.") ? match.pathStr.slice(7) : "";
          img.dataset.sbLabel =
            (slotKey && IMAGE_SLOT_NAMES[slotKey]) ||
            formatFriendlyLabel(match.pathStr.split("."));
          img.dataset.sbKind = "image";
        }
        const nextVal = getValueAtPath(draft, img.dataset.sbPath || match.pathStr);
        if (!slotAttr && typeof nextVal === "string" && nextVal.trim() && !nextVal.startsWith("data:")) {
          const resolved = resolvePublicMediaUrl(nextVal.trim());
          if (img.getAttribute("src") !== resolved) {
            img.setAttribute("src", resolved);
            img.removeAttribute("srcset");
          }
        }
      });

      document.querySelectorAll("video").forEach((video) => {
        const source = video.querySelector("source");
        const initialSrc = video.getAttribute("src") || source?.getAttribute("src") || "";
        if (!mediaOriginalSrcRef.current.has(video)) {
          mediaOriginalSrcRef.current.set(video, initialSrc);
        }
        const origSrc = mediaOriginalSrcRef.current.get(video) || "";
        const match = findMediaMatch(origSrc);
        const posterMatch = findMediaMatch(video.getAttribute("poster") || "");
        const effective = match || posterMatch;
        if (!effective) return;
        if (!video.dataset.sbPath) {
          video.dataset.sbPath = effective.pathStr;
          video.dataset.sbSection = effective.section;
          const slotKey = effective.pathStr.startsWith("images.") ? effective.pathStr.slice(7) : "";
          video.dataset.sbLabel =
            (slotKey && IMAGE_SLOT_NAMES[slotKey]) ||
            formatFriendlyLabel(effective.pathStr.split("."));
          video.dataset.sbKind = "image";
        }
        const nextVal = getValueAtPath(draft, video.dataset.sbPath || effective.pathStr);
        if (typeof nextVal === "string" && nextVal.trim()) {
          const resolved = resolvePublicMediaUrl(nextVal.trim());
          if (source && source.getAttribute("src") !== resolved) {
            source.setAttribute("src", resolved);
            video.load();
          } else if (!source && video.getAttribute("src") !== resolved) {
            video.setAttribute("src", resolved);
            video.load();
          }
        }
        if (posterMatch) {
          const nextPoster = getValueAtPath(draft, posterMatch.pathStr);
          if (typeof nextPoster === "string" && nextPoster.trim()) {
            const resolvedPoster = resolvePublicMediaUrl(nextPoster.trim());
            if (video.getAttribute("poster") !== resolvedPoster) {
              video.setAttribute("poster", resolvedPoster);
            }
          }
        }
      });

      // 3) Patch stamped text nodes & hide deleted entries live
      for (const [pathStr, textSet] of stampedTextsRef.current.entries()) {
        const liveValue = getValueAtPath(draft, pathStr);
        const fallbackString = byPath.get(pathStr);
        const resolvedString =
          typeof liveValue === "string"
            ? liveValue
            : typeof fallbackString === "string"
              ? fallbackString
              : undefined;

        for (const textNode of textSet) {
          const host = textNode.parentElement;
          if (!host) continue;
          if (resolvedString === undefined) {
            host.style.display = "none";
          } else {
            const defaultDisp = hostElementDefaultsRef.current.get(host) ?? "";
            if (host.style.display === "none") {
              host.style.display = defaultDisp;
            }
            const nextText = resolvedString;
            if (nextText === "") {
              textNode.nodeValue = "";
              host.style.opacity = "0.25";
            } else {
              host.style.opacity = "";
              paintRichText(textNode, nextText);
            }
          }
        }
      }

      // 4) Highlight active selected path
      document.querySelectorAll<HTMLElement>("[data-sb-selected]").forEach((el) => {
        el.removeAttribute("data-sb-selected");
      });
      if (selectedPathRef.current && editModeRef.current) {
        document
          .querySelectorAll<HTMLElement>(`[data-sb-path="${CSS.escape(selectedPathRef.current)}"]`)
          .forEach((el) => {
            el.setAttribute("data-sb-selected", "true");
          });
      }
    };

    let rescanTimer = 0;
    const scheduleRescan = () => {
      window.clearTimeout(rescanTimer);
      rescanTimer = window.setTimeout(() => {
        syncDomWithDraft();
      }, 70);
    };

    const observer = new MutationObserver(() => {
      scheduleRescan();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    const onMessage = (event: MessageEvent) => {
      if (event.source !== window.parent) return;
      if (!isTrustedAdminOrigin(event.origin)) return;
      const data = event.data as SyncMessage | null;
      if (!data || data.type !== "EQ14_SB_SYNC") return;

      parentOriginRef.current = event.origin;
      if (data.draft) draftRef.current = data.draft;
      if (data.baselineDefaults) baselineRef.current = data.baselineDefaults;
      if (data.publishedBaseline) publishedBaselineRef.current = data.publishedBaseline;
      if (data.lastEdit !== undefined) lastEditRef.current = data.lastEdit;
      if (data.textOrigins && typeof data.textOrigins === "object") textOriginsRef.current = data.textOrigins;
      if (typeof data.editMode === "boolean") editModeRef.current = data.editMode;
      if (typeof data.selectedPath === "string") selectedPathRef.current = data.selectedPath;

      ensureStyleAndBadge(editModeRef.current);
      if (data.draft?.images && typeof data.draft.images === "object") {
        window.dispatchEvent(new CustomEvent("eq14:sb-images", { detail: data.draft.images }));
      }
      syncDomWithDraft();
    };

    const resolveEditableTarget = (raw: HTMLElement | null): HTMLElement | null => {
      if (!raw) return null;
      const direct = raw.closest<HTMLElement>("[data-sb-path]");
      if (direct) return direct;
      const slotHost = raw.closest<HTMLElement>("[data-sb-image-slot]");
      if (slotHost?.dataset.sbImageSlot) {
        const slot = slotHost.dataset.sbImageSlot;
        slotHost.dataset.sbPath = `images.${slot}`;
        slotHost.dataset.sbSection = "images";
        slotHost.dataset.sbLabel = IMAGE_SLOT_NAMES[slot] || `Media › ${slot}`;
        slotHost.dataset.sbKind = "image";
        return slotHost;
      }
      if (raw.matches("h1, h2, h3, h4")) {
        return raw.querySelector<HTMLElement>("[data-sb-path]");
      }
      // DOM may have re-rendered since the last sync: match the clicked text now.
      const draft = draftRef.current;
      if (!draft) return null;
      const text = normalizeText(raw.textContent || "");
      if (!text) return null;
      const { byExactText } = indexDraftFields(draft, baselineRef.current, publishedBaselineRef.current);
      const match = pickBestMatch(byExactText.get(text), raw);
      if (!match) return null;
      raw.dataset.sbPath = match.pathStr;
      raw.dataset.sbSection = match.section;
      raw.dataset.sbLabel = match.label;
      raw.dataset.sbKind = match.kind;
      if (match.contextPathStr) raw.dataset.sbContext = match.contextPathStr;
      return raw;
    };

    const onPointerMove = (event: MouseEvent) => {
      if (!editModeRef.current) return;
      const badge = document.getElementById(BADGE_ELEMENT_ID);
      if (!badge) return;
      const target = resolveEditableTarget(event.target as HTMLElement | null);
      if (!target) {
        badge.style.display = "none";
        return;
      }
      const label = target.dataset.sbLabel || target.dataset.sbPath || "Editable item";
      badge.textContent = `Edit · ${label}`;
      badge.style.display = "block";
      const rect = target.getBoundingClientRect();
      const top = Math.max(8, rect.top - 26);
      const badgeWidth = Math.min(340, Math.max(180, badge.offsetWidth || 220));
      const left = Math.min(window.innerWidth - badgeWidth - 12, Math.max(8, rect.left));
      badge.style.top = `${top}px`;
      badge.style.left = `${left}px`;
    };

    const onClickCapture = (event: MouseEvent) => {
      if (!editModeRef.current) return;
      const rawTarget = event.target as HTMLElement | null;
      if (!rawTarget) return;

      const editable = resolveEditableTarget(rawTarget);
      const linkEl = rawTarget.closest("a[href]");
      const formEl = rawTarget.closest("form");
      const interactiveTabOrSummary = rawTarget.closest('[role="tab"], summary');

      // Block external route navigation and form submits during Click-to-Edit mode,
      // while allowing tabs and FAQ summaries to still switch so their contents become editable.
      if (linkEl || formEl) {
        event.preventDefault();
      }
      if (editable && !interactiveTabOrSummary) {
        event.stopPropagation();
      }

      if (!editable) return;

      const pathStr = editable.dataset.sbPath || "";
      const section = editable.dataset.sbSection || "";
      const label = editable.dataset.sbLabel || pathStr;
      const kind = editable.dataset.sbKind || "text";
      const contextPath = editable.dataset.sbContext || "";

      selectedPathRef.current = pathStr;
      syncDomWithDraft();

      const hostTextWalker = document.createTreeWalker(editable, NodeFilter.SHOW_TEXT);
      let hostOriginalText = "";
      let hostTextNode = hostTextWalker.nextNode();
      while (hostTextNode) {
        const original = textOriginalRef.current.get(hostTextNode as Text);
        if (original) {
          hostOriginalText = original;
          break;
        }
        hostTextNode = hostTextWalker.nextNode();
      }

      postToAdmin({
        originalText: hostOriginalText,
        type: "EQ14_SB_SELECT",
        path: pathStr,
        section,
        label,
        kind,
        contextPath,
      });
    };

    ensureStyleAndBadge(editModeRef.current);
    window.addEventListener("message", onMessage);
    document.addEventListener("mousemove", onPointerMove, true);
    document.addEventListener("click", onClickCapture, true);

    postToAdmin({ type: "EQ14_SB_READY", pathname });

    return () => {
      window.clearTimeout(rescanTimer);
      observer.disconnect();
      window.removeEventListener("message", onMessage);
      document.removeEventListener("mousemove", onPointerMove, true);
      document.removeEventListener("click", onClickCapture, true);
      document.getElementById(STYLE_ELEMENT_ID)?.remove();
      document.getElementById(BADGE_ELEMENT_ID)?.remove();
    };
  }, [pathname]);

  return null;
}
