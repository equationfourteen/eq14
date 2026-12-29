import { z } from "zod";
import { siteConfig } from "@/data/siteConfig";

const optionalText = z.string().trim().max(2000, "Input is too long").optional();
const shortText = (min: number, message: string, max = 160) =>
  z.string().trim().min(min, message).max(max, "Input exceeds maximum allowed length");
const longText = (min: number, message: string, max = 3000) =>
  z.string().trim().min(min, message).max(max, "Text exceeds maximum allowed length");

export const generalContactSchema = z.object({
  fullName: shortText(2, "Please enter your full name"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number")
    .max(24, "Phone number is too long"),
  email: z.string().trim().max(254, "Email is too long").email("Please enter a valid email address"),
  message: longText(5, "Please enter your message (at least 5 characters)"),
});

export type GeneralContactValues = z.infer<typeof generalContactSchema>;

export const contactInquirySchema = z.object({
  name: shortText(2, "Please enter your full name"),
  company: shortText(2, "Please enter your organization name"),
  designation: shortText(2, "Please enter your role or title"),
  email: z.string().trim().max(254, "Email is too long").email("Please enter a valid business email"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number")
    .max(24, "Phone number is too long"),
  category: z.enum(siteConfig.contact.inquiryCategories),
  requirements: longText(5, "Please summarize your scope or training/strategy goals"),
  message: longText(10, "Please share a brief overview (at least 10 characters)"),
});

export type ContactInquiryValues = z.infer<typeof contactInquirySchema>;

export const industryInquirySchema = z.object({
  fullName: shortText(2, "Please enter your full name"),
  company: shortText(2, "Please enter your company name"),
  email: z.string().trim().max(254, "Email is too long").email("Please enter a valid official email"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number")
    .max(24, "Contact number is too long"),
  designation: shortText(2, "Please enter your designation"),
  industry: shortText(2, "Please enter your industry or business sector"),
  employees: shortText(1, "Please select the number of employees", 40),
  trainingRequired: shortText(2, "Please specify the training required", 240),
  topics: longText(3, "Please list the topics or skills required"),
  trainingMode: shortText(1, "Please select a training mode", 40),
  location: optionalText,
  expectedDate: shortText(1, "Please select an expected training date", 40),
  duration: shortText(1, "Please specify the training duration", 80),
  message: optionalText,
});

export type IndustryInquiryValues = z.infer<typeof industryInquirySchema>;

export const resourcePersonSchema = z.object({
  fullName: shortText(2, "Please enter your full name"),
  email: z.string().trim().max(254, "Email is too long").email("Please enter a valid email address"),
  mobile: z
    .string()
    .trim()
    .min(7, "Please enter a valid mobile number")
    .max(24, "Mobile number is too long"),
  currentLocation: shortText(2, "Please enter your current location"),
  currentDesignation: shortText(2, "Please enter your current designation"),
  currentOrganization: optionalText,
  totalExperience: shortText(1, "Please enter your total work experience", 80),
  trainingExperience: optionalText,
  expertise: shortText(2, "Please enter your area of expertise", 240),
  topics: longText(3, "Please list the topics you can deliver"),
  industries: optionalText,
  engagementType: shortText(1, "Please select an engagement type", 60),
  trainingMode: shortText(1, "Please select a preferred training mode", 40),
  availability: shortText(2, "Please share your availability", 160),
  linkedin: z
    .string()
    .trim()
    .max(500, "URL is too long")
    .optional()
    .refine(
      (value) => {
        const raw = String(value || "").trim();
        if (!raw) return true;
        const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
        try {
          const parsed = new URL(candidate);
          return (
            (parsed.protocol === "https:" || parsed.protocol === "http:") &&
            parsed.hostname.includes(".")
          );
        } catch {
          return false;
        }
      },
      "Please enter a valid LinkedIn profile URL (e.g. https://linkedin.com/in/yourname)"
    ),
  bio: longText(20, "Please share a short professional bio (at least 20 characters)"),
});

export type ResourcePersonValues = z.infer<typeof resourcePersonSchema>;

export const eventPlanningSchema = z.object({
  fullName: shortText(2, "Please enter your full name"),
  company: shortText(2, "Please enter your company or organization name"),
  email: z.string().trim().max(254, "Email is too long").email("Please enter a valid official email"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number")
    .max(24, "Contact number is too long"),
  designation: optionalText,
  eventType: shortText(1, "Please select an event type", 80),
  attendees: shortText(1, "Please select the expected number of attendees", 40),
  preferredDate: shortText(1, "Please select a preferred event date", 40),
  location: shortText(2, "Please enter the preferred event location"),
  duration: optionalText,
  budgetRange: optionalText,
  message: longText(10, "Please share a brief event brief (at least 10 characters)"),
});

export type EventPlanningValues = z.infer<typeof eventPlanningSchema>;
