"use client";

import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Upload } from "lucide-react";
import { resourcePersonSchema, ResourcePersonValues } from "@/lib/validations";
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

const ENGAGEMENT_TYPES = [
  "Trainer",
  "Consultant",
  "Guest Faculty",
  "Industry Expert",
];

const TRAINING_MODES = ["Online", "Offline", "Hybrid"];

const RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

export function ResourcePersonForm() {
  const { publicSettings } = usePublicContent();
  const [submitted, setSubmitted] = useState<ResourcePersonValues | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitError, setSubmitError] = useState("");
  const resumeInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ResourcePersonValues>({
    resolver: zodResolver(resourcePersonSchema),
    defaultValues: {
      fullName: "",
      email: "",
      mobile: "",
      currentLocation: "",
      currentDesignation: "",
      currentOrganization: "",
      totalExperience: "",
      trainingExperience: "",
      expertise: "",
      topics: "",
      industries: "",
      engagementType: "",
      trainingMode: "",
      availability: "",
      linkedin: "",
      bio: "",
    },
  });

  const onSubmit = async (data: ResourcePersonValues) => {
    if (publicSettings.enableHoneypot && honeypot.trim()) return;
    const file = resumeFile;

    if (!file) {
      const msg = "Please upload your resume or CV (PDF or Word document).";
      setResumeError(msg);
      setSubmitError(msg);
      document.getElementById("resource-resume")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!RESUME_EXTENSIONS.includes(extension)) {
      const msg = "Please upload a PDF or Word document";
      setResumeError(msg);
      setSubmitError(msg);
      document.getElementById("resource-resume")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      const msg = "File must be 5 MB or smaller";
      setResumeError(msg);
      setSubmitError(msg);
      document.getElementById("resource-resume")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setResumeError("");
    setSubmitError("");
    const rawLinkedin = String(data.linkedin || "").trim();
    const normalizedLinkedin =
      rawLinkedin && !/^https?:\/\//i.test(rawLinkedin)
        ? `https://${rawLinkedin}`
        : rawLinkedin;
    try {
      await sendInquiry({
        type: "resource-person-application",
        ...data,
        linkedin: normalizedLinkedin,
        resumeFileName: file.name,
      });
      setSubmitted({ ...data, linkedin: normalizedLinkedin });
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to submit application. Please try again."
      );
    }
  };

  useEffect(() => {
    warmUpInquiryBackend();
  }, []);

  const onInvalid = (invalidErrors: Record<string, unknown>) => {
    if (!resumeFile) {
      setResumeError("Please upload your resume or CV");
    }
    setSubmitError(focusFirstFormError(invalidErrors));
  };

  if (submitted) {
    const mailtoSubject = encodeURIComponent(
      `[EQ14 Resource Person] ${submitted.fullName}`
    );
    const mailtoBody = encodeURIComponent(
      buildMailtoBody([
        ["Full name", submitted.fullName],
        ["Email", submitted.email],
        ["Mobile", submitted.mobile],
        ["Current location", submitted.currentLocation],
        ["Current designation", submitted.currentDesignation],
        ["Current organization", submitted.currentOrganization],
        ["Total experience", submitted.totalExperience],
        ["Training / consulting experience", submitted.trainingExperience],
        ["Area of expertise", submitted.expertise],
        ["Topics deliverable", submitted.topics],
        ["Industries worked with", submitted.industries],
        ["Engagement type", submitted.engagementType],
        ["Preferred mode", submitted.trainingMode],
        ["Availability", submitted.availability],
        ["LinkedIn", submitted.linkedin],
        ["Resume file", resumeFile?.name],
        ["Professional bio", submitted.bio],
      ])
    );

    return (
      <FormSuccessCard
        title="Application submitted!"
        mailtoHref={`mailto:${publicSettings.contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
        resetLabel="Submit another application"
        onReset={() => {
          setSubmitted(null);
          setResumeFile(null);
          setResumeError("");
          reset();
          if (resumeInputRef.current) resumeInputRef.current.value = "";
        }}
      >
        Thank you,{" "}
        <strong className="text-[#101B33]">{submitted.fullName}</strong>. Your
        expert profile has been submitted and queued for review by the EQ14 desk.
      </FormSuccessCard>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className={formCardClass}>
      <FormHoneypot
        id="resource-company-website"
        value={honeypot}
        onChange={setHoneypot}
      />
      <FormHeader
        eyebrow="Expert Registration"
        title="Apply as Resource Person"
        description="Join the EQ14 expert network and bring your domain experience to our engagements."
        accent="#168A91"
      />

      <div className="flex-1 px-5 pt-6 pb-7 sm:px-9 sm:pt-7">
        <div className="space-y-6 sm:space-y-7">
          <FormSection index="01" title="Your details" hint="Required">
            <Field
              id="resource-fullName"
              label="Full Name"
              required
              error={errors.fullName?.message}
            >
              <input
                id="resource-fullName"
                type="text"
                placeholder="Your full name"
                {...register("fullName")}
                className={fieldClass(Boolean(errors.fullName))}
              />
            </Field>

            <Field
              id="resource-email"
              label="Email Address"
              required
              error={errors.email?.message}
            >
              <input
                id="resource-email"
                type="email"
                placeholder="name@email.com"
                {...register("email")}
                className={fieldClass(Boolean(errors.email))}
              />
            </Field>

            <Field
              id="resource-mobile"
              label="Mobile Number"
              required
              error={errors.mobile?.message}
            >
              <input
                id="resource-mobile"
                type="tel"
                placeholder="+91 98765 43210"
                {...register("mobile")}
                className={fieldClass(Boolean(errors.mobile))}
              />
            </Field>

            <Field
              id="resource-currentLocation"
              label="Current Location"
              required
              error={errors.currentLocation?.message}
            >
              <input
                id="resource-currentLocation"
                type="text"
                placeholder="City, country"
                {...register("currentLocation")}
                className={fieldClass(Boolean(errors.currentLocation))}
              />
            </Field>
          </FormSection>

          <FormSection index="02" title="Professional background">
            <Field
              id="resource-currentDesignation"
              label="Current Designation"
              required
              error={errors.currentDesignation?.message}
            >
              <input
                id="resource-currentDesignation"
                type="text"
                placeholder="e.g., L&D Consultant, Professor"
                {...register("currentDesignation")}
                className={fieldClass(Boolean(errors.currentDesignation))}
              />
            </Field>

            <Field
              id="resource-currentOrganization"
              label="Current Organization"
              error={errors.currentOrganization?.message}
            >
              <input
                id="resource-currentOrganization"
                type="text"
                placeholder="Organization name"
                {...register("currentOrganization")}
                className={fieldClass(Boolean(errors.currentOrganization))}
              />
            </Field>

            <Field
              id="resource-totalExperience"
              label="Total Work Experience"
              required
              error={errors.totalExperience?.message}
            >
              <input
                id="resource-totalExperience"
                type="text"
                placeholder="e.g., 12 years"
                {...register("totalExperience")}
                className={fieldClass(Boolean(errors.totalExperience))}
              />
            </Field>

            <Field
              id="resource-trainingExperience"
              label="Training / Consulting Experience"
              error={errors.trainingExperience?.message}
            >
              <input
                id="resource-trainingExperience"
                type="text"
                placeholder="e.g., 6 years, 120+ sessions"
                {...register("trainingExperience")}
                className={fieldClass(Boolean(errors.trainingExperience))}
              />
            </Field>

            <Field
              id="resource-expertise"
              label="Area of Expertise"
              required
              className="sm:col-span-2"
              error={errors.expertise?.message}
            >
              <input
                id="resource-expertise"
                type="text"
                placeholder="e.g., Leadership, AI readiness"
                {...register("expertise")}
                className={fieldClass(Boolean(errors.expertise))}
              />
            </Field>
          </FormSection>

          <FormSection index="03" title="Engagement preferences">
            <Field
              id="resource-engagementType"
              label="Engagement Type"
              required
              error={errors.engagementType?.message}
            >
              <select
                id="resource-engagementType"
                {...register("engagementType")}
                className={selectFieldClass(Boolean(errors.engagementType))}
              >
                <option value="">Select engagement type</option>
                {ENGAGEMENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              id="resource-trainingMode"
              label="Preferred Training Mode"
              required
              error={errors.trainingMode?.message}
            >
              <select
                id="resource-trainingMode"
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
              id="resource-availability"
              label="Availability"
              required
              error={errors.availability?.message}
            >
              <input
                id="resource-availability"
                type="text"
                placeholder="e.g., Weekends, 2 weeks per month"
                {...register("availability")}
                className={fieldClass(Boolean(errors.availability))}
              />
            </Field>

            <Field
              id="resource-linkedin"
              label="LinkedIn Profile URL"
              error={errors.linkedin?.message}
            >
              <input
                id="resource-linkedin"
                type="url"
                placeholder="https://linkedin.com/in/your-profile"
                {...register("linkedin")}
                className={fieldClass(Boolean(errors.linkedin))}
              />
            </Field>

            <Field
              id="resource-topics"
              label="Topics You Can Deliver"
              required
              className="sm:col-span-2"
              error={errors.topics?.message}
            >
              <textarea
                id="resource-topics"
                rows={3}
                placeholder="List the topics or sessions you can deliver"
                {...register("topics")}
                className={fieldClass(Boolean(errors.topics))}
              />
            </Field>

            <Field
              id="resource-industries"
              label="Industries You Have Worked With"
              className="sm:col-span-2"
              error={errors.industries?.message}
            >
              <input
                id="resource-industries"
                type="text"
                placeholder="e.g., BFSI, manufacturing, IT services"
                {...register("industries")}
                className={fieldClass(Boolean(errors.industries))}
              />
            </Field>
          </FormSection>

          <FormSection index="04" title="Credentials & bio">
            <Field
              id="resource-resume"
              label="Upload Resume / CV"
              required
              className="sm:col-span-2"
              error={resumeError || undefined}
            >
              <label
                htmlFor="resource-resume"
                className={cn(
                  "mt-2 flex min-h-[62px] cursor-pointer items-center gap-3 rounded-xl border border-dashed bg-[#FBFCFE] px-3.5 py-3 transition-colors",
                  resumeError
                    ? "border-[#B83A3A]"
                    : "border-[#C9D3E2] hover:border-[#FFCA20] hover:bg-[#FFCA20]/8"
                )}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFCA20]/18 text-[#8A6D2F]">
                  <Upload strokeWidth={1.5} className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-[#202A39]">
                    {resumeFile?.name || "Choose a file"}
                  </span>
                  <span className="block text-[11px] text-[#5B6A80]">
                    PDF or Word document, up to 5 MB
                  </span>
                </span>
                <span className="shrink-0 rounded-lg border border-[#101B33]/10 bg-white px-2.5 py-1 text-[11px] font-medium text-[#101B33]">
                  Browse
                </span>
              </label>
              <input
                id="resource-resume"
                type="file"
                accept=".pdf,.doc,.docx"
                ref={resumeInputRef}
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  setResumeFile(file ?? null);
                  setResumeError("");
                }}
                className="sr-only"
              />
            </Field>

            <Field
              id="resource-bio"
              label="Short Professional Bio"
              required
              className="sm:col-span-2"
              error={errors.bio?.message}
            >
              <textarea
                id="resource-bio"
                rows={4}
                placeholder="A short summary of your professional background and approach"
                {...register("bio")}
                className={fieldClass(Boolean(errors.bio))}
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
          <span>{isSubmitting ? "Submitting..." : "Submit Application"}</span>
        </button>
      </FormFooter>
    </form>
  );
}
