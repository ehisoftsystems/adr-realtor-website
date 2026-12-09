import { RotateCcw, Search } from 'lucide-react';
import { PropertyListing } from '../types/realEstate';
import { PropertyCard } from './PropertyCard';

export interface PropertyFilterState {
  search: string;
  transactionType: string;
  category: string;
  location: string;
}

interface PropertyCatalogueProps {
  properties: PropertyListing[];
  filters: PropertyFilterState;
  onFiltersChange: (next: PropertyFilterState) => void;
  whatsappNumber: string;
  onSelectProperty: (property: PropertyListing) => void;
}

const TRANSACTION_OPTIONS = ['All', 'For Sale', 'For Rent', 'For Lease', 'Short-let'];
const CATEGORY_OPTIONS = [
  'All',
  'Houses for Sale',
  'Houses for Rent',
  'Apartments for Rent',
  'Land',
  'Commercial Properties',
  'Short-let',
  'Other Assets',
];

export function PropertyCatalogue({
  properties,
  filters,
  onFiltersChange,
  whatsappNumber,
  onSelectProperty,
}: PropertyCatalogueProps) {
  const uniqueLocations = Array.from(
    new Set(
      properties
        .map((p) => p.city || p.state || p.location)
        .filter((val): val is string => Boolean(val))
    )
  ).sort((a, b) => a.localeCompare(b));

  const filteredProperties = properties.filter((property) => {
    if (
      filters.transactionType !== 'All' &&
      property.transactionType !== filters.transactionType
    ) {
      return false;
    }

    if (filters.category !== 'All' && property.category !== filters.category) {
      return false;
    }

    if (filters.location !== 'All') {
      const locationTarget = `${property.city} ${property.state} ${property.location}`;
      if (!locationTarget.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
    }

    if (filters.search.trim() !== '') {
      const q = filters.search.trim().toLowerCase();
      const haystack = [
        property.reference,
        property.title,
        property.location,
        property.city,
        property.state,
        property.country,
        property.category,
        property.transactionType,
        property.shortDescription,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(q)) {
        return false;
      }
    }

    return true;
  });

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.transactionType !== 'All' ||
    filters.category !== 'All' ||
    filters.location !== 'All';

  const resetFilters = () => {
    onFiltersChange({
      search: '',
      transactionType: 'All',
      category: 'All',
      location: 'All',
    });
  };

  return (
    <section
      id="properties"
      className="border-b border-[#E5DFD2] bg-[#FAF8F4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#9A6E09] uppercase">
              Property Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1D3A] sm:text-4xl">
              Current Property Listings
            </h2>
          </div>

          <p className="font-mono text-xs text-[#4B5563] tabular-nums">
            Showing {filteredProperties.length} of {properties.length} active{' '}
            {properties.length === 1 ? 'listing' : 'listings'}
          </p>
        </div>

        {/* Interactive Filter Bar & Search Facility */}
        <div className="mt-8 rounded-lg border border-[#E5DFD2] bg-white p-4 sm:p-5">
          {/* Quick Transaction Type Segmented Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F3EFE6] pb-4">
            <div
              role="group"
              aria-label="Filter by Transaction Type"
              className="flex flex-wrap items-center gap-1.5 rounded-md bg-[#F3EFE6] p-1"
            >
              {TRANSACTION_OPTIONS.map((option) => {
                const isActive = filters.transactionType === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      onFiltersChange({ ...filters, transactionType: option })
                    }
                    className={`min-h-[36px] shrink-0 whitespace-nowrap rounded px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B] ${
                      isActive
                        ? 'bg-[#0B1D3A] text-[#FAF8F4]'
                        : 'text-[#374151] hover:text-[#0B1D3A]'
                    }`}
                  >
                    {option === 'All' ? 'All Transactions' : option}
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E5DFD2] bg-white px-3 py-1.5 text-xs font-medium text-[#374151] transition-colors hover:bg-[#F3EFE6] hover:text-[#0B1D3A]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>

          {/* Search, Category & Location Dropdowns */}
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <label htmlFor="property-search" className="sr-only">
                Search properties by keyword, location, or reference number
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                aria-hidden="true"
              />
              <input
                id="property-search"
                type="search"
                value={filters.search}
                onChange={(e) =>
                  onFiltersChange({ ...filters, search: e.target.value })
                }
                placeholder="Search by title, location, or ref (e.g. RE001)..."
                className="min-h-[44px] w-full rounded-md border border-[#D1D5DB] bg-[#FAF8F4] py-2 pr-3.5 pl-10 text-sm text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#0B1D3A] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-4">
              <label htmlFor="filter-category" className="sr-only">
                Filter by Property Category
              </label>
              <select
                id="filter-category"
                value={filters.category}
                onChange={(e) =>
                  onFiltersChange({ ...filters, category: e.target.value })
                }
                className="min-h-[44px] w-full rounded-md border border-[#D1D5DB] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1F2937] focus:border-[#0B1D3A] focus:bg-white focus:outline-none"
              >
                {CATEGORY_OPTIONS.map((category) => (
                  <option key={category} value={category}>
                    {category === 'All' ? 'All Property Categories' : category}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="filter-location" className="sr-only">
                Filter by Location
              </label>
              <select
                id="filter-location"
                value={filters.location}
                onChange={(e) =>
                  onFiltersChange({ ...filters, location: e.target.value })
                }
                className="min-h-[44px] w-full rounded-md border border-[#D1D5DB] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1F2937] focus:border-[#0B1D3A] focus:bg-white focus:outline-none"
              >
                <option value="All">All Locations</option>
                {uniqueLocations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Listings Grid or Empty State */}
        {filteredProperties.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.reference}
                property={property}
                whatsappNumber={whatsappNumber}
                onViewDetails={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-lg border border-[#E5DFD2] bg-white px-6 py-14 text-center">
            <h3 className="font-display text-2xl font-semibold text-[#0B1D3A]">
              No Matching Properties Found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#4B5563]">
              Try clearing your search term or selecting a broader category and location
              to view available properties.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] hover:bg-[#132C54]"
            >
              <RotateCcw className="h-4 w-4 text-[#D4A638]" aria-hidden="true" />
              <span>Show All Available Properties</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
