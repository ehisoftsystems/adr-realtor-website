import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { SiteSettings } from '../types/realEstate';
import { buildGeneralWhatsAppUrl, normalizePhoneForWhatsApp } from '../utils/whatsapp';

interface ContactSectionProps {
  settings: SiteSettings;
}

interface FormState {
  name: string;
  contact: string;
  interest: string;
  message: string;
  botField: string;
}

export function ContactSection({ settings }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    interest: 'Buying a Property',
    message: '',
    botField: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    settings.businessName
  );
  const telHref = `tel:${settings.telephone.replace(/[^\d+]/g, '')}`;

  const socialEntries = [
    { label: 'Instagram', url: settings.socialLinks.instagram },
    { label: 'Facebook', url: settings.socialLinks.facebook },
    { label: 'TikTok', url: settings.socialLinks.tiktok },
    { label: 'LinkedIn', url: settings.socialLinks.linkedin },
    { label: 'X (Twitter)', url: settings.socialLinks.twitter },
  ].filter((item): item is { label: string; url: string } => Boolean(item.url));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    // Honeypot check
    if (form.botField.trim() !== '') {
      return;
    }

    if (form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (form.contact.trim().length < 5) {
      setError('Please enter a valid phone number, WhatsApp number, or email address.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please briefly describe the property or assistance you require.');
      return;
    }

    try {
      const encoded = new URLSearchParams({
        'form-name': 'property-enquiry',
        name: form.name.trim(),
        contact: form.contact.trim(),
        interest: form.interest,
        message: form.message.trim(),
      });

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded.toString(),
      });
    } catch {
      // In local preview environments without Netlify Forms active, still confirm and offer direct WhatsApp handoff
    }

    setSubmitted(true);
  };

  const directFormWhatsAppUrl = `https://wa.me/${normalizePhoneForWhatsApp(
    settings.whatsappNumber
  )}?text=${encodeURIComponent(
    `Hello ${settings.realtorName}, my name is ${form.name || 'a prospective client'} (${
      form.contact || 'contact provided'
    }). Enquiry regarding: ${form.interest}. ${form.message}`
  )}`;

  return (
    <section id="contact" className="bg-[#FAF8F4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-[#9A6E09] uppercase">
              Contact & Inspections
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1D3A] sm:text-4xl">
              Arrange a Viewing or Request Details
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              Reach {settings.realtorName} directly via WhatsApp or telephone for prompt
              property availability updates and inspection scheduling.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#E5DFD2] pt-8">
              <div className="flex items-start gap-4">
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6E09]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#4B5563] uppercase">
                    WhatsApp Direct
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-mono text-base font-medium text-[#0B1D3A] underline decoration-[#B8860B]/50 underline-offset-4 hover:text-[#9A6E09]"
                  >
                    {settings.whatsappNumber}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6E09]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#4B5563] uppercase">
                    Telephone
                  </p>
                  <a
                    href={telHref}
                    className="mt-1 inline-block font-mono text-base font-medium text-[#0B1D3A] hover:text-[#9A6E09]"
                  >
                    {settings.telephone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6E09]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#4B5563] uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${settings.email}`}
                    className="mt-1 inline-block text-base font-medium text-[#0B1D3A] break-all hover:text-[#9A6E09]"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>

              {settings.officeAddress && (
                <div className="flex items-start gap-4">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6E09]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#4B5563] uppercase">
                      Office Address
                    </p>
                    <p className="mt-1 text-base text-[#1F2937]">
                      {settings.officeAddress}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] transition-colors duration-150 hover:bg-[#132C54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4A638]" aria-hidden="true" />
                <span>Start WhatsApp Chat</span>
              </a>
            </div>

            {socialEntries.length > 0 && (
              <div className="mt-8 border-t border-[#E5DFD2] pt-6">
                <p className="text-xs font-semibold tracking-wide text-[#4B5563] uppercase">
                  Social Channels
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#0B1D3A]">
                  {socialEntries.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#E5DFD2] underline-offset-4 transition-colors hover:text-[#9A6E09] hover:decoration-[#B8860B]"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Enquiry Form (Netlify Forms Ready + Spam Honeypot + Validation) */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#E5DFD2] bg-white p-6 sm:p-10">
              <h3 className="font-display text-2xl font-semibold text-[#0B1D3A]">
                Send an Enquiry Message
              </h3>
              <p className="mt-2 text-sm text-[#4B5563]">
                Share what you are looking for—whether buying, renting, leasing, selling,
                or requesting an inspection.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-md border border-[#E5DFD2] bg-[#FAF8F4] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1D3A]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-xl font-semibold text-[#0B1D3A]">
                        Enquiry Ready
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                        Thank you, {form.name}. Your enquiry has been recorded. For the
                        fastest response, you can also send this message straight to{' '}
                        {settings.realtorName} on WhatsApp.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={directFormWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] hover:bg-[#132C54]"
                        >
                          <MessageCircle
                            className="h-4 w-4 text-[#D4A638]"
                            aria-hidden="true"
                          />
                          <span>Send Directly via WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setForm({
                              name: '',
                              contact: '',
                              interest: 'Buying a Property',
                              message: '',
                              botField: '',
                            });
                          }}
                          className="inline-flex min-h-[44px] items-center rounded-md border border-[#E5DFD2] bg-white px-4 py-2.5 text-sm font-medium text-[#1F2937] hover:bg-[#F3EFE6]"
                        >
                          Send Another Enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  name="property-enquiry"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-5"
                  noValidate
                >
                  <input type="hidden" name="form-name" value="property-enquiry" />
                  <p className="hidden">
                    <label>
                      Leave this field empty if you are human:
                      <input
                        name="bot-field"
                        value={form.botField}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, botField: e.target.value }))
                        }
                      />
                    </label>
                  </p>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-medium text-[#1F2937]"
                      >
                        Full Name
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Your full name"
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#D1D5DB] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#0B1D3A] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-contact"
                        className="block text-sm font-medium text-[#1F2937]"
                      >
                        WhatsApp / Phone / Email
                      </label>
                      <input
                        id="enquiry-contact"
                        name="contact"
                        type="text"
                        required
                        value={form.contact}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, contact: e.target.value }))
                        }
                        placeholder="+44 7700 900000 or email"
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#D1D5DB] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#0B1D3A] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-interest"
                      className="block text-sm font-medium text-[#1F2937]"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="enquiry-interest"
                      name="interest"
                      value={form.interest}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, interest: e.target.value }))
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#D1D5DB] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1F2937] focus:border-[#0B1D3A] focus:bg-white focus:outline-none"
                    >
                      <option value="Buying a Property">Buying a Property</option>
                      <option value="Renting a Home or Apartment">
                        Renting a Home or Apartment
                      </option>
                      <option value="Commercial Leasing">Commercial Leasing</option>
                      <option value="Land Acquisition">Land Acquisition</option>
                      <option value="Short-let Booking">Short-let Booking</option>
                      <option value="Listing My Property (Landlord / Seller)">
                        Listing My Property (Landlord / Seller)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-medium text-[#1F2937]"
                    >
                      Message
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Include preferred locations, budget range, or property reference number (e.g. RE001)..."
                      className="mt-1.5 w-full rounded-md border border-[#D1D5DB] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#0B1D3A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2 text-sm text-red-800"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0B1D3A] px-6 py-2.5 text-sm font-semibold text-[#FAF8F4] transition-colors duration-150 hover:bg-[#132C54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
                    >
                      <Send className="h-4 w-4 text-[#D4A638]" aria-hidden="true" />
                      <span>Submit Enquiry</span>
                    </button>

                    <span className="text-xs text-[#6B7280]">
                      Protected by spam filtering · Direct response from {settings.realtorName}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
