"use client";

import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Mail, Send, Upload } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { resourcePersonSchema, ResourcePersonValues } from "@/lib/validations";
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
  const [submitted, setSubmitted] = useState<ResourcePersonValues | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState("");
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
    const file = resumeFile;

    if (!file) {
      setResumeError("Please upload your resume or CV");
      return;
    }

    const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!RESUME_EXTENSIONS.includes(extension)) {
      setResumeError("Please upload a PDF or Word document");
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setResumeError("File must be 5 MB or smaller");
      return;
    }

    setResumeError("");
    await sendInquiry({
      type: "resource-person-application",
      ...data,
      resumeFileName: file.name,
    });
    setSubmitted(data);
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
      <div className={formCardClass}>
        <div className="flex items-center gap-3 text-[#168A91]">
          <CheckCircle2 strokeWidth={1.5} className="h-6 w-6" />
          <h2 className="font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33]">
            Resource person application prepared
          </h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#435066]">
          Thank you,{" "}
          <strong className="text-[#101B33]">{submitted.fullName}</strong>. Your
          expert profile has been captured. Email it to the EQ14 desk along with
          your resume to complete the application.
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
              setResumeFile(null);
              setResumeError("");
              reset();
              if (resumeInputRef.current) resumeInputRef.current.value = "";
            }}
            className={secondaryButtonClass}
          >
            Submit another application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={formCardClass}>
      <div className="mb-6 border-b border-[#101B33]/10 pb-5">
        <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#168A91] uppercase">
          <span
            aria-hidden="true"
            className="eq14-accent-mark"
          />
          <span>Expert Registration</span>
        </p>
        <h2 className="mt-1.5 font-[family-name:var(--font-sora)] text-xl font-medium text-[#101B33] sm:text-2xl">
          Apply as Resource Person
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#66748A] sm:text-sm">
          Join the EQ14 expert network and bring your domain experience to our
          engagements.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="resource-fullName" className={formLabelClass}>
            Full Name <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="resource-fullName"
            type="text"
            placeholder="Your full name"
            {...register("fullName")}
            className={fieldClass(Boolean(errors.fullName))}
          />
          {errors.fullName && <p className={formErrorClass}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="resource-email" className={formLabelClass}>
            Email Address <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="resource-email"
            type="email"
            placeholder="name@email.com"
            {...register("email")}
            className={fieldClass(Boolean(errors.email))}
          />
          {errors.email && <p className={formErrorClass}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="resource-mobile" className={formLabelClass}>
            Mobile Number <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="resource-mobile"
            type="tel"
            placeholder="+91 98765 43210"
            {...register("mobile")}
            className={fieldClass(Boolean(errors.mobile))}
          />
          {errors.mobile && <p className={formErrorClass}>{errors.mobile.message}</p>}
        </div>

        <div>
          <label htmlFor="resource-currentLocation" className={formLabelClass}>
            Current Location <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="resource-currentLocation"
            type="text"
            placeholder="City, country"
            {...register("currentLocation")}
            className={fieldClass(Boolean(errors.currentLocation))}
          />
          {errors.currentLocation && (
            <p className={formErrorClass}>{errors.currentLocation.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="resource-currentDesignation" className={formLabelClass}>
            Current Designation <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="resource-currentDesignation"
            type="text"
            placeholder="e.g., L&D Consultant, Professor"
            {...register("currentDesignation")}
            className={fieldClass(Boolean(errors.currentDesignation))}
          />
          {errors.currentDesignation && (
            <p className={formErrorClass}>{errors.currentDesignation.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="resource-currentOrganization" className={formLabelClass}>
            Current Organization
          </label>
          <input
            id="resource-currentOrganization"
            type="text"
            placeholder="Organization name"
            {...register("currentOrganization")}
            className={fieldClass(Boolean(errors.currentOrganization))}
          />
        </div>

        <div>
          <label htmlFor="resource-totalExperience" className={formLabelClass}>
            Total Work Experience <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="resource-totalExperience"
            type="text"
            placeholder="e.g., 12 years"
            {...register("totalExperience")}
            className={fieldClass(Boolean(errors.totalExperience))}
          />
          {errors.totalExperience && (
            <p className={formErrorClass}>{errors.totalExperience.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="resource-trainingExperience" className={formLabelClass}>
            Training / Consulting Experience
          </label>
          <input
            id="resource-trainingExperience"
            type="text"
            placeholder="e.g., 6 years, 120+ sessions"
            {...register("trainingExperience")}
            className={fieldClass(Boolean(errors.trainingExperience))}
          />
        </div>

        <div>
          <label htmlFor="resource-expertise" className={formLabelClass}>
            Area of Expertise <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="resource-expertise"
            type="text"
            placeholder="e.g., Leadership, AI readiness"
            {...register("expertise")}
            className={fieldClass(Boolean(errors.expertise))}
          />
          {errors.expertise && (
            <p className={formErrorClass}>{errors.expertise.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="resource-engagementType" className={formLabelClass}>
            Engagement Type <span className="text-[#B83A3A]">*</span>
          </label>
          <select
            id="resource-engagementType"
            {...register("engagementType")}
            className={fieldClass(Boolean(errors.engagementType))}
          >
            <option value="">Select engagement type</option>
            {ENGAGEMENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.engagementType && (
            <p className={formErrorClass}>{errors.engagementType.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="resource-topics" className={formLabelClass}>
            Topics You Can Deliver <span className="text-[#B83A3A]">*</span>
          </label>
          <textarea
            id="resource-topics"
            rows={3}
            placeholder="List the topics or sessions you can deliver"
            {...register("topics")}
            className={fieldClass(Boolean(errors.topics))}
          />
          {errors.topics && <p className={formErrorClass}>{errors.topics.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="resource-industries" className={formLabelClass}>
            Industries You Have Worked With
          </label>
          <input
            id="resource-industries"
            type="text"
            placeholder="e.g., BFSI, manufacturing, IT services"
            {...register("industries")}
            className={fieldClass(Boolean(errors.industries))}
          />
        </div>

        <div>
          <label htmlFor="resource-trainingMode" className={formLabelClass}>
            Preferred Training Mode <span className="text-[#B83A3A]">*</span>
          </label>
          <select
            id="resource-trainingMode"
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
          <label htmlFor="resource-availability" className={formLabelClass}>
            Availability <span className="text-[#B83A3A]">*</span>
          </label>
          <input
            id="resource-availability"
            type="text"
            placeholder="e.g., Weekends, 2 weeks per month"
            {...register("availability")}
            className={fieldClass(Boolean(errors.availability))}
          />
          {errors.availability && (
            <p className={formErrorClass}>{errors.availability.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="resource-linkedin" className={formLabelClass}>
            LinkedIn Profile URL
          </label>
          <input
            id="resource-linkedin"
            type="url"
            placeholder="https://linkedin.com/in/your-profile"
            {...register("linkedin")}
            className={fieldClass(Boolean(errors.linkedin))}
          />
          {errors.linkedin && (
            <p className={formErrorClass}>{errors.linkedin.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="resource-resume" className={formLabelClass}>
            Upload Resume / CV <span className="text-[#B83A3A]">*</span>
          </label>
          <label
            htmlFor="resource-resume"
            className="mt-1.5 flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#D7DEE8] bg-white px-3.5 py-2.5 text-sm text-[#435066] transition-colors hover:border-[#38BBD0] sm:min-h-0"
          >
            <Upload strokeWidth={1.5} className="h-4 w-4 shrink-0 text-[#244F91]" />
            <span className="truncate">
              {resumeFile?.name || "PDF or Word document, up to 5 MB"}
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
          {resumeError && <p className={formErrorClass}>{resumeError}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="resource-bio" className={formLabelClass}>
            Short Professional Bio <span className="text-[#B83A3A]">*</span>
          </label>
          <textarea
            id="resource-bio"
            rows={4}
            placeholder="A short summary of your professional background and approach"
            {...register("bio")}
            className={fieldClass(Boolean(errors.bio))}
          />
          {errors.bio && <p className={formErrorClass}>{errors.bio.message}</p>}
        </div>
      </div>

      <div className="mt-7 flex flex-col items-stretch justify-between gap-4 border-t border-[#101B33]/10 pt-5 sm:flex-row sm:items-center">
        <p className="text-xs text-[#66748A]">
          Fields marked <span className="text-[#B83A3A]">*</span> are required.
        </p>
        <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>
          <Send strokeWidth={1.5} className="h-4 w-4" />
          <span>{isSubmitting ? "Submitting..." : "Submit Application"}</span>
        </button>
      </div>
    </form>
  );
}
