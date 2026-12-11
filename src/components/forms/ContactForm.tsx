"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { IndustryInquiryForm } from "./IndustryInquiryForm";
import { ResourcePersonForm } from "./ResourcePersonForm";

export function ContactForm() {
  const searchParams = useSearchParams();
  const intent = (searchParams.get("intent") ?? "").toLowerCase();
  const scope = (searchParams.get("scope") ?? "").toLowerCase();

  const isResourcePerson =
    intent === "resource" || scope.includes("resource");

  return isResourcePerson ? <ResourcePersonForm /> : <IndustryInquiryForm />;
}
