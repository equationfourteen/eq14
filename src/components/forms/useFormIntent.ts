"use client";

import { useSearchParams } from "next/navigation";

export type FormIntent = "industry" | "event" | "resource";

export function useFormIntent(): FormIntent {
  const searchParams = useSearchParams();
  const intent = (searchParams.get("intent") ?? "").toLowerCase();
  const scope = (searchParams.get("scope") ?? "").toLowerCase();
  const division = (searchParams.get("division") ?? "").toLowerCase();

  if (intent === "resource" || scope.includes("resource")) {
    return "resource";
  }

  const isEventPlanning =
    intent === "event" ||
    intent === "events" ||
    division === "events" ||
    division === "event" ||
    scope.includes("event");

  if (isEventPlanning) return "event";

  return "industry";
}
