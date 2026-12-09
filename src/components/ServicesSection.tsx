import { SiteSettings } from '../types/realEstate';

interface ServicesSectionProps {
  settings: SiteSettings;
}

export function ServicesSection({ settings }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-[#E5DFD2] bg-[#FAF8F4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#9A6E09] uppercase">
            Services
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1D3A] sm:text-4xl">
            Dedicated Guidance Across Every Property Transaction
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Practical advisory tailored for homebuyers, tenants, landlords, corporate
            occupiers, and land investors.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {settings.services.map((service, index) => {
            const indexLabel = String(index + 1).padStart(2, '0');
            return (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-lg border border-[#E5DFD2] bg-white p-7 transition-colors duration-150 hover:border-[#B8860B]"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-[#9A6E09] tabular-nums">
                    {indexLabel}.
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#0B1D3A]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
