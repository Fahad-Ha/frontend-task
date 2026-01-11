import type { RegistrationFormData } from "@/schemas/registration.schema";

export type BusinessType =
  | "Retail"
  | "Service"
  | "Manufacturing"
  | "Technology";

export interface Country {
  code: string;
  name: string;
}

export interface Business {
  id: string;
  businessName: string;
  businessType: BusinessType;
  registrationNumber: string;
  country: Country;
  city: string;
  addressLine1: string;
  addressLine2?: string;
  ownerName: string;
  email: string;
  phone: string;
  createdAt: string;
}

export const BUSINESS_TYPES: { value: BusinessType; label: string }[] = [
  { value: "Retail", label: "Retail" },
  { value: "Service", label: "Service" },
  { value: "Manufacturing", label: "Manufacturing" },
  { value: "Technology", label: "Technology" },
];

export const STEP_LABELS = [
  "Business Information",
  "Location Details",
  "Owner & Contact",
];

export type FieldName = keyof RegistrationFormData;

export const STEP_FIELDS: Record<number, FieldName[]> = {
  0: ["businessName", "businessType", "registrationNumber"],
  1: ["country", "city", "addressLine1", "addressLine2"],
  2: ["ownerName", "email", "phone", "confirmPhone"],
};

export type { RegistrationFormData };
