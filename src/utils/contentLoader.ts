import rawSettings from '../content/settings/site.json';
import { AvailabilityStatus, PropertyListing, SiteSettings } from '../types/realEstate';

const propertyModules = import.meta.glob('../content/properties/*.json', {
  eager: true,
}) as Record<string, { default: PropertyListing }>;

const PUBLIC_ACTIVE_STATUSES: ReadonlySet<AvailabilityStatus> = new Set([
  'Available',
  'Reserved',
]);

export function getSiteSettings(): SiteSettings {
  return rawSettings as SiteSettings;
}

export function getAllProperties(): PropertyListing[] {
  return Object.values(propertyModules)
    .map((mod) => mod.default)
    .filter((item): item is PropertyListing => Boolean(item && item.reference && item.title))
    .sort((a, b) => {
      if (Boolean(b.featured) !== Boolean(a.featured)) {
        return b.featured ? 1 : -1;
      }
      return (b.dateListed || '').localeCompare(a.dateListed || '');
    });
}

/**
 * Public showcase only renders Available and Reserved properties.
 * Sold, Rented, Leased, and Unavailable listings remain archived in JSON files
 * inside src/content/properties/ and manageable via Decap CMS (/admin).
 */
export function getPublicProperties(): PropertyListing[] {
  return getAllProperties().filter((property) =>
    PUBLIC_ACTIVE_STATUSES.has(property.status)
  );
}
