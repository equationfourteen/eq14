"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { industryInquirySchema, IndustryInquiryValues } from "@/lib/validations";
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

const EMPLOYEE_RANGES = [
  "1 – 50",
  "51 – 200",
  "201 – 500",
  "501 – 1000",
  "1000+",
];

const TRAINING_MODES = ["Online", "Offline", "Hybrid"];

export function IndustryInquiryForm() {
  const { publicSettings } = usePublicContent();
  const [submitted, setSubmitted] = useState<IndustryInquiryValues | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IndustryInquiryValues>({
    resolver: zodResolver(industryInquirySchema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      phone: "",
      designation: "",
      industry: "",
      employees: "",
      trainingRequired: "",
      topics: "",
      trainingMode: "",
      location: "",
      expectedDate: "",
      duration: "",
      message: "",
    },
  });

  const onSubmit = async (data: IndustryInquiryValues) => {
    if (publicSettings.enableHoneypot && honeypot.trim()) return;
    setSubmitError("");
    try {
      await sendInquiry({ type: "industry-inquiry", ...data });
      setSubmitted(data);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to submit inquiry. Please try again."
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
      `[EQ14 Industry Inquiry] ${submitted.company}`
    );
    const mailtoBody = encodeURIComponent(
      buildMailtoBody([
        ["Full name", submitted.fullName],
        ["Company", submitted.company],
        ["Official email", submitted.email],
        ["Contact number", submitted.phone],
        ["Designation", submitted.designation],
        ["Industry / sector", submitted.industry],
        ["Employees", submitted.employees],
        ["Training required", submitted.trainingRequired],
        ["Topics / skills", submitted.topics],
        ["Training mode", submitted.trainingMode],
        ["Preferred location", submitted.location],
        ["Expected date", submitted.expectedDate],
        ["Duration", submitted.duration],
        ["Additional requirements", submitted.message],
      ])
    );

    return (
      <FormSuccessCard
        title="Inquiry submitted!"
        mailtoHref={`mailto:${publicSettings.contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
        resetLabel="Submit another inquiry"
        onReset={() => {
          setSubmitted(null);
          reset();
        }}
      >
        Thank you,{" "}
        <strong className="text-[#101B33]">{submitted.fullName}</strong>. Your
        training requirement for{" "}
        <strong className="text-[#101B33]">{submitted.company}</strong> has been
        submitted and queued for our training desk.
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
        id="industry-company-website"
        value={honeypot}
        onChange={setHoneypot}
      />
      <FormHeader
        eyebrow="Corporate Training"
        title="Share your Training requirements"
        description="Share your training requirements and our team will design a program around your goals."
      />

      <div className="px-5 pt-5 pb-4 sm:px-9 sm:pt-7 sm:pb-6 lg:flex-1">
        <div className="space-y-6 sm:space-y-7">
          <FormSection index="01" title="Your contact details" hint="Required">
            <Field
              id="industry-fullName"
              label="Full Name"
              required
              error={errors.fullName?.message}
            >
              <input
                id="industry-fullName"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                {...register("fullName")}
                className={fieldClass(Boolean(errors.fullName))}
              />
            </Field>

            <Field
              id="industry-company"
              label="Company Name"
              required
              error={errors.company?.message}
            >
              <input
                id="industry-company"
                type="text"
                autoComplete="organization"
                placeholder="Organization name"
                {...register("company")}
                className={fieldClass(Boolean(errors.company))}
              />
            </Field>

            <Field
              id="industry-email"
              label="Official Email"
              required
              error={errors.email?.message}
            >
              <input
                id="industry-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="name@company.com"
                {...register("email")}
                className={fieldClass(Boolean(errors.email))}
              />
            </Field>

            <Field
              id="industry-phone"
              label="Contact Number"
              required
              error={errors.phone?.message}
            >
              <input
                id="industry-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                {...register("phone")}
                className={fieldClass(Boolean(errors.phone))}
              />
            </Field>

            <Field
              id="industry-designation"
              label="Designation"
              required
              error={errors.designation?.message}
            >
              <input
                id="industry-designation"
                type="text"
                autoComplete="organization-title"
                placeholder="e.g., HR Director, L&D Head"
                {...register("designation")}
                className={fieldClass(Boolean(errors.designation))}
              />
            </Field>

            <Field
              id="industry-industry"
              label="Industry / Business Sector"
              required
              error={errors.industry?.message}
            >
              <input
                id="industry-industry"
                type="text"
                placeholder="e.g., Manufacturing, IT services"
                {...register("industry")}
                className={fieldClass(Boolean(errors.industry))}
              />
            </Field>
          </FormSection>

          <FormSection index="02" title="Workforce & training needs">
            <Field
              id="industry-employees"
              label="Number of Employees"
              required
              error={errors.employees?.message}
            >
              <select
                id="industry-employees"
                {...register("employees")}
                className={selectFieldClass(Boolean(errors.employees))}
              >
                <option value="">Select employee count</option>
                {EMPLOYEE_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              id="industry-trainingRequired"
              label="Training Required"
              required
              error={errors.trainingRequired?.message}
            >
              <input
                id="industry-trainingRequired"
                type="text"
                placeholder="e.g., Leadership development"
                {...register("trainingRequired")}
                className={fieldClass(Boolean(errors.trainingRequired))}
              />
            </Field>

            <Field
              id="industry-topics"
              label="Topics / Skills Required"
              required
              className="sm:col-span-2"
              error={errors.topics?.message}
            >
              <textarea
                id="industry-topics"
                rows={3}
                placeholder="List the topics or skills you want covered"
                {...register("topics")}
                className={fieldClass(Boolean(errors.topics))}
              />
            </Field>

            <Field
              id="industry-trainingMode"
              label="Training Mode"
              required
              error={errors.trainingMode?.message}
            >
              <select
                id="industry-trainingMode"
                {...register("trainingMode")}
                className={selectFieldClass(Boolean(errors.trainingMode))}
              >
                <option value="">Select training mode</option>
                {TRAINING_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              id="industry-location"
              label="Preferred Location"
              error={errors.location?.message}
            >
              <input
                id="industry-location"
                type="text"
                placeholder="City or venue preference"
                {...register("location")}
                className={fieldClass(Boolean(errors.location))}
              />
            </Field>
          </FormSection>

          <FormSection index="03" title="Timeline & brief">
            <Field
              id="industry-expectedDate"
              label="Expected Training Date"
              required
              error={errors.expectedDate?.message}
            >
              <input
                id="industry-expectedDate"
                type="date"
                {...register("expectedDate")}
                className={`${fieldClass(Boolean(errors.expectedDate))} min-w-0 max-w-full appearance-none`}
              />
            </Field>

            <Field
              id="industry-duration"
              label="Training Duration"
              required
              error={errors.duration?.message}
            >
              <input
                id="industry-duration"
                type="text"
                placeholder="e.g., 2 days, 6 sessions"
                {...register("duration")}
                className={fieldClass(Boolean(errors.duration))}
              />
            </Field>

            <Field
              id="industry-message"
              label="Additional Requirements / Message"
              className="sm:col-span-2"
              error={errors.message?.message}
            >
              <textarea
                id="industry-message"
                rows={3}
                placeholder="Share any additional context, audience details, or goals"
                {...register("message")}
                className={cn(fieldClass(Boolean(errors.message)), "sm:min-h-[104px]")}
              />
            </Field>
          </FormSection>
        </div>
      </div>

      <FormFooter note="Fields marked * are required." error={submitError}>
        <button
          type="submit"
          disabled={isSubmitting}
          className={primaryButtonClass}
        >
          <Send strokeWidth={1.5} className="h-4 w-4" />
          <span>{isSubmitting ? "Submitting..." : "Submit Inquiry"}</span>
        </button>
      </FormFooter>
    </form>
  );
}
