import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PropertyListing, SiteSettings } from '../types/realEstate';
import {
  buildPropertyShareUrl,
  buildPropertyWhatsAppUrl,
  formatCurrencyPrice,
} from '../utils/whatsapp';
import { LandSurveyVisual } from './LandSurveyVisual';

interface PropertyDetailModalProps {
  property: PropertyListing;
  settings: SiteSettings;
  onClose: () => void;
}

export function PropertyDetailModal({
  property,
  settings,
  onClose,
}: PropertyDetailModalProps) {
  const photos = useMemo(() => {
    const raw = [property.mainImage, ...(property.galleryImages || [])].filter(
      (src): src is string => Boolean(src && src.trim() !== '')
    );
    return Array.from(new Set(raw));
  }, [property]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setFailedImages({});
    setCopied(false);
  }, [property.reference]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && photos.length > 1) {
        setActiveIndex((prev) => (prev + 1) % photos.length);
      } else if (event.key === 'ArrowLeft' && photos.length > 1) {
        setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, photos.length]);

  const shareUrl = buildPropertyShareUrl(property.reference);
  const whatsappEnquiryUrl = buildPropertyWhatsAppUrl(
    settings.whatsappNumber,
    property
  );
  const formattedPrice = formatCurrencyPrice(
    property.price,
    property.currency,
    property.pricePeriod
  );

  const shareSummary = `${property.title} (${property.reference}) – ${formattedPrice} in ${property.location}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${shareSummary}\nView full property details: ${shareUrl}`
  )}`;
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    shareUrl
  )}`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareSummary
  )}&url=${encodeURIComponent(shareUrl)}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const specRows: Array<{ label: string; value: string }> = [];
  if (property.bedrooms && property.bedrooms > 0) {
    specRows.push({ label: 'Bedrooms', value: String(property.bedrooms) });
  }
  if (property.bathrooms && property.bathrooms > 0) {
    specRows.push({ label: 'Bathrooms', value: String(property.bathrooms) });
  }
  if (property.toilets && property.toilets > 0) {
    specRows.push({ label: 'Toilets', value: String(property.toilets) });
  }
  if (property.landSize) {
    specRows.push({ label: 'Land Size', value: property.landSize });
  }
  if (property.buildingSize) {
    specRows.push({ label: 'Building Size', value: property.buildingSize });
  }

  const fullLocationParts = [
    property.location,
    property.city,
    property.state,
    property.country,
  ].filter((part, idx, arr) => Boolean(part) && arr.indexOf(part) === idx);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061124]/75 p-3 backdrop-blur-xs sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#E5DFD2] bg-[#FAF8F4] shadow-2xl">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E5DFD2] bg-white px-5 py-4 sm:px-7">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#4B5563]">
            <span className="font-mono font-semibold text-[#0B1D3A] tabular-nums">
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

          <button
            type="button"
            onClick={onClose}
            aria-label="Close property details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E5DFD2] bg-[#FAF8F4] text-[#0B1D3A] transition-colors hover:bg-[#0B1D3A] hover:text-[#FAF8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-8">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#E5DFD2] bg-[#0B1D3A]">
              {photos.length > 0 && !failedImages[activeIndex] ? (
                <img
                  src={photos[activeIndex]}
                  alt={`${property.title} – photograph ${activeIndex + 1}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeIndex]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <LandSurveyVisual
                  title={property.title}
                  reference={property.reference}
                  landSize={property.landSize}
                  isLand={property.category === 'Land'}
                />
              )}

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + photos.length) % photos.length
                      )
                    }
                    aria-label="Previous photograph"
                    className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-[#061124]/75 text-[#FAF8F4] transition-colors hover:bg-[#0B1D3A]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % photos.length)
                    }
                    aria-label="Next photograph"
                    className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-[#061124]/75 text-[#FAF8F4] transition-colors hover:bg-[#0B1D3A]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute right-3 bottom-3 rounded bg-[#061124]/80 px-2.5 py-1 font-mono text-xs text-[#FAF8F4] tabular-nums">
                    {activeIndex + 1} / {photos.length}
                  </div>
                </>
              )}
            </div>

            {photos.length > 1 && (
              <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                {photos.map((photo, index) => (
                  <button
                    key={`${photo}-${index}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Select photograph ${index + 1}`}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded border-2 transition-opacity ${
                      index === activeIndex
                        ? 'border-[#B8860B] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title, Price, and Primary Columns */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2
                id="property-modal-title"
                className="font-display text-2xl font-semibold text-[#0B1D3A] sm:text-3xl"
              >
                {property.title}
              </h2>

              <p className="mt-2 flex items-start gap-2 text-sm text-[#4B5563]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6E09]"
                  aria-hidden="true"
                />
                <span>{fullLocationParts.join(', ')}</span>
              </p>

              <p className="mt-5 font-mono text-2xl font-semibold text-[#0B1D3A] tabular-nums sm:text-3xl">
                {formattedPrice}
              </p>

              {/* Key Property Specifications */}
              {specRows.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-3 rounded-lg border border-[#E5DFD2] bg-white p-4 sm:grid-cols-3">
                  {specRows.map((spec) => (
                    <div key={spec.label}>
                      <p className="text-xs text-[#6B7280]">{spec.label}</p>
                      <p className="mt-0.5 font-mono text-sm font-semibold text-[#0B1D3A] tabular-nums">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Full Description */}
              <div className="mt-7 border-t border-[#E5DFD2] pt-6">
                <h3 className="font-sans text-sm font-semibold tracking-wide text-[#0B1D3A] uppercase">
                  Property Overview
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#374151]">
                  {property.description}
                </p>
              </div>

              {/* Facilities & Special Features */}
              {(property.facilities.length > 0 || property.features.length > 0) && (
                <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#E5DFD2] pt-6 sm:grid-cols-2">
                  {property.facilities.length > 0 && (
                    <div>
                      <h3 className="font-sans text-sm font-semibold tracking-wide text-[#0B1D3A] uppercase">
                        Facilities
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#374151]">
                        {property.facilities.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6E09]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {property.features.length > 0 && (
                    <div>
                      <h3 className="font-sans text-sm font-semibold tracking-wide text-[#0B1D3A] uppercase">
                        Special Features
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#374151]">
                        {property.features.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6E09]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Sidebar: Enquiry & Shareable Link */}
            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#E5DFD2] bg-white p-6">
                <p className="text-xs font-semibold tracking-wider text-[#9A6E09] uppercase">
                  Direct Enquiry
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#0B1D3A]">
                  Inspect {property.reference}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  Contact {settings.realtorName} directly to confirm current availability,
                  request documentation, or book a private viewing.
                </p>

                <div className="mt-5 space-y-3">
                  <a
                    href={whatsappEnquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#0B1D3A] px-4 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132C54]"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#D4A638]"
                      aria-hidden="true"
                    />
                    <span>Enquire on WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${settings.telephone.replace(/[^\d+]/g, '')}`}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#E5DFD2] bg-[#FAF8F4] px-4 py-2.5 text-sm font-semibold text-[#0B1D3A] transition-colors hover:border-[#B8860B] hover:bg-white"
                  >
                    <Phone className="h-4 w-4 text-[#9A6E09]" aria-hidden="true" />
                    <span>Call {settings.telephone}</span>
                  </a>
                </div>

                <div className="mt-6 border-t border-[#E5DFD2] pt-5 text-xs text-[#4B5563]">
                  <p className="font-semibold text-[#0B1D3A]">
                    {settings.businessName}
                  </p>
                  <p className="mt-1">Advisor: {settings.realtorName}</p>
                  <p className="mt-0.5">Email: {settings.email}</p>
                </div>

                {/* Shareable Property Link & Social Sharing */}
                <div className="mt-6 border-t border-[#E5DFD2] pt-5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#0B1D3A] uppercase">
                    <Share2 className="h-3.5 w-3.5 text-[#9A6E09]" aria-hidden="true" />
                    <span>Share This Property</span>
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#E5DFD2] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#0B1D3A] transition-colors hover:border-[#B8860B] hover:bg-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0B1D3A]" />
                          <span>Link Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#9A6E09]" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>

                    <a
                      href={whatsappShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center rounded border border-[#E5DFD2] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#0B1D3A] transition-colors hover:border-[#B8860B] hover:bg-white"
                    >
                      WhatsApp
                    </a>

                    <a
                      href={facebookShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center rounded border border-[#E5DFD2] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#0B1D3A] transition-colors hover:border-[#B8860B] hover:bg-white"
                    >
                      Facebook
                    </a>

                    <a
                      href={twitterShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center rounded border border-[#E5DFD2] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#0B1D3A] transition-colors hover:border-[#B8860B] hover:bg-white"
                    >
                      X
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
