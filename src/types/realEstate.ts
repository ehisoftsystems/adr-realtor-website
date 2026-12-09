export type TransactionType = 'For Sale' | 'For Rent' | 'For Lease' | 'Short-let';

export type PropertyCategory =
  | 'Houses for Sale'
  | 'Houses for Rent'
  | 'Apartments for Rent'
  | 'Land'
  | 'Commercial Properties'
  | 'Short-let'
  | 'Other Assets';

export type AvailabilityStatus =
  | 'Available'
  | 'Reserved'
  | 'Sold'
  | 'Rented'
  | 'Leased'
  | 'Unavailable';

export interface PropertyListing {
  reference: string;
  title: string;
  category: PropertyCategory;
  transactionType: TransactionType;
  country: string;
  state: string;
  city: string;
  location: string;
  price: number;
  currency: string;
  pricePeriod?: string;
  shortDescription: string;
  description: string;
  bedrooms?: number;
  bathrooms?: number;
  toilets?: number;
  landSize?: string;
  buildingSize?: string;
  facilities: string[];
  features: string[];
  mainImage: string;
  galleryImages: string[];
  status: AvailabilityStatus;
  featured?: boolean;
  dateListed: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
}

export interface SocialLinks {
  whatsappChannel?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  linkedin?: string;
  twitter?: string;
}

export interface SiteSettings {
  businessName: string;
  realtorName: string;
  logo?: string;
  realtorPhoto: string;
  tagline: string;
  heroHeadline: string;
  heroIntroduction: string;
  heroImage: string;
  aboutHeading: string;
  aboutIntroduction: string;
  biography: string;
  areasOfOperation: string[];
  professionalValues: string[];
  telephone: string;
  whatsappNumber: string;
  email: string;
  officeAddress?: string;
  socialLinks: SocialLinks;
  services: ServiceItem[];
  whyChooseUs: WhyChooseUsItem[];
  availabilityDisclaimer: string;
  seoTitle: string;
  seoDescription: string;
}
