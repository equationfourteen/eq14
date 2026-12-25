"use client";

/**
 * Retained as a mount point in layout; live admin overrides are now applied
 * reactively through `PublicContentProvider` (`usePublicContent().live`) so
 * React re-renders, arrays, and `{c:#HEX}` color tokens stay in sync without
 * DOM text-node drift.
 */
export function LiveContentApplier() {
  return null;
}
