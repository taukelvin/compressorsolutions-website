import { ArrowRight, Check } from 'lucide-react';
import { IndustrialImage } from '../components/IndustrialImage';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { IMAGES } from '../data/siteConfig';

export function IndustriesPage() {
  const { config, setPreselectedService } = useSiteConfig();
  const { navigate } = useRouter();

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#0877C9]">
            {config.company.legalName} &middot; Target Industrial Sectors
          </p>
          <div className="mt-3 h-1 w-14 bg-[#0877C9]" aria-hidden="true" />
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#17343B] sm:text-5xl">
            Industries Dependent on Reliable Rotary Screw Air
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#3D5760]">
            Industrial sectors where dependable rotary screw compressor servicing, preventative maintenance, and fault diagnosis safeguard compressed air continuity.
          </p>
        </div>
      </section>

      {/* Target Sector Grid */}
      <section className="bg-[#F4F9FF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {config.industries.map((industry) => (
              <article
                key={industry.id}
                className="flex flex-col justify-between rounded-lg border border-[#B9D2EA] border-t-2 border-t-[#35BDB0] bg-white p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#3D5760]">
                    <span className="font-[family-name:var(--font-mono)] font-semibold tabular-nums text-[#0877C9]">
                      Sector {industry.number}
                    </span>
                    <span>Target Industry</span>
                  </div>
                  <h2 className="mt-2.5 text-xl font-bold text-[#0877C9]">{industry.name}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3D5760]">
                    {industry.demandProfile}
                  </p>

                  <h3 className="mt-5 text-xs font-semibold text-[#17343B]">
                    Typical Compressed Air Applications
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {industry.typicalApplications.map((app) => (
                      <li key={app} className="flex items-start gap-2 text-sm text-[#17343B]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0877C9]"
                          aria-hidden="true"
                        />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#D6E5F3] pt-4 text-xs leading-relaxed text-[#3D5760]">
                  {industry.airSystemFocus}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Facility Visual + Enquiry CTA */}
      <section className="border-t border-[#D6E5F3] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-lg border border-[#B9D2EA]">
                <IndustrialImage
                  src={IMAGES.miningStation}
                  alt="High-capacity stationary rotary screw compressor installation in an industrial utility bay"
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-lg border border-[#B9D2EA] border-l-4 border-l-[#0877C9] bg-[#E8F3FC] p-8 lg:col-span-7">
              <p className="text-xs font-semibold text-[#0877C9]">Plant Compressed Air Support</p>
              <h2 className="mt-2 text-2xl font-bold text-[#0877C9] sm:text-3xl">
                Protect Your Plant Compressed Air Supply
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3D5760]">
                Share your compressor brand, model, and maintenance requirements to arrange a quotation or service visit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPreselectedService('Preventative maintenance');
                    navigate('/contact', 'enquiry-form');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                >
                  <span>Request Preventative Maintenance Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
