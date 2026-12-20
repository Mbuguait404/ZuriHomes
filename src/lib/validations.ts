import { z } from "zod";

export const enquiryCategories = [
  { value: "house-plan", label: "House plan" },
  { value: "machinery-hire", label: "Machinery hire" },
  { value: "3d-design", label: "3D design" },
  { value: "consultancy", label: "Construction consultancy" },
  { value: "custom-design", label: "Custom architectural design" },
  { value: "general", label: "General enquiry" },
] as const;

export type EnquiryCategory = (typeof enquiryCategories)[number]["value"];
const categoryValues = enquiryCategories.map((c) => c.value) as [EnquiryCategory, ...EnquiryCategory[]];

const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9][0-9\s-]{6,17}$/, "Enter a valid phone number");

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(200),
  phone,
  category: z.enum(categoryValues),
  planReference: z.string().trim().max(20).optional().or(z.literal("")),
  machine: z.string().trim().max(60).optional().or(z.literal("")),
  hireStart: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date").optional().or(z.literal("")),
  hireDays: z.string().regex(/^\d{1,3}$/, "Enter a number of days").optional().or(z.literal("")),
  siteLocation: z.string().trim().max(120).optional().or(z.literal("")),
  needsOperator: z.boolean().optional(),
  needsDelivery: z.boolean().optional(),
  message: z.string().trim().min(10, "Please add a few details (at least 10 characters)").max(2000),
  /** Honeypot: real users never fill this. */
  website: z.string().max(200).optional(),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

export const checkoutSchema = z.object({
  customer: z.object({
    fullName: z.string().trim().min(2, "Please enter your name").max(100),
    email: z.string().trim().email("Enter a valid email address").max(200),
    phone,
  }),
  items: z
    .array(z.object({ planSlug: z.string().max(80), packageId: z.string().max(80) }))
    .min(1, "Your cart is empty")
    .max(10),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;
