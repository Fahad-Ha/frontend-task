import type { Business } from '@/types/business.types';
import type { RegistrationFormData } from '@/schemas/registration.schema';
import { STORAGE_KEYS } from '@/constants/storage';

function safeJsonParse<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

export function getBusinesses(): Business[] {
  const parsed = safeJsonParse<Business[]>(localStorage.getItem(STORAGE_KEYS.businesses));
  return Array.isArray(parsed) ? parsed : [];
}

export function saveBusiness(formData: RegistrationFormData): Business {
  if (!formData.country) {
    throw new Error('Country is required');
  }

  const businesses = getBusinesses();

  const newBusiness: Business = {
    id: crypto.randomUUID(),
    businessName: formData.businessName,
    businessType: formData.businessType,
    registrationNumber: formData.registrationNumber,
    country: formData.country,
    city: formData.city,
    addressLine1: formData.addressLine1,
    addressLine2: formData.addressLine2 || undefined,
    ownerName: formData.ownerName,
    email: formData.email,
    phone: formData.phone,
    createdAt: new Date().toISOString(),
  };

  businesses.push(newBusiness);
  localStorage.setItem(STORAGE_KEYS.businesses, JSON.stringify(businesses));
  clearDraft();

  return newBusiness;
}

export function saveDraft(data: Partial<RegistrationFormData>): void {
  try {
    localStorage.setItem(STORAGE_KEYS.draft, JSON.stringify(data));
  } catch {
    // ignore quota issues
  }
}

export function getDraft(): Partial<RegistrationFormData> | null {
  return safeJsonParse<Partial<RegistrationFormData>>(localStorage.getItem(STORAGE_KEYS.draft));
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.draft);
  } catch {
    // ignore
  }
}
