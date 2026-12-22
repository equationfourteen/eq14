"use client";

import { useEffect } from "react";
import { hasColorTokens, parseColorTokens } from "@/lib/richText";

const HOLDER_ATTR = "data-eq14-color";
const SKIP_TAGS = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|OPTION|TITLE)$/;

function applyColorTokens(root: ParentNode) {
  if (!root) return;
  const body = root as Node;
  const textContent =
    body.nodeType === Node.DOCUMENT_NODE
      ? (body as Document).body?.textContent
      : body.textContent;
  if (!textContent || !hasColorTokens(textContent)) return;

  const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let current = walker.nextNode();
  while (current) {
    const text = current as Text;
    if (hasColorTokens(text.nodeValue || "")) nodes.push(text);
    current = walker.nextNode();
  }

  for (const node of nodes) {
    const parent = node.parentElement;
    if (!parent) continue;
    if (parent.closest(`[${HOLDER_ATTR}]`)) continue;
    if (SKIP_TAGS.test(parent.tagName)) continue;
    if (parent.closest('[data-sb-rich="1"]')) continue;

    const holder = document.createElement("span");
    holder.setAttribute(HOLDER_ATTR, "1");
    for (const segment of parseColorTokens(node.nodeValue || "")) {
      if (segment.color) {
        const span = document.createElement("span");
        span.style.color = segment.color;
        span.textContent = segment.text;
        holder.appendChild(span);
      } else {
        holder.appendChild(document.createTextNode(segment.text));
      }
    }
    node.replaceWith(holder);
  }
}

/**
 * Renders inline color tokens in any content that is not already handled by
 * `<RichText />`. Runs after hydration and re-applies on DOM updates.
 * Disabled inside the admin live preview, where the preview bridge owns the DOM.
 */
export function TextColorApplier() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (new URLSearchParams(window.location.search).get("sbEdit") === "1") return;

    let timer = 0;
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => applyColorTokens(document.body), 120);
    };
    applyColorTokens(document.body);
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return null;
}
