"use client";

import React from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formCardClass,
  formErrorClass,
  formLabelClass,
  formRequiredMarkClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "./form-utils";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

export function Field({
  id,
  label,
  required = false,
  error,
  className,
  children,
}: FieldProps) {
  const errorId = `${id}-error`;
  const enhancedChildren = React.Children.map(children, (child) => {
    if (
      React.isValidElement<Record<string, unknown>>(child) &&
      typeof child.type === "string" &&
      (child.type === "input" ||
        child.type === "select" ||
        child.type === "textarea")
    ) {
      const existingDescribedBy =
        typeof child.props["aria-describedby"] === "string"
          ? child.props["aria-describedby"]
          : undefined;
      const describedBy = error
        ? [existingDescribedBy, errorId].filter(Boolean).join(" ")
        : existingDescribedBy;

      return React.cloneElement(child, {
        ...(required && child.props["aria-required"] === undefined
          ? { "aria-required": true }
          : {}),
        ...(error ? { "aria-invalid": true } : {}),
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
      });
    }
    return child;
  });

  return (
    <div className={className}>
      <label htmlFor={id} className={formLabelClass}>
        <span>{label}</span>
        {required && (
          <span aria-hidden="true" className={formRequiredMarkClass}>
            *
          </span>
        )}
      </label>
      {enhancedChildren}
      {error && (
        <p id={errorId} role="alert" className={formErrorClass}>
          {error}
        </p>
      )}
    </div>
  );
}

interface FormHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  accent?: string;
}

export function FormHeader({
  eyebrow,
  title,
  description,
  accent = "#8A6D2F",
}: FormHeaderProps) {
  return (
    <div className="relative px-5 pt-7 pb-6 sm:px-9 sm:pt-9">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-[#FFCA20]/12 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#FFCA20] via-[#FFCA20]/45 to-transparent"
      />
      <p
        className="relative flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] uppercase"
        style={{ color: accent }}
      >
        <span aria-hidden="true" className="eq14-accent-mark" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="relative mt-2.5 font-[family-name:var(--font-sora)] text-[22px] leading-tight font-semibold text-[#101B33] sm:text-[28px]">
        {title}
      </h2>
      <p className="relative mt-2 max-w-xl text-xs leading-relaxed text-[#66748A] sm:text-sm">
        {description}
      </p>
    </div>
  );
}

interface FormSectionProps {
  index: string;
  title: string;
  hint?: string;
  children: React.ReactNode;
}

export function FormSection({ index, title, hint, children }: FormSectionProps) {
  return (
    <section className="border-t border-[#101B33]/8 pt-6 first:border-t-0 first:pt-0 sm:pt-7">
      <div className="mb-4 flex items-center gap-2.5 sm:mb-5">
        <span className="eq14-index-chip eq14-index-chip--sm">{index}</span>
        <h3 className="font-[family-name:var(--font-sora)] text-sm font-semibold text-[#101B33] sm:text-[15px]">
          {title}
        </h3>
        {hint && (
          <span className="ml-auto hidden text-[11px] text-[#5B6A80] sm:block">
            {hint}
          </span>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {children}
      </div>
    </section>
  );
}

interface FormFooterProps {
  note: string;
  noteIcon?: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}

export function FormFooter({ note, noteIcon, error, children }: FormFooterProps) {
  return (
    <div className="border-t border-[#101B33]/10 bg-[#FFCA20]/8 px-5 py-5 sm:px-9 sm:py-6">
      {error && (
        <p
          role="alert"
          className="mb-3 rounded-lg border border-[#B83A3A]/30 bg-[#B83A3A]/10 px-3 py-2 text-xs font-medium text-[#9A2B2B]"
        >
          {error}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-[11px] leading-relaxed text-[#5B6A80] sm:text-xs">
          {noteIcon}
          <span>{note}</span>
        </p>
        {children}
      </div>
    </div>
  );
}

export function FormHoneypot({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div aria-hidden="true" className="sr-only">
      <label htmlFor={id}>Leave this field empty</label>
      <input
        id={id}
        name="eq_hp_trap"
        type="text"
        tabIndex={-1}
        autoComplete="new-password"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

interface FormSuccessCardProps {
  title: string;
  children: React.ReactNode;
  mailtoHref: string;
  resetLabel: string;
  onReset: () => void;
}

export function FormSuccessCard({
  title,
  children,
  mailtoHref,
  resetLabel,
  onReset,
}: FormSuccessCardProps) {
  return (
    <div className={formCardClass}>
      <div className="relative px-6 py-10 sm:px-10 sm:py-12">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-12 h-44 w-44 rounded-full bg-[#FFCA20]/14 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#FFCA20] via-[#FFCA20]/45 to-transparent"
        />
        <div className="relative flex flex-wrap items-center gap-3">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFCA20]/18 text-[#8A6D2F]">
            <CheckCircle2 strokeWidth={1.5} className="h-7 w-7" />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Submitted &amp; Processing in Queue</span>
          </span>
        </div>
        <h2 className="relative mt-5 font-[family-name:var(--font-sora)] text-xl leading-snug font-semibold text-[#101B33] sm:text-2xl">
          {title}
        </h2>
        <p className="relative mt-2.5 max-w-xl text-sm leading-relaxed text-[#435066]">
          {children}
        </p>
        <div className="relative mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={mailtoHref} className={cn(primaryButtonClass, "sm:h-11")}>
            <Mail strokeWidth={1.5} className="h-4 w-4" />
            <span>Open in email client</span>
          </a>
          <button
            type="button"
            onClick={onReset}
            className={cn(secondaryButtonClass, "sm:h-11")}
          >
            {resetLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
