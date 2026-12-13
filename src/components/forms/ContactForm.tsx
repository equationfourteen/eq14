"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { IndustryInquiryForm } from "./IndustryInquiryForm";
import { ResourcePersonForm } from "./ResourcePersonForm";
import { EventPlanningForm } from "./EventPlanningForm";

export function ContactForm() {
  const searchParams = useSearchParams();
  const intent = (searchParams.get("intent") ?? "").toLowerCase();
  const scope = (searchParams.get("scope") ?? "").toLowerCase();
  const division = (searchParams.get("division") ?? "").toLowerCase();

  const isResourcePerson =
    intent === "resource" || scope.includes("resource");
  const isEventPlanning =
    intent === "event" ||
    intent === "events" ||
    division === "events" ||
    division === "event" ||
    scope.includes("event");

  if (isResourcePerson) return <ResourcePersonForm />;
  if (isEventPlanning) return <EventPlanningForm />;
  return <IndustryInquiryForm />;
}
