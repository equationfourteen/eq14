"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Send } from "lucide-react";
import { eventPlanningSchema, EventPlanningValues } from "@/lib/validations";
import { cn } from "@/lib/utils";
import { usePublicContent } from "../providers/PublicContentProvider";
import {
  buildMailtoBody,
  fieldClass,
  focusFirstFormError,
  formCardClass,
  primaryButtonClass,
  selectFieldClass,
  sendInquiry,
  warmUpInquiryBackend,
} from "./form-utils";
import {
  Field,
  FormFooter,
  FormHeader,
  FormHoneypot,
  FormSection,
  FormSuccessCard,
} from "./FormPrimitives";

const EVENT_TYPES = [
  "Leadership Offsite",
  "Conference / Summit",
  "Team Building Experience",
  "Strategy / Planning Workshop",
  "Annual Meet / Townhall",
  "Product Launch / Corporate Celebration",
  "Custom / Other",
];

const ATTENDEE_RANGES = [
  "Up to 25",
  "26 - 75",
  "76 - 150",
  "151 - 300",
  "300+",
];

const BUDGET_RANGES = [
  "Under INR 2L",
  "INR 2L - 5L",
  "INR 5L - 10L",
  "INR 10L - 25L",
  "INR 25L+",
  "To be discussed",
];

