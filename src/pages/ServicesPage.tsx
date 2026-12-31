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
      <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-14 text-[#17343B] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0877C9]">
              {config.company.legalName} &middot; {config.company.positioning}
            </p>
            <div className="mt-3 h-1 w-14 rounded-xs bg-[#0877C9]" aria-hidden="true" />
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#17343B] sm:text-5xl">
              Screw Compressor Services
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3D5760]">
              Industrial rotary screw compressor installation and commissioning, preventative maintenance, fault diagnosis, component repair and replacement, complete overhauls, and compressed-air system design. {config.contact.serviceCoverage}
            </p>
          </div>

          {/* Quick Jump Anchors */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-[#D6E5F3] pt-6">
            {config.services.map((s) => (
              <a
                key={s.id}
                href={`#${s.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(s.slug);
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex min-h-[38px] items-center rounded-md border border-[#B9D2EA] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0877C9] transition-colors hover:border-[#075A96] hover:bg-[#075A96] hover:text-white"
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
              className="inline-flex min-h-[38px] items-center rounded-md border border-[#B9D2EA] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0877C9] transition-colors hover:border-[#075A96] hover:bg-[#075A96] hover:text-white"
            >
              Spare Parts &amp; Consumables
            </a>
          </div>
        </div>
      </section>

      <ConfirmedBrandsBand variant="light" />

      {/* Individual Service Sections */}
      <section className="divide-y divide-[#D6E5F3] bg-white">
        {config.services.map((service, index) => {
          const imageFirst = index % 2 === 1;
          return (
            <div
              key={service.id}
              id={service.slug}
              className={`scroll-mt-24 py-14 lg:py-16 ${index % 2 === 1 ? 'bg-[#F4F9FF]' : 'bg-white'}`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={`lg:col-span-5 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="h-full overflow-hidden rounded-lg border border-[#B9D2EA] bg-white">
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
                    <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                      Service {service.number}
                    </p>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0877C9] sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#3D5760]">
                      {service.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#D6E5F3] pt-5">
                      {service.scopePoints.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-[#17343B]">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0877C9]"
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
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62]"
                      >
                        <span>Request Service</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <a
                        href={getWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-4 py-2.5 text-sm font-medium text-[#17343B] transition-colors hover:border-[#25D366] hover:bg-[#E8F3FC]/60"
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
        className="scroll-mt-24 border-t border-[#D6E5F3] bg-[#F4F9FF] py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Component Repair & Replacement */}
            <div className="rounded-lg border border-[#B9D2EA] border-t-4 border-t-[#35BDB0] bg-white p-6 sm:p-8 lg:col-span-5">
              <p className="text-xs font-semibold text-[#0877C9]">Component Scope</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0877C9]">
                Component Repair &amp; Replacement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3D5760]">
                Targeted inspection, repair, and replacement of critical rotary screw compressor components during breakdown call-outs and scheduled overhauls.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#D6E5F3] pt-5 sm:grid-cols-2">
                {config.componentRepairItems.map((component) => (
                  <li
                    key={component}
                    className="flex items-center gap-2.5 rounded-md border border-[#D6E5F3] bg-[#F4F9FF] px-3.5 py-2.5 text-sm font-medium text-[#17343B]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#0877C9]" aria-hidden="true" />
                    <span>{component}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dedicated Spare Parts & Consumables */}
            <div className="flex flex-col justify-between rounded-lg border border-[#B9D2EA] border-t-4 border-t-[#0877C9] bg-white p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold text-[#0877C9]">Parts &amp; Lubricants Supply</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0877C9] sm:text-3xl">
                  {config.spareParts.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#3D5760]">
                  {config.spareParts.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#D6E5F3] pt-5">
                  {config.spareParts.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#17343B]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0877C9]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs text-[#3D5760]">{config.spareParts.note}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#D6E5F3] pt-5">
                <button
                  type="button"
                  onClick={() => handleBookService('Compressor spare parts and consumables')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62]"
                >
                  <span>Enquire About Spare Parts &amp; Oils</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-4 py-2.5 text-sm font-medium text-[#17343B] transition-colors hover:border-[#25D366] hover:bg-[#E8F3FC]/60"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Technical Guides */}
      <section className="border-t border-[#D6E5F3] bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#0877C9]">Technical Guides</p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0877C9]">
                Helpful Industrial Compressed Air Reading
              </h2>
            </div>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                navigate('/blog');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0877C9] transition-colors hover:text-[#075A96]"
            >
              <span>View all guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                route: '/blog/industrial-air-compressor-installation-bulawayo' as const,
                category: 'Installation Guide',
                title: 'Industrial Air Compressor Installation: What Businesses Need to Know',
                summary:
                  'Positioning, electrical supply, distribution pipework, ventilation and commissioning checks.',
              },
              {
                route: '/blog/water-in-compressed-air-lines-causes-solutions' as const,
                category: 'Air Treatment Guide',
                title: 'Why Is There Water in Your Compressed Air Lines? Causes and Solutions',
                summary:
                  'How condensation forms, risks to pipework and tools, air dryers and drainage checks.',
              },
              {
                route: '/blog/how-to-choose-industrial-air-compressor' as const,
                category: 'Buyer Guide',
                title: 'How to Choose the Right Industrial Air Compressor for Your Business',
                summary:
                  'Assessing airflow demand, operating pressure, compressor type and maintenance support.',
              },
              {
                route: '/blog/industrial-air-compressor-major-overhaul-zimbabwe' as const,
                category: 'Overhaul Guide',
                title: 'Industrial Air Compressor Major Overhaul in Zimbabwe: What the Process Involves',
                summary:
                  'Major overhaul scope, routine servicing comparisons, testing and repair-vs-replace decisions.',
              },
              {
                route: '/blog/rotary-screw-compressor-airend-overhaul-rebuilding' as const,
                category: 'Airend Rebuilding',
                title: 'Rotary Screw Compressor Airend Overhaul: Bearings, Rotors and Rebuilding',
                summary:
                  'Bearing wear, rotor clearances, seals, rebuilding steps and rebearing vs replacement.',
              },
              {
                route: '/blog/industrial-air-compressor-preventative-maintenance-bulawayo' as const,
                category: 'Preventative Maintenance',
                title: 'Industrial Air Compressor Preventative Maintenance in Bulawayo, Zimbabwe',
                summary:
                  'Scheduled inspections, operating monitoring and avoiding costly breakdown repairs.',
              },
              {
                route: '/blog/industrial-air-compressor-pressure-problems' as const,
                category: 'Pressure Diagnostics',
                title: 'Industrial Air Compressor Pressure Problems: Causes, Diagnosis and Solutions',
                summary:
                  'Fluctuations, demand drops, excessive pressure, control loops and filter restrictions.',
              },
              {
                route: '/blog/rotary-screw-compressor-excessive-noise-vibration' as const,
                category: 'Mechanical Diagnostics',
                title: 'Rotary Screw Air Compressor Excessive Noise and Vibration: Causes and Diagnosis',
                summary:
                  'Bearing noise, coupling alignment, cooling fans, anti-vibration mounts and airend symptoms.',
              },
              {
                route: '/blog/industrial-air-compressor-motor-problems-repairs' as const,
                category: 'Motor Diagnostics',
                title: 'Industrial Air Compressor Motor Problems: Diagnosis and Repair in Zimbabwe',
                summary:
                  'Motor overheating, starting issues, supply checks, bearings and repair-vs-replace decisions.',
              },
            ].map((guide) => (
              <a
                key={guide.route}
                href={guide.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(guide.route);
                }}
                className="group flex flex-col justify-between rounded-lg border border-[#B9D2EA] border-t-2 border-t-[#35BDB0] bg-[#F4F9FF] p-5 transition-colors hover:border-[#0877C9] hover:bg-[#E8F3FC]"
              >
                <div>
                  <p className="text-xs font-semibold text-[#0877C9]">{guide.category}</p>
                  <h3 className="mt-2 text-base font-bold leading-snug text-[#17343B] group-hover:text-[#0877C9]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#3D5760]">{guide.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0877C9]">
                  <span>Read guide</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
