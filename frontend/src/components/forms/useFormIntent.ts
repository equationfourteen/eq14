"use client";

import { createContext, useContext } from "react";

export type FormIntent = "general" | "industry" | "event" | "resource";

export interface SearchParamsLike {
  get(name: string): string | null;
}

export function resolveIntentFromParams(searchParams: SearchParamsLike): FormIntent {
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

  const isIndustryTraining =
    intent === "industry" ||
    division === "training" ||
    division === "canvas" ||
    scope.length > 0;

  if (isIndustryTraining) return "industry";

  return "general";
}

export const FormIntentContext = createContext<FormIntent>("general");

export function useFormIntent(): FormIntent {
  return useContext(FormIntentContext);
}