export function EventPlanningForm() {
  const { publicSettings } = usePublicContent();
  const [submitted, setSubmitted] = useState<EventPlanningValues | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EventPlanningValues>({
    resolver: zodResolver(eventPlanningSchema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      phone: "",
      designation: "",
      eventType: "",
      attendees: "",
      preferredDate: "",
      location: "",
      duration: "",
      budgetRange: "",
      message: "",
    },
  });

  const onSubmit = async (data: EventPlanningValues) => {
    if (publicSettings.enableHoneypot && honeypot.trim()) return;
    setSubmitError("");
    try {
      await sendInquiry({ type: "event-planning", ...data });
      setSubmitted(data);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to submit event inquiry. Please try again."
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
    const mailtoSubject = encodeURIComponent(
      `[EQ14 Event Planning] ${submitted.company} - ${submitted.eventType}`
    );
    const mailtoBody = encodeURIComponent(
      buildMailtoBody([
        ["Full name", submitted.fullName],
        ["Company / organization", submitted.company],
        ["Official email", submitted.email],
        ["Contact number", submitted.phone],
        ["Designation", submitted.designation],
        ["Event type", submitted.eventType],
        ["Expected attendees", submitted.attendees],
        ["Preferred date", submitted.preferredDate],
        ["Preferred location", submitted.location],
        ["Event duration", submitted.duration],
        ["Budget range", submitted.budgetRange],
        ["Event brief", submitted.message],
      ])
    );

    return (
      <FormSuccessCard
        title="Event inquiry submitted!"
        mailtoHref={`mailto:${publicSettings.contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
        resetLabel="Submit another inquiry"
        onReset={() => {
          setSubmitted(null);
          reset();
        }}
      >
        Thank you,{" "}
        <strong className="text-[#101B33]">{submitted.fullName}</strong>. Your
        event planning request for{" "}
        <strong className="text-[#101B33]">{submitted.company}</strong> has been
        submitted and queued for the EQ14 Corporate Canvas team.
      </FormSuccessCard>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      noValidate
      className={cn(formCardClass, "h-auto lg:h-full")}
    >
      <FormHoneypot
        id="event-company-website"
        value={honeypot}
        onChange={setHoneypot}
      />
      <FormHeader
        eyebrow="Corporate Canvas Events"
        title="Plan Your Event"
        description="Share your event vision and our team will craft a tailored experience for your organization."
      />

      <div className="px-5 pt-5 pb-4 sm:px-9 sm:pt-7 sm:pb-6 lg:flex-1">
        <div className="space-y-6 sm:space-y-7">
          <FormSection index="01" title="Your contact details" hint="Required">
            <Field
              id="event-fullName"
              label="Full Name"
              required
              error={errors.fullName?.message}
            >
              <input
                id="event-fullName"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                {...register("fullName")}
                className={fieldClass(Boolean(errors.fullName))}
              />
            </Field>

            <Field
              id="event-company"
              label="Company / Organization"
              required
              error={errors.company?.message}
            >
              <input
                id="event-company"
                type="text"
                autoComplete="organization"
                placeholder="Organization name"
                {...register("company")}
                className={fieldClass(Boolean(errors.company))}
              />
            </Field>

            <Field
              id="event-email"
              label="Official Email"
              required
              error={errors.email?.message}
            >
              <input
                id="event-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="name@company.com"
                {...register("email")}
                className={fieldClass(Boolean(errors.email))}
              />
            </Field>

            <Field
              id="event-phone"
              label="Contact Number"
              required
              error={errors.phone?.message}
            >
              <input
                id="event-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 ..."
                {...register("phone")}
                className={fieldClass(Boolean(errors.phone))}
              />
            </Field>

            <Field
              id="event-designation"
              label="Designation"
              className="sm:col-span-2"
              error={errors.designation?.message}
            >
              <input
                id="event-designation"
                type="text"
                autoComplete="organization-title"
                placeholder="Your role"
                {...register("designation")}
                className={fieldClass(Boolean(errors.designation))}
              />
            </Field>
          </FormSection>

          <FormSection index="02" title="Event blueprint">
            <Field
              id="event-type"
              label="Event Type"
              required
              error={errors.eventType?.message}
            >
              <select
                id="event-type"
                {...register("eventType")}
                className={selectFieldClass(Boolean(errors.eventType))}
              >
                <option value="">Select event type</option>
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              id="event-attendees"
              label="Expected Attendees"
              required
              error={errors.attendees?.message}
            >
              <select
                id="event-attendees"
                {...register("attendees")}
                className={selectFieldClass(Boolean(errors.attendees))}
              >
                <option value="">Select range</option>
                {ATTENDEE_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              id="event-date"
              label="Preferred Event Date"
              required
              error={errors.preferredDate?.message}
            >
              <input
                id="event-date"
                type="date"
                {...register("preferredDate")}
                className={`${fieldClass(Boolean(errors.preferredDate))} min-w-0 max-w-full appearance-none`}
              />
            </Field>

            <Field
              id="event-location"
              label="Preferred Location / City"
              required
              error={errors.location?.message}
            >
              <input
                id="event-location"
                type="text"
                placeholder="City or venue preference"
                {...register("location")}
                className={fieldClass(Boolean(errors.location))}
              />
            </Field>

            <Field
              id="event-duration"
              label="Event Duration"
              error={errors.duration?.message}
            >
              <input
                id="event-duration"
                type="text"
                placeholder="e.g. Half day, 2 days"
                {...register("duration")}
                className={fieldClass(Boolean(errors.duration))}
              />
            </Field>

            <Field
              id="event-budget"
              label="Estimated Budget Range"
              error={errors.budgetRange?.message}
            >
              <select
                id="event-budget"
                {...register("budgetRange")}
                className={selectFieldClass(Boolean(errors.budgetRange))}
              >
                <option value="">Select a range (optional)</option>
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </Field>
          </FormSection>

          <FormSection index="03" title="Event brief">
            <Field
              id="event-message"
              label="Event Brief / Requirements"
              required
              className="sm:col-span-2"
              error={errors.message?.message}
            >
              <textarea
                id="event-message"
                rows={3}
                placeholder="Tell us about the event objective, audience, theme, and any specific requirements..."
                {...register("message")}
                className={cn(fieldClass(Boolean(errors.message)), "sm:min-h-[104px]")}
              />
            </Field>
          </FormSection>
        </div>
      </div>

      <FormFooter
        note="Fields marked * are required."
        error={submitError}
        noteIcon={
          <CalendarDays strokeWidth={1.5} className="h-4 w-4 text-[#8A6D2F]" />
        }
      >
        <button
          type="submit"
          disabled={isSubmitting}
          className={primaryButtonClass}
        >
          <Send strokeWidth={1.5} className="h-4 w-4" />
          <span>{isSubmitting ? "Submitting..." : "Submit Event Inquiry"}</span>
        </button>
      </FormFooter>
    </form>
  );
}
