import { ArrowRight, Building2, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { SiteSettings } from '../types/realEstate';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface HeroProps {
  settings: SiteSettings;
}

export function Hero({ settings }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    settings.businessName
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#061124] text-[#FAF8F4]"
    >
      {/* Background Architectural Photograph + Contrast Scrim */}
      <div className="absolute inset-0">
        {settings.heroImage && !imageError ? (
          <img
            src={settings.heroImage}
            alt={`${settings.businessName} featured luxury architectural residence`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#061124] via-[#0B1D3A] to-[#132C54]">
            <Building2 className="h-24 w-24 text-[#D4A638]/20" aria-hidden="true" />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061124]/92 via-[#0B1D3A]/75 to-[#061124]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061124]/80 via-transparent to-[#061124]/30"
        />
      </div>

      {/* Hero Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-[#D4A638]">
            {settings.businessName} · {settings.tagline}
          </p>

          <h1
            className="mt-4 font-display font-semibold tracking-tight text-[#FAF8F4]"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)', lineHeight: 1.12 }}
          >
            {settings.heroHeadline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E5E7EB] sm:text-lg">
            {settings.heroIntroduction}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#properties"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#D4A638] px-6 py-3 text-sm font-semibold text-[#061124] transition-colors duration-150 hover:bg-[#E0B64C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
            >
              <span>Explore Properties</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#FAF8F4]/40 bg-[#061124]/50 px-6 py-3 text-sm font-semibold text-[#FAF8F4] backdrop-blur-sm transition-colors duration-150 hover:border-[#D4A638] hover:bg-[#0B1D3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A638]"
            >
              <MessageCircle className="h-4 w-4 text-[#D4A638]" aria-hidden="true" />
              <span>Contact Us on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
