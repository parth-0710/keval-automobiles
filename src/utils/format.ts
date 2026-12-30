export function formatIndianPhone(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  const local = clean.length === 12 && clean.startsWith('91') ? clean.slice(2) : clean;
  if (local.length === 10) {
    return `${local.slice(0, 5)} ${local.slice(5)}`;
  }
  return digits;
}

export function formatTelHref(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  const full = clean.length === 10 ? `91${clean}` : clean;
  return `tel:+${full}`;
}

export function formatDisplayPhoneWithCode(digits: string): string {
  return `+91 ${formatIndianPhone(digits)}`;
}
