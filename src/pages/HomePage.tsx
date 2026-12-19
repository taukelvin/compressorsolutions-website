import { ArrowRight, ArrowUpRight, MapPin, Phone, Wrench } from 'lucide-react';
import { ConfirmedBrandsBand } from '../components/ConfirmedBrandsBand';
import { IndustrialImage } from '../components/IndustrialImage';
import { ProjectMediaGallery } from '../components/ProjectMediaGallery';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { getWhatsAppHref, IMAGES } from '../data/siteConfig';
import installDigitalControllerImg from '../assets/projects/install_digital_controller.jpg';

const HOME_SERVICE_IMAGE_OVERRIDES: Record<string, { src: string; alt: string }> = {
  servicing: {
    src: '/assets/aistudio/IMG-20261207-WA0006_b1a7f885.jpg',
    alt: 'Open 90 kW industrial rotary screw compressor showing electric drive motor, coupling housing, intake ducting, and screw airend assembly',
  },
  'fault-diagnosis': {
    src: installDigitalControllerImg,
    alt: 'Industrial rotary screw compressor digital control panel with emergency stop button and service access doors',
  },
};

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Screw Compressor Focus',
    description:
      'Dedicated engineering attention to stationary rotary screw air compressors, airends, intake valves, separator circuits, and air treatment ancillaries.',
  },
  {
    index: '02',
    title: 'Class 1 Mechanical Engineering',
    description:
      'Service delivery grounded in Class 1 Fitter & Turner mechanical precision, five years of industrial compressor experience, and complete overhaul capability.',
  },
  {
    index: '03',
    title: 'Installation, Commissioning & Diagnostics',
    description:
      'Electrical and piping connections, pressure, voltage, and temperature parameter setup, alongside systematic root-cause fault diagnosis.',
  },
  {
    index: '04',
    title: 'Bulawayo Base, Nationwide Coverage',
    description:
      'Based in Bulawayo, Zimbabwe — Serving industrial customers throughout Zimbabwe with direct telephone, WhatsApp, and structured quotation support.',
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const { config, setPreselectedService } = useSiteConfig();
  const featuredProject = config.projects[0];

  const handleServiceEnquiry = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigate('/contact', 'enquiry-form');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#081B33] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#CBD6E4]">
                {config.company.legalName} &middot; {config.company.positioning}
              </p>
              <div className="mt-3 h-0.5 w-16 bg-[#C81E3A]" aria-hidden="true" />
              <h1 className="mt-5 text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-white">
                {config.company.heroHeadline}
              </h1>
              <p className="mt-4 text-lg font-semibold text-[#F18BA5]">
                {config.company.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD6E4]">
                {config.company.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleServiceEnquiry('Screw compressor servicing')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#C81E3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A5162E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Request Compressor Servicing</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-md border border-[#2C5582] bg-[#0D345E]/70 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#25D366] hover:bg-[#0D345E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-lg border border-[#1E446E]">
                <IndustrialImage
                  src={IMAGES.heroRoom}
                  alt="Industrial rotary screw air compressor plant room with stationary compressors and overhead compressed air piping"
                  aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                  priority
                />
              </div>
            </div>
          </div>

          {/* 4-column summary strip below hero split */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#14375E] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-r-0 border-[#14375E] sm:pr-4 lg:border-r">
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums text-[#9DB2CC]">
                01 / Specialization
              </p>
              <p className="mt-1 text-sm font-semibold text-white">Screw Compressor Specialists</p>
              <p className="mt-1 text-xs leading-relaxed text-[#B6C7DC]">
                Kaishan, Kaitain, Ingersoll Rand, CompAir, and Atlas Copco servicing.
              </p>
            </div>
            <div className="border-r-0 border-[#14375E] sm:pr-4 lg:border-r">
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums text-[#9DB2CC]">
                02 / Capabilities
              </p>
              <p className="mt-1 text-sm font-semibold text-white">Installation, Maintenance &amp; Overhauls</p>
              <p className="mt-1 text-xs leading-relaxed text-[#B6C7DC]">
                Commissioning, preventative maintenance, component replacement, system design, and spare parts.
              </p>
            </div>
            <div className="border-r-0 border-[#14375E] sm:pr-4 lg:border-r">
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums text-[#9DB2CC]">
                03 / Service Coverage
              </p>
              <p className="mt-1 text-sm font-semibold text-white">{config.contact.location}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#B6C7DC]">
                {config.contact.serviceCoverage}
              </p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums text-[#9DB2CC]">
                04 / Direct Desk
              </p>
              <a
                href={config.contact.telephoneHref}
                className="mt-1 inline-block text-sm font-semibold text-white hover:text-[#F18BA5]"
              >
                {config.contact.telephoneDisplay}
              </a>
              <p className="mt-1 text-xs leading-relaxed text-[#B6C7DC]">
                Call or WhatsApp for service enquiries and quotations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brief Company Introduction & Why Choose Us */}
      <section className="border-b border-[#E2E9F2] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-lg border border-[#CBD6E4]">
                <IndustrialImage
                  src={IMAGES.screwRotor}
                  alt="Precision machined helical rotary screw compressor rotors inside an industrial airend"
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold text-[#0D345E]">
                {config.company.legalName}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
                Focused Reliability for Rotary Screw Air Systems
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#47586E]">
                {config.company.introSummary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2E9F2] pt-8 sm:grid-cols-2">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div key={item.index}>
                    <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#C81E3A]">
                      {item.index}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#081B33]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#47586E]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/about');
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-[#0D345E] hover:text-[#C81E3A]"
                >
                  <span>About {config.company.legalName}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Service Categories */}
      <section className="bg-[#F4F7FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold text-[#0D345E]">Core Engineering Services</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
                Screw Compressor Maintenance &amp; Repair Services
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                navigate('/services');
              }}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 text-sm font-semibold text-[#0D345E] hover:text-[#C81E3A]"
            >
              <span>View Detailed Service Scope</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {config.services.map((service) => {
              const cardMedia = HOME_SERVICE_IMAGE_OVERRIDES[service.id] ?? {
                src: service.image,
                alt: service.imageAlt,
              };
              return (
                <article
                  key={service.id}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#CBD6E4] bg-white transition-all duration-200 hover:border-[#0D345E] hover:shadow-md"
                >
                  <div className="overflow-hidden border-b border-[#E2E9F2] bg-[#081B33]">
                    <IndustrialImage
                      src={cardMedia.src}
                      alt={cardMedia.alt}
                      aspectClass="aspect-[4/3]"
                      imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-5">
                      <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#C81E3A]">
                        {service.number}
                      </p>
                      <h3 className="mt-1.5 text-base leading-snug font-bold text-[#081B33]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#47586E]">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E2E9F2] pt-4">
                      <button
                        type="button"
                        onClick={() => handleServiceEnquiry(service.title)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#081B33] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C81E3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D345E]"
                      >
                        <span>Request Service</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <a
                        href={`/services#${service.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate('/services', service.slug);
                        }}
                        className="inline-flex min-h-[38px] items-center text-xs font-semibold text-[#0D345E] transition-colors hover:text-[#C81E3A]"
                      >
                        Details
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Dedicated Component Replacement & Spare Parts Summary Strip */}
          <div className="mt-8 grid grid-cols-1 gap-6 rounded-lg border border-[#CBD6E4] bg-white p-6 lg:grid-cols-12 lg:items-center lg:p-7">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#C81E3A]">
                Component Repair, Replacement &amp; Consumables
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#081B33]">
                {config.spareParts.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#47586E]">
                Supply of compressor spare parts and oils alongside repair and replacement of{' '}
                {config.componentRepairItems.map((item) => item.toLowerCase()).join(', ')}.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => handleServiceEnquiry('Compressor spare parts and consumables')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#081B33] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0D345E]"
              >
                <span>Enquire About Spare Parts</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="/services#spare-parts-consumables"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/services', 'spare-parts-consumables');
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#CBD6E4] bg-white px-4 py-2 text-sm font-medium text-[#081B33] transition-colors hover:bg-[#F4F7FB]"
              >
                <span>Spare Parts &amp; Consumables</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Compressor Brands Serviced */}
      <ConfirmedBrandsBand variant="light" />

      {/* Featured Installation Project */}
      {featuredProject && (
        <section className="border-b border-[#E2E9F2] bg-[#F4F7FB] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold text-[#C81E3A]">
                  Projects &amp; Installations
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
                  {featuredProject.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#47586E]">
                  {featuredProject.description}
                </p>
              </div>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/projects');
                }}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-md bg-[#081B33] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D345E]"
              >
                <span>View Full Project &amp; Video</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8">
              <ProjectMediaGallery
                photos={featuredProject.photos}
                projectTitle={featuredProject.title}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#CBD6E4] pt-5">
              <p className="text-xs text-[#47586E]">
                Click any photograph to enlarge. View the full installation walkthrough video and scope on the Projects &amp; Installations page.
              </p>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/projects');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D345E] hover:text-[#C81E3A]"
              >
                <span>Open Projects &amp; Installations</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Target Industries Served */}
      <section className="bg-[#0D345E] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#CBD6E4]">
                Target Industrial Sectors
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Compressed Air Support for Industrial Operations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD6E4]">
                Key operational environments where reliable rotary screw air supply, thermal stability, and preventative upkeep protect plant output.
              </p>
            </div>
            <a
              href="/industries"
              onClick={(e) => {
                e.preventDefault();
                navigate('/industries');
              }}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-md border border-[#3E6A99] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#081B33]"
            >
              <span>Explore Industries Served</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {config.industries.map((ind) => (
              <div
                key={ind.id}
                className="rounded-lg border border-[#245282] bg-[#081B33]/75 p-6"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums text-[#F18BA5]">
                  {ind.number}
                </p>
                <h3 className="mt-2 text-lg font-bold text-white">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD6E4]">
                  {ind.demandProfile}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Expertise Highlight */}
      <section className="border-b border-[#E2E9F2] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold text-[#0D345E]">Technical Expertise</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
                Mechanical Precision Across Screw Airends, Valves &amp; Controls
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#47586E]">
                Our technical delivery combines Class 1 Fitter &amp; Turner mechanical discipline with specialist rotary screw compressor knowledge and practical industrial maintenance and repair experience.
              </p>

              <div className="mt-6 space-y-3 border-t border-[#E2E9F2] pt-6">
                {config.expertiseSections.map((sec) => (
                  <div key={sec.id} className="flex items-start gap-3">
                    <Wrench className="mt-1 h-4 w-4 shrink-0 text-[#0D345E]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-[#081B33]">
                        {sec.number}. {sec.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#47586E]">{sec.summary}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/expertise')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#081B33] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D345E]"
                >
                  <span>View Technical Expertise</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-lg border border-[#CBD6E4]">
                <IndustrialImage
                  src={IMAGES.overhaulBench}
                  alt="Rotary screw compressor airend casing, precision angular contact bearings, and inspection tools on a steel overhaul bench"
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Lead Generation CTA Section */}
      <section className="bg-[#F4F7FB] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-[#CBD6E4] bg-white p-8 lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#C81E3A]">Service &amp; Quotation Desk</p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#081B33] sm:text-3xl">
                Need Screw Compressor Servicing or Breakdown Repairs?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#47586E]">
                Submit your compressor brand, model, and symptoms online, or contact us directly.
              </p>
              <a
                href={config.contact.telephoneHref}
                className="mt-1.5 block w-fit whitespace-nowrap text-sm font-semibold text-[#081B33] underline underline-offset-2"
              >
                {config.contact.telephoneDisplay}
              </a>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#47586E]">
                <MapPin className="h-3.5 w-3.5 text-[#0D345E]" aria-hidden="true" />
                <span>
                  {config.contact.location} &middot; {config.contact.serviceCoverage}
                </span>
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleServiceEnquiry('General Quotation / Assessment')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#C81E3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A5162E]"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={config.contact.telephoneHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#CBD6E4] bg-white px-5 py-3 text-sm font-semibold text-[#081B33] transition-colors hover:bg-[#F4F7FB]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {config.contact.telephoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#0D345E] bg-white px-5 py-3 text-sm font-semibold text-[#0D345E] transition-colors hover:border-[#25D366] hover:bg-[#F4F7FB]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
