import { z } from "zod";
import { siteConfig } from "@/data/siteConfig";

export const contactInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  company: z.string().trim().min(2, "Please enter your organization name"),
  designation: z.string().trim().min(2, "Please enter your role or title"),
  email: z.string().trim().email("Please enter a valid business email"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number")
    .max(24, "Phone number is too long"),
  category: z.enum(siteConfig.contact.inquiryCategories),
  requirements: z
    .string()
    .trim()
    .min(5, "Please summarize your scope or training/strategy goals"),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief overview (at least 10 characters)"),
});

export type ContactInquiryValues = z.infer<typeof contactInquirySchema>;

const optionalText = z.string().trim().optional();

export const industryInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  company: z.string().trim().min(2, "Please enter your company name"),
  email: z.string().trim().email("Please enter a valid official email"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number")
    .max(24, "Contact number is too long"),
  designation: z.string().trim().min(2, "Please enter your designation"),
  industry: z.string().trim().min(2, "Please enter your industry or business sector"),
  employees: z.string().trim().min(1, "Please select the number of employees"),
  trainingRequired: z.string().trim().min(2, "Please specify the training required"),
  topics: z.string().trim().min(3, "Please list the topics or skills required"),
  trainingMode: z.string().trim().min(1, "Please select a training mode"),
  location: optionalText,
  expectedDate: z.string().trim().min(1, "Please select an expected training date"),
  duration: z.string().trim().min(1, "Please specify the training duration"),
  message: optionalText,
});

export type IndustryInquiryValues = z.infer<typeof industryInquirySchema>;

export const resourcePersonSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  mobile: z
    .string()
    .trim()
    .min(7, "Please enter a valid mobile number")
    .max(24, "Mobile number is too long"),
  currentLocation: z.string().trim().min(2, "Please enter your current location"),
  currentDesignation: z.string().trim().min(2, "Please enter your current designation"),
  currentOrganization: optionalText,
  totalExperience: z.string().trim().min(1, "Please enter your total work experience"),
  trainingExperience: optionalText,
  expertise: z.string().trim().min(2, "Please enter your area of expertise"),
  topics: z.string().trim().min(3, "Please list the topics you can deliver"),
  industries: optionalText,
  engagementType: z.string().trim().min(1, "Please select an engagement type"),
  trainingMode: z.string().trim().min(1, "Please select a preferred training mode"),
  availability: z.string().trim().min(2, "Please share your availability"),
  linkedin: z
    .string()
    .trim()
    .optional()
    .refine(
      (value) => {
        if (!value) return true;
        try {
          new URL(value);
          return true;
        } catch {
          return false;
        }
      },
      "Please enter a valid LinkedIn profile URL"
    ),
  bio: z
    .string()
    .trim()
    .min(20, "Please share a short professional bio (at least 20 characters)"),
});

export type ResourcePersonValues = z.infer<typeof resourcePersonSchema>;

export const eventPlanningSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  company: z.string().trim().min(2, "Please enter your company or organization name"),
  email: z.string().trim().email("Please enter a valid official email"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number")
    .max(24, "Contact number is too long"),
  designation: optionalText,
  eventType: z.string().trim().min(1, "Please select an event type"),
  attendees: z.string().trim().min(1, "Please select the expected number of attendees"),
  preferredDate: z.string().trim().min(1, "Please select a preferred event date"),
  location: z.string().trim().min(2, "Please enter the preferred event location"),
  duration: optionalText,
  budgetRange: optionalText,
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief event brief (at least 10 characters)"),
});

export type EventPlanningValues = z.infer<typeof eventPlanningSchema>;
