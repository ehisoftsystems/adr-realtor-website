import {
  Building,
  Building2,
  CalendarClock,
  Home,
  KeyRound,
  MapPin,
} from 'lucide-react';
import { PropertyListing } from '../types/realEstate';

export interface CategorySelection {
  label: string;
  subtitle: string;
  filterType: 'transaction' | 'category';
  value: string;
}

interface CategoryShowcaseProps {
  properties: PropertyListing[];
  onSelectCategory: (selection: CategorySelection) => void;
}

const CATEGORIES: Array<
  CategorySelection & {
    icon: typeof Home;
  }
> = [
  {
    label: 'For Sale',
    subtitle: 'Residential & investment acquisitions',
    filterType: 'transaction',
    value: 'For Sale',
    icon: Home,
  },
  {
    label: 'For Rent',
    subtitle: 'Long-term houses & apartments',
    filterType: 'transaction',
    value: 'For Rent',
    icon: KeyRound,
  },
  {
    label: 'For Lease',
    subtitle: 'Corporate & commercial tenancies',
    filterType: 'transaction',
    value: 'For Lease',
    icon: Building,
  },
  {
    label: 'Land',
    subtitle: 'Titled residential & development plots',
    filterType: 'category',
    value: 'Land',
    icon: MapPin,
  },
  {
    label: 'Commercial Properties',
    subtitle: 'Offices, retail suites & plazas',
    filterType: 'category',
    value: 'Commercial Properties',
    icon: Building2,
  },
  {
    label: 'Short-let',
    subtitle: 'Furnished executive & holiday stays',
    filterType: 'transaction',
    value: 'Short-let',
    icon: CalendarClock,
  },
];

export function CategoryShowcase({
  properties,
  onSelectCategory,
}: CategoryShowcaseProps) {
  const getCount = (item: CategorySelection) =>
    properties.filter((property) =>
      item.filterType === 'transaction'
        ? property.transactionType === item.value
        : property.category === item.value
    ).length;

  return (
    <section
      aria-label="Property Categories"
      className="border-b border-[#E5DFD2] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#9A6E09] uppercase">
              Portfolio Categories
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1D3A] sm:text-3xl">
              Browse by Property Type
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4B5563]">
            Select any category below to filter available listings immediately.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((item) => {
            const Icon = item.icon;
            const count = getCount(item);

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectCategory(item)}
                className="group flex items-start justify-between gap-4 rounded-lg border border-[#E5DFD2] bg-[#FAF8F4] p-5 text-left transition-all duration-150 hover:border-[#B8860B] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E5DFD2] bg-white text-[#0B1D3A] transition-colors duration-150 group-hover:border-[#B8860B] group-hover:bg-[#0B1D3A] group-hover:text-[#D4A638]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#0B1D3A]">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-sm text-[#4B5563]">{item.subtitle}</p>
                  </div>
                </div>

                <span className="shrink-0 font-mono text-xs font-medium text-[#4B5563] tabular-nums">
                  {count} {count === 1 ? 'listing' : 'listings'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
