"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { uiContent } from "@/data/ui";
import { stripColorTokens } from "@/lib/richText";

const FIXED_LINE = stripColorTokens(uiContent.heroTypewriter.fixedLine);

const ROTATING_LINES = uiContent.heroTypewriter.rotatingLines.map(stripColorTokens);

const TYPE_MS = 55;
const DELETE_MS = 26;
const HOLD_MS = 1700;
const GAP_MS = 300;

interface TypewriterPhrasesProps {
  className?: string;
}

export function TypewriterPhrases({ className }: TypewriterPhrasesProps) {
  const reducedMotion = useReducedMotion();
  const [lineIndex, setLineIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const line = ROTATING_LINES[lineIndex];
    let timeout: number;

    if (!deleting && text === line) {
      timeout = window.setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (deleting && text === "") {
      timeout = window.setTimeout(() => {
        setDeleting(false);
        setLineIndex((prev) => (prev + 1) % ROTATING_LINES.length);
      }, GAP_MS);
    } else {
      const next = deleting
        ? line.slice(0, text.length - 1)
        : line.slice(0, text.length + 1);
      timeout = window.setTimeout(
        () => setText(next),
        deleting ? DELETE_MS : TYPE_MS
      );
    }

    return () => window.clearTimeout(timeout);
  }, [text, deleting, lineIndex, reducedMotion]);

  const visible = reducedMotion ? ROTATING_LINES[0] : text;

  return (
    <span className="flex min-w-0 flex-col">
      <span className="sr-only">
        EQ14 — {FIXED_LINE}. {ROTATING_LINES.join(", ")}.
      </span>
      <span
        aria-hidden="true"
        className="eq14-gradient-text block text-sm font-semibold leading-tight tracking-[0.01em] sm:text-xl"
      >
        {FIXED_LINE}
      </span>
      <span
        aria-hidden="true"
        className="mt-1 block min-w-0 truncate sm:mt-1.5"
        style={{ minHeight: "1.4em" }}
      >
        <span className="mr-1.5 font-semibold leading-none text-[#FFCA20]">
          #
        </span>
        <span className={className}>
          {visible}
          {!reducedMotion && (
            <span className="eq14-type-caret" aria-hidden="true" />
          )}
        </span>
      </span>
    </span>
  );
}
