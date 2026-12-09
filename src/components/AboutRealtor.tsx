import { Check, MapPin, User } from 'lucide-react';
import { useState } from 'react';
import { SiteSettings } from '../types/realEstate';

interface AboutRealtorProps {
  settings: SiteSettings;
}

export function AboutRealtor({ settings }: AboutRealtorProps) {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section id="about" className="border-b border-[#E5DFD2] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Realtor Portrait Column */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-lg border border-[#E5DFD2] bg-[#F3EFE6]">
              {settings.realtorPhoto && !photoError ? (
                <img
                  src={settings.realtorPhoto}
                  alt={`${settings.realtorName}, ${settings.businessName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center p-8 text-center">
                  <User className="h-16 w-16 text-[#0B1D3A]/30" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl font-semibold text-[#0B1D3A]">
                    {settings.realtorName}
                  </p>
                  <p className="mt-1 text-sm text-[#4B5563]">{settings.businessName}</p>
                </div>
              )}

              <div className="border-t border-[#E5DFD2] bg-[#FAF8F4] px-6 py-4 lg:absolute lg:right-4 lg:bottom-4 lg:left-4 lg:rounded-md lg:border">
                <p className="font-display text-lg font-semibold text-[#0B1D3A]">
                  {settings.realtorName}
                </p>
                <p className="text-sm text-[#4B5563]">
                  Principal Advisor · {settings.businessName}
                </p>
              </div>
            </div>
          </div>

          {/* Realtor Biography & Values Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-[#9A6E09] uppercase">
              About The Realtor
            </p>

            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1D3A] sm:text-4xl">
              {settings.aboutHeading}
            </h2>

            <p className="mt-5 text-base leading-relaxed font-medium text-[#1F2937]">
              {settings.aboutIntroduction}
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              {settings.biography}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#E5DFD2] pt-8 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 font-sans text-sm font-semibold tracking-wide text-[#0B1D3A] uppercase">
                  <MapPin className="h-4 w-4 text-[#9A6E09]" aria-hidden="true" />
                  <span>Areas of Operation</span>
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#374151]">
                  {settings.areasOfOperation.map((area) => (
                    <li key={area} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B8860B]" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-sans text-sm font-semibold tracking-wide text-[#0B1D3A] uppercase">
                  Professional Values
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#374151]">
                  {settings.professionalValues.map((value) => (
                    <li key={value} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6E09]"
                        aria-hidden="true"
                      />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
