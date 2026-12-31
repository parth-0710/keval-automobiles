import { businessInfo } from '@/data/business';

function normalizeWhatsAppNumber(phone: string): string {
  const clean = phone.replace(/\D/g, '');
  return clean.length === 10 ? `91${clean}` : clean;
}

/**
 * Removes control characters and clamps field length before building a WhatsApp URL.
 */
export function sanitizeTextInput(value: string, maxLength = 300): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

/**
 * Validates standard 10-digit Indian mobile numbers (starting 6–9).
 * Client-side check only — not a substitute for server-side verification if a backend is added later.
 */
export function isValidIndianMobile(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(local);
}

/**
 * Ensures dynamically constructed external enquiry URLs strictly target https://wa.me/.
 */
export function isSafeWhatsAppUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && parsed.hostname === 'wa.me';
  } catch {
    return false;
  }
}

export function buildWhatsAppUrl(message: string, phone = businessInfo.primaryWhatsApp): string {
  const target = normalizeWhatsAppNumber(phone);
  const safeMessage = sanitizeTextInput(message, 1500);
  return `https://wa.me/${target}?text=${encodeURIComponent(safeMessage)}`;
}

export function getGeneralEnquiryMessage(): string {
  return `Hello ${businessInfo.name}, I would like to enquire about wholesale car spare parts availability and pricing.`;
}

export function getProductEnquiryMessage(productName: string): string {
  return `Hello ${businessInfo.name}, I am interested in purchasing ${productName}. Please share the availability and wholesale pricing.`;
}

export function getBrandEnquiryMessage(brandName: string): string {
  return `Hello ${businessInfo.name}, I am interested in ${brandName} four-wheeler spare parts. Please share availability and wholesale pricing.`;
}

export function getCategoryEnquiryMessage(categoryName: string): string {
  return `Hello ${businessInfo.name}, I am looking for wholesale pricing and availability for ${categoryName}. Please share details.`;
}

export interface ContactEnquiryPayload {
  name: string;
  businessName: string;
  phone: string;
  category: string;
  vehicleDetails: string;
  message: string;
}

export function buildContactEnquiryMessage(payload: ContactEnquiryPayload): string {
  const name = sanitizeTextInput(payload.name, 100);
  const businessName = sanitizeTextInput(payload.businessName, 120);
  const phone = payload.phone.replace(/[^\d+\s-]/g, '').trim().slice(0, 20);
  const category = sanitizeTextInput(payload.category, 80);
  const vehicleDetails = sanitizeTextInput(payload.vehicleDetails, 120);
  const message = sanitizeTextInput(payload.message, 800);

  const lines = [
    `Hello ${businessInfo.name}, I am sending a wholesale enquiry:`,
    '',
    `Name: ${name}`,
  ];
  if (businessName) lines.push(`Shop / Garage: ${businessName}`);
  lines.push(`Phone: ${phone}`);
  if (category) lines.push(`Part Category: ${category}`);
  if (vehicleDetails) lines.push(`Car Make / Model / Year: ${vehicleDetails}`);
  if (message) lines.push(`Requirement: ${message}`);
  return lines.join('\n');
}
