import { ArrowRight, Check, MapPin } from 'lucide-react';
import { IndustrialImage } from '../components/IndustrialImage';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { getWhatsAppHref, IMAGES } from '../data/siteConfig';

export function AboutPage() {
  const { config, setPreselectedService } = useSiteConfig();
  const { navigate } = useRouter();

  return (
    <div>
      {/* Page Banner */}
      <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0877C9]">
              About {config.company.legalName} &middot; {config.company.positioning}
            </p>
            <div className="mt-3 h-1 w-14 bg-[#FFC857]" aria-hidden="true" />
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#17343B] sm:text-5xl">
              {config.company.legalName}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3D5760]">
              {config.company.introSummary}
            </p>
          </div>
        </div>
      </section>

      {/* Dedicated Section: Technical Expertise & Leadership */}
      <section className="border-b border-[#D6E5F3] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0877C9]">Engineering Capability</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0877C9] sm:text-4xl">
              Technical Expertise &amp; Leadership
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-lg border border-[#B9D2EA]">
                <IndustrialImage
                  src={IMAGES.overhaulBench}
                  alt="Rotary screw compressor airend housing, helical rotors, and calibrated engineering tools"
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[280px]"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <h3 className="text-2xl font-bold tracking-tight text-[#17343B]">
                {config.technicalLead.name}
              </h3>
              <p className="mt-1 text-base font-semibold text-[#0877C9]">
                {config.technicalLead.title}
              </p>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#3D5760]">
                {config.technicalLead.biographyParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-[#D6E5F3] pt-5">
                {config.technicalLead.experienceHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#17343B]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0877C9]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {config.technicalLead.qualificationsAndTraining.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-lg border border-[#B9D2EA] border-t-2 border-t-[#35BDB0] bg-[#F4F9FF] p-6"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h4 className="mt-2 text-lg font-bold text-[#17343B]">{item.label}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3D5760]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Service Focus & Bulawayo Service Desk */}
      <section className="bg-[#F4F9FF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-[#B9D2EA] bg-white p-6 sm:p-8 lg:col-span-7">
              <h2 className="text-xl font-bold text-[#0877C9]">
                Company Engineering Focus
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3D5760]">
                {config.company.legalName} operates from {config.contact.location} with a clear engineering mandate: {config.company.tagline}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-[#D6E5F3] pt-5">
                {config.services.map((service) => (
                  <li key={service.id} className="flex items-start gap-2.5 text-sm text-[#17343B]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0877C9]"
                      aria-hidden="true"
                    />
                    <span>{service.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-[#B9D2EA] border-t-4 border-t-[#0877C9] bg-[#E8F3FC] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-[#0877C9]">Bulawayo Service Desk</p>
                <h2 className="mt-2 text-2xl font-bold text-[#0877C9]">
                  Request Screw Compressor Support
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#3D5760]">
                  Discuss scheduled screw compressor servicing, fault diagnosis, breakdown repairs, or overhaul requirements for your plant.
                </p>
                <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#17343B]">
                  <MapPin className="h-4 w-4 text-[#0877C9]" aria-hidden="true" />
                  <span>
                    {config.contact.location} &middot; {config.contact.serviceCoverage}
                  </span>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPreselectedService('General Quotation / Assessment');
                    navigate('/contact', 'enquiry-form');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#17343B] transition-colors hover:border-[#25D366] hover:bg-[#F4F9FF]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
