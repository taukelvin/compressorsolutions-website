import { ArrowRight, Check } from 'lucide-react';
import { ConfirmedBrandsBand } from '../components/ConfirmedBrandsBand';
import { IndustrialImage } from '../components/IndustrialImage';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { getWhatsAppHref } from '../data/siteConfig';

export function ServicesPage() {
  const { config, setPreselectedService } = useSiteConfig();
  const { navigate } = useRouter();

  const handleBookService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigate('/contact', 'enquiry-form');
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#081B33] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#CBD6E4]">
              {config.company.legalName} &middot; {config.company.positioning}
            </p>
            <div className="mt-3 h-0.5 w-14 bg-[#C81E3A]" aria-hidden="true" />
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Screw Compressor Services
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#CBD6E4]">
              Industrial rotary screw compressor installation and commissioning, preventative maintenance, fault diagnosis, component repair and replacement, complete overhauls, and compressed-air system design. {config.contact.serviceCoverage}
            </p>
          </div>

          {/* Quick Jump Anchors */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-[#14375E] pt-6">
            {config.services.map((s) => (
              <a
                key={s.id}
                href={`#${s.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(s.slug);
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex min-h-[38px] items-center rounded-md border border-[#245282] bg-[#0D345E]/70 px-3.5 py-1.5 text-xs font-medium text-[#CBD6E4] transition-colors hover:border-[#5D8EC4] hover:text-white"
              >
                {s.number}. {s.title}
              </a>
            ))}
            <a
              href="#spare-parts-consumables"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('spare-parts-consumables');
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex min-h-[38px] items-center rounded-md border border-[#245282] bg-[#0D345E]/70 px-3.5 py-1.5 text-xs font-medium text-[#CBD6E4] transition-colors hover:border-[#5D8EC4] hover:text-white"
            >
              Spare Parts &amp; Consumables
            </a>
          </div>
        </div>
      </section>

      <ConfirmedBrandsBand variant="tinted" />

      {/* Individual Service Sections */}
      <section className="divide-y divide-[#E2E9F2] bg-white">
        {config.services.map((service, index) => {
          const imageFirst = index % 2 === 1;
          return (
            <div key={service.id} id={service.slug} className="scroll-mt-24 py-14 lg:py-16">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={`lg:col-span-5 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="h-full overflow-hidden rounded-lg border border-[#CBD6E4]">
                      <IndustrialImage
                        src={service.image}
                        alt={service.imageAlt}
                        aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[280px]"
                        priority={index === 0}
                      />
                    </div>
                  </div>

                  <div
                    className={`flex flex-col justify-center lg:col-span-7 ${
                      imageFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#C81E3A]">
                      Service {service.number}
                    </p>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#081B33] sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#47586E]">
                      {service.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#E2E9F2] pt-5">
                      {service.scopePoints.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-[#162336]">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0D345E]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleBookService(service.title)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C81E3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A5162E]"
                      >
                        <span>Request Service</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <a
                        href={getWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#CBD6E4] bg-white px-4 py-2.5 text-sm font-medium text-[#081B33] transition-colors hover:border-[#25D366] hover:bg-[#F4F7FB]"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                        <span>WhatsApp Enquiry</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Component Repair & Replacement + Dedicated Spare Parts & Consumables Section */}
      <section
        id="spare-parts-consumables"
        className="scroll-mt-24 border-t border-[#E2E9F2] bg-[#F4F7FB] py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Component Repair & Replacement */}
            <div className="rounded-lg border border-[#CBD6E4] bg-white p-6 sm:p-8 lg:col-span-5">
              <p className="text-xs font-semibold text-[#C81E3A]">Component Scope</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#081B33]">
                Component Repair &amp; Replacement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#47586E]">
                Targeted inspection, repair, and replacement of critical rotary screw compressor components during breakdown call-outs and scheduled overhauls.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#E2E9F2] pt-5 sm:grid-cols-2">
                {config.componentRepairItems.map((component) => (
                  <li
                    key={component}
                    className="flex items-center gap-2.5 rounded-md border border-[#E2E9F2] bg-[#F4F7FB] px-3.5 py-2.5 text-sm font-medium text-[#081B33]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#0D345E]" aria-hidden="true" />
                    <span>{component}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dedicated Spare Parts & Consumables */}
            <div className="flex flex-col justify-between rounded-lg border border-[#CBD6E4] bg-white p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold text-[#0D345E]">Parts &amp; Lubricants Supply</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#081B33] sm:text-3xl">
                  {config.spareParts.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#47586E]">
                  {config.spareParts.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E2E9F2] pt-5">
                  {config.spareParts.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#162336]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D345E]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs text-[#47586E]">{config.spareParts.note}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2E9F2] pt-5">
                <button
                  type="button"
                  onClick={() => handleBookService('Compressor spare parts and consumables')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C81E3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A5162E]"
                >
                  <span>Enquire About Spare Parts &amp; Oils</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#CBD6E4] bg-white px-4 py-2.5 text-sm font-medium text-[#081B33] transition-colors hover:border-[#25D366] hover:bg-[#F4F7FB]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
