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
      <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] text-[#17343B]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#0877C9]">
                {config.company.legalName} &middot; {config.company.positioning}
              </p>
              <div className="mt-3 h-1 w-16 rounded-xs bg-[#FFC857]" aria-hidden="true" />
              <h1 className="mt-5 text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-[#17343B]">
                {config.company.heroHeadline}
              </h1>
              <p className="mt-4 text-lg font-semibold text-[#0877C9]">
                {config.company.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3D5760]">
                {config.company.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleServiceEnquiry('Screw compressor servicing')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#075A96] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                >
                  <span>Request Compressor Servicing</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-md border border-[#B9D2EA] bg-white px-5 py-3 text-sm font-medium text-[#17343B] transition-colors hover:border-[#25D366] hover:bg-[#E8F3FC]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-lg border border-[#B9D2EA] bg-white shadow-sm">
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
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#D6E5F3] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-r-0 border-[#D6E5F3] sm:pr-4 lg:border-r">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                01 / Specialization
              </p>
              <p className="mt-1 text-sm font-semibold text-[#17343B]">Screw Compressor Specialists</p>
              <p className="mt-1 text-xs leading-relaxed text-[#3D5760]">
                Kaishan, Kaitain, Ingersoll Rand, CompAir, and Atlas Copco servicing.
              </p>
            </div>
            <div className="border-r-0 border-[#D6E5F3] sm:pr-4 lg:border-r">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                02 / Capabilities
              </p>
              <p className="mt-1 text-sm font-semibold text-[#17343B]">Installation, Maintenance &amp; Overhauls</p>
              <p className="mt-1 text-xs leading-relaxed text-[#3D5760]">
                Commissioning, preventative maintenance, component replacement, system design, and spare parts.
              </p>
            </div>
            <div className="border-r-0 border-[#D6E5F3] sm:pr-4 lg:border-r">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                03 / Service Coverage
              </p>
              <p className="mt-1 text-sm font-semibold text-[#17343B]">{config.contact.location}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#3D5760]">
                {config.contact.serviceCoverage}
              </p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                04 / Direct Desk
              </p>
              <a
                href={config.contact.telephoneHref}
                className="mt-1 inline-block whitespace-nowrap text-sm font-semibold text-[#0877C9] hover:text-[#075A96] hover:underline"
              >
                {config.contact.telephoneDisplay}
              </a>
              <p className="mt-1 text-xs leading-relaxed text-[#3D5760]">
                Call or WhatsApp for service enquiries and quotations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brief Company Introduction & Why Choose Us */}
      <section className="border-b border-[#D6E5F3] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-lg border border-[#B9D2EA]">
                <IndustrialImage
                  src={IMAGES.screwRotor}
                  alt="Precision machined helical rotary screw compressor rotors inside an industrial airend"
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold text-[#0877C9]">
                {config.company.legalName}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0877C9] sm:text-4xl">
                Focused Reliability for Rotary Screw Air Systems
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3D5760]">
                {config.company.introSummary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D6E5F3] pt-8 sm:grid-cols-2">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div key={item.index} className="border-l-2 border-[#35BDB0] pl-4">
                    <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                      {item.index}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#17343B]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3D5760]">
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
                  className="inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-[#0877C9] transition-colors hover:text-[#075A96] active:text-[#043A62]"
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
      <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold text-[#0877C9]">Core Engineering Services</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0877C9] sm:text-4xl">
                Screw Compressor Maintenance &amp; Repair Services
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                navigate('/services');
              }}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 text-sm font-semibold text-[#0877C9] transition-colors hover:text-[#075A96]"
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
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#B9D2EA] bg-white transition-all duration-200 hover:border-[#0877C9] hover:shadow-md"
                >
                  <div className="overflow-hidden border-b border-[#D6E5F3] bg-[#17343B]">
                    <IndustrialImage
                      src={cardMedia.src}
                      alt={cardMedia.alt}
                      aspectClass="aspect-[4/3]"
                      imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-5">
                      <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                        {service.number}
                      </p>
                      <h3 className="mt-1.5 text-base leading-snug font-bold text-[#17343B]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3D5760]">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#D6E5F3] pt-4">
                      <button
                        type="button"
                        onClick={() => handleServiceEnquiry(service.title)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#075A96] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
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
                        className="inline-flex min-h-[38px] items-center text-xs font-semibold text-[#0877C9] transition-colors hover:text-[#075A96]"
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
          <div className="mt-8 grid grid-cols-1 gap-6 rounded-lg border border-[#B9D2EA] border-l-4 border-l-[#FFC857] bg-white p-6 lg:grid-cols-12 lg:items-center lg:p-7">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#0877C9]">
                Component Repair, Replacement &amp; Consumables
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#0877C9]">
                {config.spareParts.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3D5760]">
                Supply of compressor spare parts and oils alongside repair and replacement of{' '}
                {config.componentRepairItems.map((item) => item.toLowerCase()).join(', ')}.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => handleServiceEnquiry('Compressor spare parts and consumables')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#FFC857] px-4 py-2 text-sm font-semibold text-[#17343B] transition-colors hover:bg-[#EBB23E] active:bg-[#D99E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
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
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#B9D2EA] bg-white px-4 py-2 text-sm font-medium text-[#0877C9] transition-colors hover:border-[#0877C9] hover:bg-[#F4F9FF]"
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
        <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold text-[#0877C9]">
                  Projects &amp; Installations
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0877C9] sm:text-4xl">
                  {featuredProject.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#3D5760]">
                  {featuredProject.description}
                </p>
              </div>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/projects');
                }}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62]"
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

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6E5F3] pt-5">
              <p className="text-xs text-[#3D5760]">
                Click any photograph to enlarge. View the full installation walkthrough video and scope on the Projects &amp; Installations page.
              </p>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/projects');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0877C9] transition-colors hover:text-[#075A96]"
              >
                <span>Open Projects &amp; Installations</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Target Industries Served */}
      <section className="border-b border-[#D6E5F3] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0877C9]">
                Target Industrial Sectors
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0877C9] sm:text-4xl">
                Compressed Air Support for Industrial Operations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3D5760]">
                Key operational environments where reliable rotary screw air supply, thermal stability, and preventative upkeep protect plant output.
              </p>
            </div>
            <a
              href="/industries"
              onClick={(e) => {
                e.preventDefault();
                navigate('/industries');
              }}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-md bg-[#FFC857] px-4 py-2 text-sm font-semibold text-[#17343B] transition-colors hover:bg-[#EBB23E] active:bg-[#D99E2B]"
            >
              <span>Explore Industries Served</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {config.industries.map((ind) => (
              <div
                key={ind.id}
                className="rounded-lg border border-[#D6E5F3] border-t-2 border-t-[#35BDB0] bg-[#F4F9FF] p-6 transition-colors hover:border-[#0877C9]"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                  {ind.number}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#17343B]">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D5760]">
                  {ind.demandProfile}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Expertise Highlight */}
      <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold text-[#0877C9]">Technical Expertise</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0877C9] sm:text-4xl">
                Mechanical Precision Across Screw Airends, Valves &amp; Controls
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3D5760]">
                Our technical delivery combines Class 1 Fitter &amp; Turner mechanical discipline with specialist rotary screw compressor knowledge and practical industrial maintenance and repair experience.
              </p>

              <div className="mt-6 space-y-3 border-t border-[#D6E5F3] pt-6">
                {config.expertiseSections.map((sec) => (
                  <div key={sec.id} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#E8F3FC] text-[#0877C9]">
                      <Wrench className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#17343B]">
                        {sec.number}. {sec.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#3D5760]">{sec.summary}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/expertise')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62]"
                >
                  <span>View Technical Expertise</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-lg border border-[#B9D2EA] bg-white">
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
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-[#B9D2EA] border-t-4 border-t-[#0877C9] bg-[#F4F9FF] p-8 lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0877C9]">Service &amp; Quotation Desk</p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0877C9] sm:text-3xl">
                Need Screw Compressor Servicing or Breakdown Repairs?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3D5760]">
                Submit your compressor brand, model, and symptoms online, or contact us directly.
              </p>
              <a
                href={config.contact.telephoneHref}
                className="mt-1.5 block w-fit whitespace-nowrap text-sm font-semibold text-[#0877C9] underline underline-offset-2 hover:text-[#075A96]"
              >
                {config.contact.telephoneDisplay}
              </a>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#3D5760]">
                <MapPin className="h-3.5 w-3.5 text-[#35BDB0]" aria-hidden="true" />
                <span>
                  {config.contact.location} &middot; {config.contact.serviceCoverage}
                </span>
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleServiceEnquiry('General Quotation / Assessment')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#075A96] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62]"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={config.contact.telephoneHref}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-md bg-[#FFC857] px-5 py-3 text-sm font-semibold text-[#17343B] transition-colors hover:bg-[#EBB23E] active:bg-[#D99E2B]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {config.contact.telephoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-5 py-3 text-sm font-semibold text-[#17343B] transition-colors hover:border-[#25D366] hover:bg-[#E8F3FC]/60"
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
