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
