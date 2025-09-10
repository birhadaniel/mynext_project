// lib/utils.ts
export function classNames(...classes: string[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatPhoneNumber(phoneNumber: string): string {
  // Format phone number for display
  const cleaned = phoneNumber.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phoneNumber;
}

export function truncate(str: string, n: number): string {
  return str.length > n ? str.substr(0, n - 1) + '...' : str;
}

export const BUSINESS_NAME = 'Your Agency Name';
export const BUSINESS_PHONE = '(555) 123-4567';
export const BUSINESS_EMAIL = 'hello@youragency.com';
export const BUSINESS_TAGLINE = 'One-page smart intake & SEO-focused lead capture for modern professionals.';