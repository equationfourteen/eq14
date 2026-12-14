"use client";

import React from "react";
import { IndustryInquiryForm } from "./IndustryInquiryForm";
import { ResourcePersonForm } from "./ResourcePersonForm";
import { EventPlanningForm } from "./EventPlanningForm";
import { useFormIntent } from "./useFormIntent";

export function ContactForm() {
  const intent = useFormIntent();

  if (intent === "resource") return <ResourcePersonForm />;
  if (intent === "event") return <EventPlanningForm />;
  return <IndustryInquiryForm />;
}
