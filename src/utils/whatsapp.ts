import { businessInfo } from '../data/business';

function normalizeWhatsAppNumber(phone: string): string {
  const clean = phone.replace(/\D/g, '');
  return clean.length === 10 ? `91${clean}` : clean;
}

export function buildWhatsAppUrl(message: string, phone = businessInfo.primaryWhatsApp): string {
  const target = normalizeWhatsAppNumber(phone);
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export function getGeneralEnquiryMessage(): string {
  return `Hello ${businessInfo.name}, I would like to enquire about wholesale car spare parts availability and pricing.`;
}

export function getProductEnquiryMessage(productName: string, sku?: string): string {
  const ref = sku ? ` (Ref: ${sku})` : '';
  return `Hello ${businessInfo.name}, I am interested in purchasing ${productName}${ref}. Please share availability and wholesale pricing.`;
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
  const lines = [
    `Hello ${businessInfo.name}, I am sending a wholesale enquiry:`,
    ``,
    `Name: ${payload.name.trim()}`,
  ];
  if (payload.businessName.trim()) {
    lines.push(`Shop / Garage: ${payload.businessName.trim()}`);
  }
  lines.push(`Phone: ${payload.phone.trim()}`);
  if (payload.category.trim()) {
    lines.push(`Part Category: ${payload.category.trim()}`);
  }
  if (payload.vehicleDetails.trim()) {
    lines.push(`Car Make / Model / Year: ${payload.vehicleDetails.trim()}`);
  }
  if (payload.message.trim()) {
    lines.push(`Requirement: ${payload.message.trim()}`);
  }
  return lines.join('\n');
}
