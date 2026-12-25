"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ContactForm } from "./ContactForm";
import { ContactDetailsCards } from "./ContactDetailsCards";
import { FormAsideMedia } from "./FormAsideMedia";
import {
  FormIntent,
  FormIntentContext,
  resolveIntentFromParams,
} from "./useFormIntent";
import { ParallaxLayer } from "@/components/animations/ParallaxLayer";
import { useLiveSiteData } from "@/components/providers/PublicContentProvider";
import { RichText } from "@/components/ui/RichText";

export function ContactLiveIntro() {
  const { ui } = useLiveSiteData();
  return (
    <>
      <p className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-[#8A6D2F] uppercase sm:text-[11px]">
        <span aria-hidden="true" className="eq14-accent-mark" />
        <span>Executive inquiry desk</span>
      </p>
      <h1 className="eq14-section-title mt-2 text-[#101B33]">
        <RichText text={ui.contactPage.heading} />
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#435066] lg:mt-4">
        <RichText text={ui.contactPage.intro} />
      </p>
    </>
  );
}

interface ContactWorkspaceProps {
  intro: React.ReactNode;
  details: React.ReactNode;
}

function SearchParamsIntentSync({
  onChange,
}: {
  onChange: (intent: FormIntent) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    onChange(resolveIntentFromParams(searchParams));
  }, [searchParams, onChange]);

  return null;
}

/** Coordinates the contact page grid across general contact, training/event briefs, and resource applications. */
export function ContactWorkspace({ intro, details }: ContactWorkspaceProps) {
  const [intent, setIntent] = useState<FormIntent>("general");

  let content: React.ReactNode;

  if (intent === "resource") {
    content = (
      <div className="mx-auto max-w-4xl">
        <h1 className="sr-only">Apply as EQ14 Resource Person</h1>
        <ContactForm />
      </div>
    );
  } else if (intent === "general") {
    content = (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-0">
        <div className="order-1 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1">
          <ParallaxLayer speed={-14}>{intro}</ParallaxLayer>
        </div>

        <div className="order-2 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:h-full">
          <ParallaxLayer speed={14} className="lg:h-full">
            <ContactForm />
          </ParallaxLayer>
        </div>

        <div className="order-3 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
          <ParallaxLayer speed={-8}>
            <ContactDetailsCards className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:mt-5 lg:grid-cols-1" />
          </ParallaxLayer>
        </div>
      </div>
    );
  } else {
    content = (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-0">
        <div className="order-1 lg:order-none lg:col-span-4 lg:col-start-1 lg:row-start-1">
          <ParallaxLayer speed={-14}>{intro}</ParallaxLayer>
        </div>

        <div className="order-2 lg:order-none lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:h-full">
          <ParallaxLayer speed={14} className="lg:h-full">
            <ContactForm />
          </ParallaxLayer>
        </div>

        <div className="order-3 lg:hidden">
          <FormAsideMedia className="mx-auto w-full max-w-sm" />
        </div>

        <div className="order-4 lg:order-none lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:flex lg:h-full lg:flex-col lg:justify-between">
          {details}
        </div>
      </div>
    );
  }

  return (
    <FormIntentContext.Provider value={intent}>
      <Suspense fallback={null}>
        <SearchParamsIntentSync onChange={setIntent} />
      </Suspense>
      {content}
    </FormIntentContext.Provider>
  );
}
