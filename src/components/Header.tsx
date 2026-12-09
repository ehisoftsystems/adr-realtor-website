import { Menu, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { SiteSettings } from '../types/realEstate';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface HeaderProps {
  settings: SiteSettings;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ settings }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    settings.businessName
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DFD2] bg-[#FAF8F4]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark + single-line name */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[#0B1D3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8860B]"
        >
          {settings.logo ? (
            <img
              src={settings.logo}
              alt={settings.businessName}
              referrerPolicy="no-referrer"
              className="h-8 w-8 object-contain"
            />
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              className="h-8 w-8 shrink-0 text-[#0B1D3A]"
              fill="none"
            >
              <rect
                x="1"
                y="1"
                width="30"
                height="30"
                rx="4"
                stroke="#B8860B"
                strokeWidth="1.5"
              />
              <path
                d="M7 15.5L16 8L25 15.5V24H19V18H13V24H7V15.5Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <span className="font-display text-lg font-semibold tracking-tight sm:text-xl">
            {settings.businessName}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 text-sm font-medium text-[#374151] transition-colors duration-150 hover:border-[#B8860B] hover:text-[#0B1D3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8860B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary WhatsApp CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#0B1D3A] px-4 py-2 text-sm font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#132C54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 text-[#D4A638]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E5DFD2] bg-white text-[#0B1D3A] transition-colors hover:bg-[#F3EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-[#E5DFD2] bg-[#FAF8F4] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#1F2937] transition-colors hover:bg-[#F3EFE6] hover:text-[#0B1D3A]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0B1D3A] px-4 py-2.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132C54]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4A638]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
