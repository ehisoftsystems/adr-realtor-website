import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { PropertyListing } from '../types/realEstate';
import { buildPropertyWhatsAppUrl, formatCurrencyPrice } from '../utils/whatsapp';
import { LandSurveyVisual } from './LandSurveyVisual';

interface PropertyCardProps {
  property: PropertyListing;
  whatsappNumber: string;
  onViewDetails: (property: PropertyListing) => void;
}

export function PropertyCard({
  property,
  whatsappNumber,
  onViewDetails,
}: PropertyCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const formattedPrice = formatCurrencyPrice(
    property.price,
    property.currency,
    property.pricePeriod
  );
  const whatsappUrl = buildPropertyWhatsAppUrl(whatsappNumber, property);

  const specParts: string[] = [];
  if (property.bedrooms && property.bedrooms > 0) {
    specParts.push(`${property.bedrooms} ${property.bedrooms === 1 ? 'Bed' : 'Beds'}`);
  }
  if (property.bathrooms && property.bathrooms > 0) {
    specParts.push(
      `${property.bathrooms} ${property.bathrooms === 1 ? 'Bath' : 'Baths'}`
    );
  }
  if (property.buildingSize) {
    specParts.push(property.buildingSize);
  } else if (property.landSize) {
    specParts.push(`${property.landSize} Plot`);
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#E5DFD2] bg-white transition-colors duration-150 hover:border-[#B8860B]">
      {/* Property Photograph */}
      <button
        type="button"
        onClick={() => onViewDetails(property)}
        aria-label={`View full details for ${property.title}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EFE6] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B8860B]"
      >
        {property.mainImage && !imageFailed ? (
          <img
            src={property.mainImage}
            alt={`${property.title} in ${property.location}`}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <LandSurveyVisual
            title={property.title}
            reference={property.reference}
            landSize={property.landSize}
            isLand={property.category === 'Land'}
          />
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {/* Unboxed Clean Metadata Line (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#4B5563]">
            <span className="font-mono text-[#0B1D3A] tabular-nums">
              {property.reference}
            </span>
            <span aria-hidden="true">·</span>
            <span>{property.transactionType}</span>
            <span aria-hidden="true">·</span>
            <span>{property.category}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                property.status === 'Reserved'
                  ? 'font-semibold text-[#9A6E09]'
                  : 'font-semibold text-[#0B1D3A]'
              }
            >
              {property.status}
            </span>
          </div>

          {/* Title */}
          <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#0B1D3A]">
            <button
              type="button"
              onClick={() => onViewDetails(property)}
              className="text-left transition-colors hover:text-[#9A6E09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
            >
              {property.title}
            </button>
          </h3>

          {/* Location */}
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#4B5563]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9A6E09]" aria-hidden="true" />
            <span className="truncate">{property.location}</span>
          </p>

          {/* Price & Currency */}
          <p className="mt-4 font-mono text-xl font-medium text-[#0B1D3A] tabular-nums">
            {formattedPrice}
          </p>

          {/* Short Description */}
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
            {property.shortDescription}
          </p>

          {/* Key Specs where applicable */}
          {specParts.length > 0 && (
            <p className="mt-4 border-t border-[#F3EFE6] pt-3 font-mono text-xs text-[#374151] tabular-nums">
              {specParts.join(' · ')}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5DFD2] pt-5">
          <button
            type="button"
            onClick={() => onViewDetails(property)}
            className="inline-flex min-h-[42px] flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-[#0B1D3A] bg-white px-4 py-2 text-sm font-semibold text-[#0B1D3A] transition-colors duration-150 hover:bg-[#0B1D3A] hover:text-[#FAF8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#0B1D3A] px-4 py-2 text-sm font-semibold text-[#FAF8F4] transition-colors duration-150 hover:bg-[#132C54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
          >
            <MessageCircle className="h-4 w-4 text-[#D4A638]" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      </div>
    </article>
  );
}
