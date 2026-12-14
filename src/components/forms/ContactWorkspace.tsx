"use client";

import React from "react";
import { ContactForm } from "./ContactForm";
import { FormAsideMedia } from "./FormAsideMedia";
import { useFormIntent } from "./useFormIntent";

interface ContactWorkspaceProps {
  intro: React.ReactNode;
  details: React.ReactNode;
}

/** Coordinates the contact page grid so the inquiry desk aside hides for resource applications. */
export function ContactWorkspace({ intro, details }: ContactWorkspaceProps) {
  const intent = useFormIntent();

  if (intent === "resource") {
    return (
      <div className="mx-auto max-w-4xl">
        <ContactForm />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
      <div className="lg:hidden">{intro}</div>

      <div className="order-3 lg:order-1 lg:col-span-4 lg:flex lg:flex-col lg:pt-8">
        <div className="hidden lg:block">{intro}</div>
        {details}
      </div>

      <div className="lg:order-2 lg:col-span-8">
        <ContactForm />
      </div>

      <div className="order-2 lg:hidden">
        <FormAsideMedia className="mx-auto w-full max-w-sm" />
      </div>
    </div>
  );
}
