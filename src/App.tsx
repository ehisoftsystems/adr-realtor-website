import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutRealtor } from './components/AboutRealtor';
import { CategorySelection, CategoryShowcase } from './components/CategoryShowcase';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PropertyCatalogue, PropertyFilterState } from './components/PropertyCatalogue';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { PropertyListing } from './types/realEstate';
import { getPublicProperties, getSiteSettings } from './utils/contentLoader';

export default function App() {
  const settings = useMemo(() => getSiteSettings(), []);
  const properties = useMemo(() => getPublicProperties(), []);

  const [filters, setFilters] = useState<PropertyFilterState>({
    search: '',
    transactionType: 'All',
    category: 'All',
    location: 'All',
  });

  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(
    null
  );

  // Sync deep-link ?property=RE001 on initial load and browser back/forward
  const syncPropertyFromUrl = useCallback(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('property');
    if (ref) {
      const match = properties.find(
        (item) => item.reference.toLowerCase() === ref.toLowerCase()
      );
      setSelectedProperty(match || null);
    } else {
      setSelectedProperty(null);
    }
  }, [properties]);

  useEffect(() => {
    syncPropertyFromUrl();
    window.addEventListener('popstate', syncPropertyFromUrl);
    return () => window.removeEventListener('popstate', syncPropertyFromUrl);
  }, [syncPropertyFromUrl]);

  // Keep page title descriptive when inspecting a specific property
  useEffect(() => {
    if (selectedProperty) {
      document.title = `${selectedProperty.title} (${selectedProperty.reference}) – ${settings.businessName}`;
    } else {
      document.title = settings.seoTitle || settings.businessName;
    }
  }, [selectedProperty, settings.businessName, settings.seoTitle]);

  const handleOpenProperty = (property: PropertyListing) => {
    setSelectedProperty(property);
    const url = new URL(window.location.href);
    url.searchParams.set('property', property.reference);
    window.history.pushState({}, '', url.toString());
  };

  const handleCloseProperty = () => {
    setSelectedProperty(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('property');
    window.history.pushState({}, '', url.toString());
  };

  const handleSelectCategory = (selection: CategorySelection) => {
    setFilters({
      search: '',
      transactionType: selection.filterType === 'transaction' ? selection.value : 'All',
      category: selection.filterType === 'category' ? selection.value : 'All',
      location: 'All',
    });

    const target = document.getElementById('properties');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1F2937]">
      <Header settings={settings} />

      <main>
        <Hero settings={settings} />
        <CategoryShowcase
          properties={properties}
          onSelectCategory={handleSelectCategory}
        />
        <PropertyCatalogue
          properties={properties}
          filters={filters}
          onFiltersChange={setFilters}
          whatsappNumber={settings.whatsappNumber}
          onSelectProperty={handleOpenProperty}
        />
        <AboutRealtor settings={settings} />
        <ServicesSection settings={settings} />
        <WhyChooseUs settings={settings} />
        <ContactSection settings={settings} />
      </main>

      <Footer settings={settings} />

      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          settings={settings}
          onClose={handleCloseProperty}
        />
      )}
    </div>
  );
}
