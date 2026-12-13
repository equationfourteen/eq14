"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { industryInquirySchema, IndustryInquiryValues } from "@/lib/validations";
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

const EMPLOYEE_RANGES = [
  "1 – 50",
  "51 – 200",
  "201 – 500",
  "501 – 1000",
  "1000+",
];

const TRAINING_MODES = ["Online", "Offline", "Hybrid"];

export function IndustryInquiryForm() {
  const [submitted, setSubmitted] = useState<IndustryInquiryValues | null>(null);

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
    await sendInquiry({ type: "industry-inquiry", ...data });
    setSubmitted(data);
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
      <div className={formCardClass}>
        <div className="flex items-center gap-3 text-[#168A91]">
          <CheckCircle2 strokeWidth={1.5} className="h-6 w-6" />
          <h2 className="font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33]">
            Industry inquiry prepared
          </h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#435066]">
          Thank you,{" "}
          <strong className="text-[#101B33]">{submitted.fullName}</strong>. Your
          training requirement for{" "}
          <strong className="text-[#101B33]">{submitted.company}</strong> has been
          captured. Send it to the EQ14 desk to start the conversation.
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
          <span>Corporate Training</span>
        </p>
        <h2 className="mt-1.5 font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33] sm:text-2xl">
          Share your Training requirements
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#66748A] sm:text-sm">
          Share your training requirements and our team will design a program
          around your goals.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="industry-fullName" className={formLabelClass}>
            Full Name <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="industry-fullName"
            type="text"
            placeholder="Your full name"
            {...register("fullName")}
            className={fieldClass(Boolean(errors.fullName))}
          />
          {errors.fullName && <p className={formErrorClass}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="industry-company" className={formLabelClass}>
            Company Name <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="industry-company"
            type="text"
            placeholder="Organization name"
            {...register("company")}
            className={fieldClass(Boolean(errors.company))}
          />
          {errors.company && <p className={formErrorClass}>{errors.company.message}</p>}
        </div>

        <div>
          <label htmlFor="industry-email" className={formLabelClass}>
            Official Email <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="industry-email"
            type="email"
            placeholder="name@company.com"
            {...register("email")}
            className={fieldClass(Boolean(errors.email))}
          />
          {errors.email && <p className={formErrorClass}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="industry-phone" className={formLabelClass}>
            Contact Number <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="industry-phone"
            type="tel"
            placeholder="+91 98765 43210"
            {...register("phone")}
            className={fieldClass(Boolean(errors.phone))}
          />
          {errors.phone && <p className={formErrorClass}>{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="industry-designation" className={formLabelClass}>
            Designation <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="industry-designation"
            type="text"
            placeholder="e.g., HR Director, L&D Head"
            {...register("designation")}
            className={fieldClass(Boolean(errors.designation))}
          />
          {errors.designation && (
            <p className={formErrorClass}>{errors.designation.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="industry-industry" className={formLabelClass}>
            Industry / Business Sector <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="industry-industry"
            type="text"
            placeholder="e.g., Manufacturing, IT services"
            {...register("industry")}
            className={fieldClass(Boolean(errors.industry))}
          />
          {errors.industry && <p className={formErrorClass}>{errors.industry.message}</p>}
        </div>

        <div>
          <label htmlFor="industry-employees" className={formLabelClass}>
            Number of Employees <span className="text-[#B83A3A]">*</span>
          </label>
          <select
            id="industry-employees"
            {...register("employees")}
            className={fieldClass(Boolean(errors.employees))}
          >
            <option value="">Select employee count</option>
            {EMPLOYEE_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.employees && <p className={formErrorClass}>{errors.employees.message}</p>}
        </div>

        <div>
          <label htmlFor="industry-trainingRequired" className={formLabelClass}>
            Training Required <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="industry-trainingRequired"
            type="text"
            placeholder="e.g., Leadership development"
            {...register("trainingRequired")}
            className={fieldClass(Boolean(errors.trainingRequired))}
          />
          {errors.trainingRequired && (
            <p className={formErrorClass}>{errors.trainingRequired.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="industry-topics" className={formLabelClass}>
            Topics / Skills Required <span className="text-[#B83A3A]">*</span>
          </label>
          <textarea
            id="industry-topics"
            rows={3}
            placeholder="List the topics or skills you want covered"
            {...register("topics")}
            className={fieldClass(Boolean(errors.topics))}
          />
          {errors.topics && <p className={formErrorClass}>{errors.topics.message}</p>}
        </div>

        <div>
          <label htmlFor="industry-trainingMode" className={formLabelClass}>
            Training Mode <span className="text-[#B83A3A]">*</span>
          </label>
          <select
            id="industry-trainingMode"
            {...register("trainingMode")}
            className={fieldClass(Boolean(errors.trainingMode))}
          >
            <option value="">Select training mode</option>
            {TRAINING_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
          {errors.trainingMode && (
            <p className={formErrorClass}>{errors.trainingMode.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="industry-location" className={formLabelClass}>
            Preferred Location
          </label>
          <input
            id="industry-location"
            type="text"
            placeholder="City or venue preference"
            {...register("location")}
            className={fieldClass(Boolean(errors.location))}
          />
        </div>

        <div>
          <label htmlFor="industry-expectedDate" className={formLabelClass}>
            Expected Training Date <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="industry-expectedDate"
            type="date"
            {...register("expectedDate")}
            className={fieldClass(Boolean(errors.expectedDate))}
          />
          {errors.expectedDate && (
            <p className={formErrorClass}>{errors.expectedDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="industry-duration" className={formLabelClass}>
            Training Duration <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="industry-duration"
            type="text"
            placeholder="e.g., 2 days, 6 sessions"
            {...register("duration")}
            className={fieldClass(Boolean(errors.duration))}
          />
          {errors.duration && <p className={formErrorClass}>{errors.duration.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="industry-message" className={formLabelClass}>
            Additional Requirements / Message
          </label>
          <textarea
            id="industry-message"
            rows={4}
            placeholder="Share any additional context, audience details, or goals"
            {...register("message")}
            className={fieldClass(Boolean(errors.message))}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col items-stretch justify-between gap-4 border-t border-[#101B33]/10 pt-5 sm:flex-row sm:items-center">
        <p className="text-xs text-[#66748A]">
          Fields marked <span className="text-[#B83A3A]">*</span> are required.
        </p>
        <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>
          <Send strokeWidth={1.5} className="h-4 w-4" />
          <span>{isSubmitting ? "Submitting..." : "Submit Inquiry"}</span>
        </button>
      </div>
    </form>
  );
}
