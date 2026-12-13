"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PHRASES = [
  "LEARNING THAT BUILDS LEADERS",
  "Corporate Training",
  "Corporate Canvas",
  "CXOs ETHOS",
  "Corporate & Workforce Development",
  "Concept to Completion",
];

const TYPE_MS = 55;
const DELETE_MS = 26;
const HOLD_MS = 1700;
const GAP_MS = 300;

interface TypewriterPhrasesProps {
  className?: string;
}

export function TypewriterPhrases({ className }: TypewriterPhrasesProps) {
  const reducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const phrase = PHRASES[phraseIndex];
    let timeout: number;

    if (!deleting && text === phrase) {
      timeout = window.setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (deleting && text === "") {
      timeout = window.setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
      }, GAP_MS);
    } else {
      const next = deleting
        ? phrase.slice(0, text.length - 1)
        : phrase.slice(0, text.length + 1);
      timeout = window.setTimeout(
        () => setText(next),
        deleting ? DELETE_MS : TYPE_MS
      );
    }

    return () => window.clearTimeout(timeout);
  }, [text, deleting, phraseIndex, reducedMotion]);

  const visible = reducedMotion ? PHRASES[0] : text;

  return (
    <>
      <span className="sr-only">
        EQ14 — {PHRASES.slice(0, 1).join("")}.{" "}
        {PHRASES.slice(1).join(", ")}.
      </span>
      <span
        aria-hidden="true"
        className={className}
        style={{ minHeight: "1.5em" }}
      >
        {visible}
        {!reducedMotion && (
          <span className="eq14-type-caret" aria-hidden="true" />
        )}
      </span>
    </>
  );
}
