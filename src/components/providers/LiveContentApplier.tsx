"use client";

import { useEffect, useRef } from "react";
import { usePublicContent } from "./PublicContentProvider";
import siteBuilderOverrides from "@/data/site-builder-overrides.json";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

const SKIP_KEY = /href|url|path|slug|id$|accent|status|image|video|poster|logo|icon|webhook/i;
const MIN_EXACT_LENGTH = 2;

function collectEdits(
  base: JsonValue | undefined,
  next: JsonValue | undefined,
  key: string,
  out: Array<[string, string]>
): Array<[string, string]> {
  if (typeof base === "string" && typeof next === "string") {
    if (SKIP_KEY.test(key)) return out;
    if (base === next || base.trim().length < MIN_EXACT_LENGTH) return out;
    if (/^(https?:)?\//.test(base) || /^(https?:)?\//.test(next)) return out;
    out.push([base, next]);
    return out;
  }
  if (Array.isArray(base) && Array.isArray(next)) {
    base.forEach((item, idx) => collectEdits(item, next[idx], key, out));
    return out;
  }
  if (base && next && typeof base === "object" && typeof next === "object" && !Array.isArray(base) && !Array.isArray(next)) {
    for (const [childKey, child] of Object.entries(next as Record<string, JsonValue>)) {
      collectEdits(
        (base as Record<string, JsonValue>)[childKey],
        child,
        childKey,
        out
      );
    }
  }
  return out;
}

function applyEdits(edits: Map<string, string>) {
  if (edits.size === 0) return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let current = walker.nextNode();
  while (current) {
    nodes.push(current as Text);
    current = walker.nextNode();
  }
  for (const node of nodes) {
    const value = node.nodeValue || "";
    if (!value.trim()) continue;
    const parent = node.parentElement;
    if (!parent) continue;
    if (/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|OPTION|TITLE)$/.test(parent.tagName)) continue;

    const trimmed = value.trim();
    const direct = edits.get(trimmed);
    if (direct !== undefined) {
      node.nodeValue = value.replace(trimmed, direct);
      continue;
    }
    // Long originals may be embedded in a longer text node.
    for (const [from, to] of edits) {
      if (from.length >= 12 && value.includes(from)) {
        node.nodeValue = value.split(from).join(to);
        break;
      }
    }
  }
}

/**
 * Applies content published from the admin to the already-rendered page,
 * diffing the build-time config against the runtime one so text changes go
 * live without a redeploy.
 */
export function LiveContentApplier() {
  const { siteBuilder } = usePublicContent();
  const appliedRef = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    if (!siteBuilder) return;
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("sbEdit") === "1"
    ) {
      return;
    }

    const edits = new Map<string, string>();
    for (const [section, value] of Object.entries(siteBuilder)) {
      if (section === "rebuildWebhookUrl") continue;
      const pairs: Array<[string, string]> = [];
      collectEdits(
        (siteBuilderOverrides as Record<string, JsonValue>)[section],
        value as JsonValue,
        section,
        pairs
      );
      for (const [from, to] of pairs) edits.set(from, to);
    }

    const previous = appliedRef.current;
    appliedRef.current = edits;

    const run = () => {
      // Restore values that were reverted since the last pass.
      const restore = new Map<string, string>();
      for (const [from, to] of previous) {
        if (!edits.has(from)) restore.set(to, from);
      }
      applyEdits(restore);
      applyEdits(edits);
    };

    run();
    let timer = 0;
    const observer = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(run, 120);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [siteBuilder]);

  return null;
}
