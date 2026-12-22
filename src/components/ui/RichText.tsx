import React, { Fragment } from "react";
import { parseColorTokens } from "@/lib/richText";

/**
 * Renders a string that may contain inline color tokens
 * (`{c:#RRGGBB}text{/c}`) as regular text with colored spans.
 */
export function RichText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const segments = parseColorTokens(text);
  if (segments.every((segment) => !segment.color)) {
    return <>{segments.map((segment) => segment.text).join("")}</>;
  }
  return (
    <span className={className}>
      {segments.map((segment, index) =>
        segment.color ? (
          <span key={index} style={{ color: segment.color }}>
            {segment.text}
          </span>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        )
      )}
    </span>
  );
}
