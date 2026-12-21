import { Mail, MapPin, Phone } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from '../components/SocialIcons';
import { useSiteConfig } from '../context/SiteConfigContext';
import { getWhatsAppHref } from '../data/siteConfig';

function renderSocialIcon(platform: 'linkedin' | 'facebook' | 'instagram') {
  switch (platform) {
    case 'linkedin':
      return <LinkedInIcon className="h-5 w-5" />;
    case 'facebook':
      return <FacebookIcon className="h-5 w-5" />;
    case 'instagram':
      return <InstagramIcon className="h-5 w-5" />;
  }
}

export function ContactPage() {
  const { config } = useSiteConfig();

  return (
    <div>
      {/* Banner */}
      <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0877C9]">
              {config.company.legalName} &middot; {config.company.positioning}
            </p>
            <div className="mt-3 h-1 w-14 bg-[#FFC857]" aria-hidden="true" />
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#17343B] sm:text-5xl">
              Contact Us &amp; Request a Quotation
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3D5760]">
              Contact {config.company.legalName} in {config.contact.location} for rotary screw compressor servicing, installation and commissioning, preventative maintenance, fault diagnosis, component replacement, overhauls, compressed-air system design, and spare parts. {config.contact.serviceCoverage}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="bg-[#F4F9FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Direct Contact Details & WhatsApp */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-[#B9D2EA] border-t-4 border-t-[#0877C9] bg-white p-6 sm:p-7">
                <h2 className="text-lg font-bold text-[#0877C9]">
                  Direct Service Contacts
                </h2>
                <p className="mt-1 text-xs text-[#3D5760]">
                  {config.company.legalName} &middot; {config.company.tagline}
                </p>

                <div className="mt-6 space-y-5 border-t border-[#D6E5F3] pt-5">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0877C9]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#3D5760]">Telephone</p>
                      <a
                        href={config.contact.telephoneHref}
                        className="text-sm font-semibold text-[#0877C9] underline-offset-2 hover:text-[#075A96] hover:underline"
                      >
                        {config.contact.telephoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <WhatsAppIcon className="mt-0.5 h-5 w-5" />
                    <div>
                      <p className="text-xs font-medium text-[#3D5760]">WhatsApp</p>
                      <a
                        href={getWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#17343B] underline-offset-2 hover:text-[#169C46] hover:underline"
                      >
                        {config.contact.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0877C9]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#3D5760]">Email Address</p>
                      <a
                        href={`mailto:${config.contact.email}`}
                        className="text-sm font-semibold text-[#0877C9] underline-offset-2 hover:text-[#075A96] hover:underline"
                      >
                        {config.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0877C9]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#3D5760]">Location &amp; Service Coverage</p>
                      <p className="text-sm font-semibold text-[#17343B]">
                        {config.contact.location}
                      </p>
                      <p className="mt-0.5 text-xs text-[#3D5760]">
                        {config.contact.serviceCoverage}
                      </p>
                    </div>
                  </div>

                  {config.socialLinks.length > 0 && (
                    <div className="border-t border-[#D6E5F3] pt-4">
                      <p className="text-xs font-medium text-[#3D5760]">Social Media</p>
                      <div className="mt-2.5 flex flex-wrap gap-3">
                        {config.socialLinks.map((social) => (
                          <a
                            key={social.url}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-medium text-[#17343B] hover:text-[#0877C9]"
                          >
                            {renderSocialIcon(social.platform)}
                            <span>{social.label}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#D6E5F3] pt-5">
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-md border border-[#B9D2EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#17343B] transition-colors hover:border-[#25D366] hover:bg-[#F4F9FF]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Message on WhatsApp ({config.contact.whatsappDisplay})</span>
                  </a>
                  <a
                    href={config.contact.telephoneHref}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#FFC857] px-4 py-2.5 text-sm font-semibold text-[#17343B] transition-colors hover:bg-[#EBB23E] active:bg-[#D99E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call {config.contact.telephoneDisplay}</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right: Operational Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
