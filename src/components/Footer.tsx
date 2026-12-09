import { SiteSettings } from '../types/realEstate';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    settings.businessName
  );

  const socialEntries = [
    { label: 'Instagram', url: settings.socialLinks.instagram },
    { label: 'Facebook', url: settings.socialLinks.facebook },
    { label: 'TikTok', url: settings.socialLinks.tiktok },
    { label: 'LinkedIn', url: settings.socialLinks.linkedin },
    { label: 'X', url: settings.socialLinks.twitter },
  ].filter((item): item is { label: string; url: string } => Boolean(item.url));

  return (
    <footer className="border-t border-[#1E355E] bg-[#061124] text-[#D1D5DB]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-semibold text-[#FAF8F4]">
              {settings.businessName}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
              {settings.tagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#D4A638] uppercase">
              Direct Contact
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF8F4]"
                >
                  WhatsApp: {settings.whatsappNumber}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${settings.telephone.replace(/[^\d+]/g, '')}`}
                  className="hover:text-[#FAF8F4]"
                >
                  Tel: {settings.telephone}
                </a>
              </li>
              <li>
                <a href={`mailto:${settings.email}`} className="hover:text-[#FAF8F4]">
                  {settings.email}
                </a>
              </li>
              {settings.officeAddress && (
                <li className="text-[#9CA3AF]">{settings.officeAddress}</li>
              )}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#D4A638] uppercase">
              Navigation & Links
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-[#FAF8F4]">
                  Home
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-[#FAF8F4]">
                  Properties
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FAF8F4]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FAF8F4]">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FAF8F4]">
                  Contact
                </a>
              </li>
            </ul>

            {socialEntries.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#9CA3AF]">
                {socialEntries.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4A638]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-[#1E355E] pt-8 text-xs leading-relaxed text-[#9CA3AF]">
          <p>{settings.availabilityDisclaimer}</p>
          <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <p>
              &copy; {year} {settings.businessName}. All rights reserved.
            </p>
            <a
              href="/admin/"
              className="text-[#9CA3AF] underline decoration-[#1E355E] underline-offset-4 hover:text-[#D4A638]"
            >
              Owner Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
