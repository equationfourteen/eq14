"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { contactInquirySchema, ContactInquiryValues } from "@/lib/validations";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const searchParams = useSearchParams();
  const division = searchParams.get("division");
  const scope = searchParams.get("scope") ?? "";
  const defaultCategory =
    division === "training"
      ? "Corporate Training"
      : division === "canvas"
        ? "Corporate Canvas"
        : division === "events"
          ? "Events and Partnerships"
          : "General Inquiry";

  const [submittedData, setSubmittedData] = useState<ContactInquiryValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInquiryValues>({
    resolver: zodResolver(contactInquirySchema),
    defaultValues: {
      category: defaultCategory,
      requirements: scope,
    },
  });

  const onSubmit = async (data: ContactInquiryValues) => {
    const webhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } else {
      await new Promise((resolve) => setTimeout(resolve, 350));
    }
    setSubmittedData(data);
  };

  if (submittedData) {
    const mailtoSubject = encodeURIComponent(
      `[EQ14 Inquiry] ${submittedData.category} — ${submittedData.company}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${submittedData.name}\nCompany: ${submittedData.company}\nDesignation: ${submittedData.designation}\nEmail: ${submittedData.email}\nPhone: ${submittedData.phone}\nCategory: ${submittedData.category}\nRequirements: ${submittedData.requirements}\n\nMessage:\n${submittedData.message}`
    );

    return (
      <div className="rounded-2xl border border-[#168A91]/25 bg-white p-8">
        <div className="flex items-center gap-3 text-[#168A91]">
          <CheckCircle2 strokeWidth={1.5} className="h-6 w-6" />
          <h2 className="font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33]">
            Inquiry prepared for EQ14
          </h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#435066]">
          Thank you, <strong className="text-[#101B33]">{submittedData.name}</strong>. Your{" "}
          <strong className="text-[#101B33]">{submittedData.category}</strong> inquiry for{" "}
          <strong className="text-[#101B33]">{submittedData.company}</strong> has been validated and structured.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${siteConfig.contact.emailPlaceholder}?subject=${mailtoSubject}&body=${mailtoBody}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#101B33] px-4 text-sm font-medium text-white transition-colors hover:bg-[#243B60] sm:h-10"
          >
            <Mail strokeWidth={1.5} className="h-4 w-4" />
            <span>Open in Email Client</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              reset({ category: defaultCategory });
            }}
            className="inline-flex h-12 items-center justify-center rounded-lg border border-[#101B33]/15 px-4 text-sm font-medium text-[#101B33] hover:bg-[#F4F6F9] sm:h-10"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass = (hasError: boolean) =>
    cn(
      "mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#202A39] transition-colors placeholder:text-[#7F8FA8] focus:border-[#38BBD0] focus:outline-none sm:min-h-0",
      hasError ? "border-[#B83A3A]" : "border-[#D7DEE8]"
    );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-[#101B33]/10 bg-white p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-[#101B33]">
            Full name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            {...register("name")}
            className={inputClass(Boolean(errors.name))}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[#B83A3A]">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block text-xs font-medium text-[#101B33]">
            Company / Organization
          </label>
          <input
            id="company"
            type="text"
            placeholder="Organization name"
            {...register("company")}
            className={inputClass(Boolean(errors.company))}
          />
          {errors.company && (
            <p className="mt-1 text-xs text-[#B83A3A]">{errors.company.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="designation" className="block text-xs font-medium text-[#101B33]">
            Designation
          </label>
          <input
            id="designation"
            type="text"
            placeholder="e.g., HR Director, CEO, Founder"
            {...register("designation")}
            className={inputClass(Boolean(errors.designation))}
          />
          {errors.designation && (
            <p className="mt-1 text-xs text-[#B83A3A]">{errors.designation.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium text-[#101B33]">
            Business email
          </label>
          <input
            id="email"
            type="email"
            placeholder="name@company.com"
            {...register("email")}
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#B83A3A]">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-medium text-[#101B33]">
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+1 555 010 0000"
            {...register("phone")}
            className={inputClass(Boolean(errors.phone))}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#B83A3A]">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-xs font-medium text-[#101B33]">
            Inquiry category
          </label>
          <select
            id="category"
            {...register("category")}
            className={inputClass(Boolean(errors.category))}
          >
            {siteConfig.contact.inquiryCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="requirements" className="block text-xs font-medium text-[#101B33]">
          Key requirements or cohort/canvas scope
        </label>
        <input
          id="requirements"
          type="text"
          placeholder="e.g., Leadership training for 25 managers, or AI Transformation Canvas workshop"
          {...register("requirements")}
          className={inputClass(Boolean(errors.requirements))}
        />
        {errors.requirements && (
          <p className="mt-1 text-xs text-[#B83A3A]">{errors.requirements.message}</p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="block text-xs font-medium text-[#101B33]">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Share timeline, team context, or goals"
          {...register("message")}
          className={inputClass(Boolean(errors.message))}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#B83A3A]">{errors.message.message}</p>
        )}
      </div>

      <div className="mt-7 flex flex-col items-stretch justify-between gap-4 border-t border-[#101B33]/10 pt-5 sm:flex-row sm:items-center">
        <p className="text-xs text-[#66748A]">
          Static-compatible executive inquiry workflow
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#101B33] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#243B60] disabled:opacity-50 sm:h-11 sm:w-auto"
        >
          <Send strokeWidth={1.5} className="h-4 w-4" />
          <span>{isSubmitting ? "Preparing..." : "Submit inquiry"}</span>
        </button>
      </div>
    </form>
  );
}
