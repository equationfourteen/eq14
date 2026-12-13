"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, CheckCircle2, Mail, Send } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { eventPlanningSchema, EventPlanningValues } from "@/lib/validations";
import {
  buildMailtoBody,
  fieldClass,
  formCardClass,
  formErrorClass,
  formLabelClass,
  primaryButtonClass,
  secondaryButtonClass,
  sendInquiry,
} from "./form-utils";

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
  const [submitted, setSubmitted] = useState<EventPlanningValues | null>(null);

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
    await sendInquiry({ type: "event-planning", ...data });
    setSubmitted(data);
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
      <div className={formCardClass}>
        <div className="flex items-center gap-3 text-[#168A91]">
          <CheckCircle2 strokeWidth={1.5} className="h-6 w-6" />
          <h2 className="font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33]">
            Event inquiry received
          </h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#435066]">
          Thank you,{" "}
          <strong className="text-[#101B33]">{submitted.fullName}</strong>. Your
          event planning request for{" "}
          <strong className="text-[#101B33]">{submitted.company}</strong> has been
          captured. Send it to the EQ14 desk and our team will get back with a tailored plan.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${siteConfig.contact.emailPlaceholder}?subject=${mailtoSubject}&body=${mailtoBody}`}
            className="eq14-btn-hover inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-transparent bg-[#101B33] hover:border-[#FFCA20] px-4 text-sm font-medium text-white transition-colors hover:bg-[#243B60] sm:h-10"
          >
            <Mail strokeWidth={1.5} className="h-4 w-4" />
            <span>Open in Email Client</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              reset();
            }}
            className={secondaryButtonClass}
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={formCardClass}>
      <div className="mb-6 border-b border-[#101B33]/10 pb-5">
        <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#B08A4F] uppercase">
          <span
            aria-hidden="true"
            className="eq14-accent-mark"
          />
          <span>Corporate Canvas Events</span>
        </p>
        <h2 className="mt-1.5 font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33] sm:text-2xl">
          Plan Your Event
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#66748A] sm:text-sm">
          Share your event vision and our team will craft a tailored experience for your organization.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="event-fullName" className={formLabelClass}>
            Full Name <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="event-fullName"
            type="text"
            placeholder="Your full name"
            {...register("fullName")}
            className={fieldClass(Boolean(errors.fullName))}
          />
          {errors.fullName && <p className={formErrorClass}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="event-company" className={formLabelClass}>
            Company / Organization <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="event-company"
            type="text"
            placeholder="Organization name"
            {...register("company")}
            className={fieldClass(Boolean(errors.company))}
          />
          {errors.company && <p className={formErrorClass}>{errors.company.message}</p>}
        </div>

        <div>
          <label htmlFor="event-email" className={formLabelClass}>
            Official Email <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="event-email"
            type="email"
            placeholder="name@company.com"
            {...register("email")}
            className={fieldClass(Boolean(errors.email))}
          />
          {errors.email && <p className={formErrorClass}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="event-phone" className={formLabelClass}>
            Contact Number <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="event-phone"
            type="tel"
            placeholder="+91 ..."
            {...register("phone")}
            className={fieldClass(Boolean(errors.phone))}
          />
          {errors.phone && <p className={formErrorClass}>{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="event-designation" className={formLabelClass}>
            Designation
          </label>
          <input
            id="event-designation"
            type="text"
            placeholder="Your role"
            {...register("designation")}
            className={fieldClass(Boolean(errors.designation))}
          />
        </div>

        <div>
          <label htmlFor="event-type" className={formLabelClass}>
            Event Type <span className="text-[#B83A3A]">*</span>
          </label>
          <select
            id="event-type"
            {...register("eventType")}
            className={fieldClass(Boolean(errors.eventType))}
          >
            <option value="">Select event type</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.eventType && <p className={formErrorClass}>{errors.eventType.message}</p>}
        </div>

        <div>
          <label htmlFor="event-attendees" className={formLabelClass}>
            Expected Attendees <span className="text-[#B83A3A]">*</span>
          </label>
          <select
            id="event-attendees"
            {...register("attendees")}
            className={fieldClass(Boolean(errors.attendees))}
          >
            <option value="">Select range</option>
            {ATTENDEE_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.attendees && <p className={formErrorClass}>{errors.attendees.message}</p>}
        </div>

        <div>
          <label htmlFor="event-date" className={formLabelClass}>
            Preferred Event Date <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="event-date"
            type="date"
            {...register("preferredDate")}
            className={fieldClass(Boolean(errors.preferredDate))}
          />
          {errors.preferredDate && <p className={formErrorClass}>{errors.preferredDate.message}</p>}
        </div>

        <div>
          <label htmlFor="event-location" className={formLabelClass}>
            Preferred Location / City <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="event-location"
            type="text"
            placeholder="City or venue preference"
            {...register("location")}
            className={fieldClass(Boolean(errors.location))}
          />
          {errors.location && <p className={formErrorClass}>{errors.location.message}</p>}
        </div>

        <div>
          <label htmlFor="event-duration" className={formLabelClass}>
            Event Duration
          </label>
          <input
            id="event-duration"
            type="text"
            placeholder="e.g. Half day, 2 days"
            {...register("duration")}
            className={fieldClass(Boolean(errors.duration))}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="event-budget" className={formLabelClass}>
            Estimated Budget Range
          </label>
          <select
            id="event-budget"
            {...register("budgetRange")}
            className={fieldClass(Boolean(errors.budgetRange))}
          >
            <option value="">Select a range (optional)</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="event-message" className={formLabelClass}>
            Event Brief / Requirements <span className="text-[#B83A3A]">*</span>
          </label>
          <textarea
            id="event-message"
            rows={4}
            placeholder="Tell us about the event objective, audience, theme, and any specific requirements..."
            {...register("message")}
            className={fieldClass(Boolean(errors.message))}
          />
          {errors.message && <p className={formErrorClass}>{errors.message.message}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-[#101B33]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-[#66748A]">
          <CalendarDays strokeWidth={1.5} className="h-4 w-4 text-[#087F82]" />
          <span>Our events team will respond with a tailored plan.</span>
        </p>
        <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>
          <Send strokeWidth={1.5} className="h-4 w-4" />
          <span>{isSubmitting ? "Submitting..." : "Submit Event Inquiry"}</span>
        </button>
      </div>
    </form>
  );
}
