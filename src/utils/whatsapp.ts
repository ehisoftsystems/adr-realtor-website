import { PropertyListing } from '../types/realEstate';

/**
 * Strips non-digit characters and ensures international E.164 digits (without '+')
 * for reliable wa.me click-to-chat links across mobile and desktop.
 */
export function normalizePhoneForWhatsApp(rawNumber: string): string {
  return rawNumber.replace(/[^\d]/g, '');
}

export function buildGeneralWhatsAppUrl(whatsappNumber: string, businessName: string): string {
  const cleanNumber = normalizePhoneForWhatsApp(whatsappNumber);
  const message = `Good day ${businessName}. I am visiting your website and would like to make a property enquiry.`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildPropertyWhatsAppUrl(
  whatsappNumber: string,
  property: Pick<PropertyListing, 'reference' | 'title' | 'location' | 'transactionType'>
): string {
  const cleanNumber = normalizePhoneForWhatsApp(whatsappNumber);
  const message = `Good afternoon. I am interested in your property listing ${property.reference} (${property.title} in ${property.location}). Please send me more information and arrange an inspection.`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildPropertyShareUrl(reference: string): string {
  if (typeof window === 'undefined') {
    return `?property=${encodeURIComponent(reference)}`;
  }
  const url = new URL(window.location.href);
  url.searchParams.set('property', reference);
  url.hash = '';
  return url.toString();
}

export function formatCurrencyPrice(
  price: number,
  currency: string,
  pricePeriod?: string
): string {
  if (!Number.isFinite(price) || price <= 0) {
    return 'Price on Request';
  }

  let formatted: string;
  try {
    formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  } catch {
    formatted = `${currency} ${price.toLocaleString('en-US')}`;
  }

  return pricePeriod ? `${formatted} ${pricePeriod}` : formatted;
}
