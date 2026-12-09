import { MessageCircle } from 'lucide-react';
import { SiteSettings } from '../types/realEstate';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface WhyChooseUsProps {
  settings: SiteSettings;
}

export function WhyChooseUs({ settings }: WhyChooseUsProps) {
  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    settings.businessName
  );

  return (
    <section className="bg-[#0B1D3A] py-16 text-[#FAF8F4] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1E355E] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#D4A638] uppercase">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#FAF8F4] sm:text-4xl">
              Built on Clear Communication and Personal Accountability
            </h2>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#D4A638] px-5 py-2.5 text-sm font-semibold text-[#061124] transition-colors duration-150 hover:bg-[#E0B64C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Speak With {settings.realtorName}</span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {settings.whyChooseUs.map((point, index) => (
            <div
              key={point.title}
              className="rounded-lg border border-[#1E355E] bg-[#061124]/60 p-6"
            >
              <span className="font-mono text-xs text-[#D4A638] tabular-nums">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#FAF8F4]">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
