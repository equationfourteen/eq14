"use client";

import React from "react";
import { IndustryInquiryForm } from "./IndustryInquiryForm";
import { ResourcePersonForm } from "./ResourcePersonForm";
import { EventPlanningForm } from "./EventPlanningForm";
import { SimpleContactForm } from "./SimpleContactForm";
import { useFormIntent } from "./useFormIntent";

export function ContactForm() {
  const intent = useFormIntent();

  if (intent === "resource") return <ResourcePersonForm />;
  if (intent === "event") return <EventPlanningForm />;
  if (intent === "industry") return <IndustryInquiryForm />;
  return <SimpleContactForm />;
}
