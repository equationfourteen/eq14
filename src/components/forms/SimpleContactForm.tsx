"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { generalContactSchema, GeneralContactValues } from "@/lib/validations";
import { cn } from "@/lib/utils";
import { usePublicContent } from "../providers/PublicContentProvider";
import {
  buildMailtoBody,
  fieldClass,
  focusFirstFormError,
  formCardClass,
  primaryButtonClass,
  sendInquiry,
  warmUpInquiryBackend,
} from "./form-utils";
import {
  Field,
  FormFooter,
  FormHeader,
  FormHoneypot,
  FormSuccessCard,
} from "./FormPrimitives";

export function SimpleContactForm() {
  const { publicSettings, siteContent } = usePublicContent();
  const [submitted, setSubmitted] = useState<GeneralContactValues | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GeneralContactValues>({
    resolver: zodResolver(generalContactSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: GeneralContactValues) => {
    if (publicSettings.enableHoneypot && honeypot.trim()) return;
    setSubmitError("");
    try {
      await sendInquiry({ type: "general-contact", ...data });
      setSubmitted(data);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to send message. Please try again."
      );
    }
  };

  useEffect(() => {
    warmUpInquiryBackend();
  }, []);

  const onInvalid = (invalidErrors: Record<string, unknown>) => {
    setSubmitError(focusFirstFormError(invalidErrors));
  };

  if (submitted) {
    const mailtoSubject = encodeURIComponent(`[EQ14 Contact] ${submitted.fullName}`);
    const mailtoBody = encodeURIComponent(
      buildMailtoBody([
        ["Name", submitted.fullName],
        ["Phone Number", submitted.phone],
        ["Email", submitted.email],
        ["Message", submitted.message],
      ])
    );

    return (
      <FormSuccessCard
        title="Message submitted & queued!"
        mailtoHref={`mailto:${siteContent.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
        resetLabel="Send another message"
        onReset={() => {
          setSubmitted(null);
          reset();
        }}
      >
        Thank you, <strong className="font-semibold text-[#101B33]">{submitted.fullName}</strong>.
        Your message is submitted and queued for review. Our team will reach out shortly at{" "}
        <strong className="font-semibold text-[#101B33]">{submitted.email}</strong>.
      </FormSuccessCard>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit, onInvalid)} className={formCardClass}>
      <FormHeader
        eyebrow="Direct inquiry"
        title="Send us a message"
        description="Share your contact details and message below, and our team will reach out shortly."
      />

      <div className="flex-1 space-y-5 px-5 pt-2 pb-8 sm:px-9">
        {publicSettings.enableHoneypot && (
          <FormHoneypot id="general-company-website" value={honeypot} onChange={setHoneypot} />
        )}

        <Field id="general-name" label="Name" required error={errors.fullName?.message}>
          <input
            id="general-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register("fullName")}
            className={fieldClass(Boolean(errors.fullName))}
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <Field id="general-phone" label="Number" required error={errors.phone?.message}>
            <input
              id="general-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              {...register("phone")}
              className={fieldClass(Boolean(errors.phone))}
            />
          </Field>

          <Field id="general-email" label="Email" required error={errors.email?.message}>
            <input
              id="general-email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              {...register("email")}
              className={fieldClass(Boolean(errors.email))}
            />
          </Field>
        </div>

        <Field id="general-message" label="Message" required error={errors.message?.message}>
          <textarea
            id="general-message"
            rows={5}
            placeholder="How can we help you?"
            {...register("message")}
            className={cn(fieldClass(Boolean(errors.message)), "resize-y py-3")}
          />
        </Field>
      </div>

      <FormFooter
        note="We typically respond within one business day."
        error={submitError}
      >
        <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>
          <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
          <Send strokeWidth={1.6} className="h-4 w-4" aria-hidden="true" />
        </button>
      </FormFooter>
    </form>
  );
}
