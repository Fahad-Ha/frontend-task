import { z } from "zod";
import {
  TEXT_PATTERN,
  PHONE_PATTERN,
  REGISTRATION_NUMBER_PATTERN,
  BUSINESS_NAME_MIN,
  BUSINESS_NAME_MAX,
  CITY_MIN,
  CITY_MAX,
  ADDRESS_MIN,
  ADDRESS_MAX,
  OWNER_NAME_MIN,
  OWNER_NAME_MAX,
} from "@/constants/validation";

const textField = (min: number, max: number, fieldName: string) =>
  z
    .string()
    .min(min, `${fieldName} must be at least ${min} characters`)
    .max(max, `${fieldName} cannot exceed ${max} characters`)
    .regex(TEXT_PATTERN, "Only letters, numbers, spaces, and hyphens allowed");

const optionalTextField = (min: number, max: number) =>
  z
    .string()
    .refine(
      (val) =>
        val === "" ||
        (val.length >= min && val.length <= max && TEXT_PATTERN.test(val)),
      { message: `Must be ${min}-${max} characters` }
    );

export const registrationSchema = z
  .object({
    // Step 1
    businessName: textField(
      BUSINESS_NAME_MIN,
      BUSINESS_NAME_MAX,
      "Business name"
    ),
    businessType: z.enum(["Retail", "Service", "Manufacturing", "Technology"], {
      message: "Please select a business type",
    }),
    registrationNumber: z
      .string()
      .regex(REGISTRATION_NUMBER_PATTERN, "Must be exactly 12 digits"),

    // Step 2
    country: z.object({ code: z.string(), name: z.string() }).nullable(),
    city: textField(CITY_MIN, CITY_MAX, "City"),
    addressLine1: textField(ADDRESS_MIN, ADDRESS_MAX, "Address"),
    addressLine2: optionalTextField(ADDRESS_MIN, ADDRESS_MAX),

    // Step 3
    ownerName: textField(OWNER_NAME_MIN, OWNER_NAME_MAX, "Owner name"),
    email: z.string().email("Please enter a valid email"),
    phone: z.string().regex(PHONE_PATTERN, "Must be 8-11 digits"),
    confirmPhone: z.string().regex(PHONE_PATTERN, "Must be 8-11 digits"),
  })
  // Country: validated here instead of .refine() to avoid showing errors on initial null value (autocomplete initial value)
  .superRefine(({ country, phone, confirmPhone }, ctx) => {
    if (!country) {
      ctx.addIssue({
        code: "custom",
        message: "Please select a country",
        path: ["country"],
      });
    }
    if (phone !== confirmPhone) {
      ctx.addIssue({
        code: "custom",
        message: "Phone numbers do not match",
        path: ["confirmPhone"],
      });
    }
  });

export type RegistrationFormData = z.infer<typeof registrationSchema>;
