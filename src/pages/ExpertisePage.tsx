import { ArrowRight, Check } from 'lucide-react';
import { ConfirmedBrandsBand } from '../components/ConfirmedBrandsBand';
import { IndustrialImage } from '../components/IndustrialImage';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { IMAGES } from '../data/siteConfig';

export function ExpertisePage() {
  const { config, setPreselectedService } = useSiteConfig();
  const { navigate } = useRouter();

  return (
    <div>
      {/* Banner */}
      <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0877C9]">
              {config.company.legalName} &middot; Technical Expertise
            </p>
            <div className="mt-3 h-1 w-14 bg-[#0877C9]" aria-hidden="true" />
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#17343B] sm:text-5xl">
              Rotary Screw Compressor Expertise &amp; Credentials
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3D5760]">
              Practical engineering expertise across rotary screw compressor installation and commissioning, preventative maintenance, fault diagnosis, component repair and replacement, complete overhauls, and compressed-air system design. {config.contact.serviceCoverage}
            </p>
          </div>
        </div>
      </section>

      {/* Mechanical Visual Split */}
      <section className="border-b border-[#D6E5F3] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-lg border border-[#B9D2EA]">
              <IndustrialImage
                src={IMAGES.screwRotor}
                alt="Precision CNC-machined helical male and female rotary screw compressor rotors"
                aspectClass="aspect-[4/3]"
              />
              <div className="border-t border-[#D6E5F3] bg-[#F4F9FF] px-5 py-3.5">
                <p className="text-sm font-bold text-[#0877C9]">Screw Element &amp; Complete Overhauls</p>
                <p className="mt-0.5 text-xs text-[#3D5760]">
                  Dismantling, inspection, component replacement, precision reassembly, and testing.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[#B9D2EA]">
              <IndustrialImage
                src={IMAGES.diagnostics}
                alt="Open rotary screw compressor service bay with calibrated pressure manifold gauge and precision torque wrench"
                aspectClass="aspect-[4/3]"
              />
              <div className="border-t border-[#D6E5F3] bg-[#F4F9FF] px-5 py-3.5">
                <p className="text-sm font-bold text-[#0877C9]">Commissioning, Diagnostics &amp; Component Repair</p>
                <p className="mt-0.5 text-xs text-[#3D5760]">
                  Operating pressures, voltage limits, temperature parameters, and sensor, valve, seal, bearing, and controller replacement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConfirmedBrandsBand variant="tinted" showAction={false} />

      {/* Technical Expertise Sections */}
      <section className="bg-[#F4F9FF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {config.expertiseSections.map((sec) => (
              <article
                key={sec.id}
                className="rounded-lg border border-[#B9D2EA] border-t-2 border-t-[#35BDB0] bg-white p-6 sm:p-8"
              >
                <div className="border-b border-[#D6E5F3] pb-4">
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                    {sec.number}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-[#0877C9]">{sec.title}</h2>
                  <p className="mt-1.5 text-sm text-[#3D5760]">{sec.summary}</p>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {sec.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#17343B]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0877C9]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            <article className="rounded-lg border border-[#B9D2EA] border-t-2 border-t-[#0877C9] bg-white p-6 sm:p-8">
              <div className="border-b border-[#D6E5F3] pb-4">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                  04
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#0877C9]">
                  {config.spareParts.title}
                </h2>
                <p className="mt-1.5 text-sm text-[#3D5760]">{config.spareParts.summary}</p>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                {config.spareParts.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#17343B]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0877C9]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 rounded-lg border border-[#B9D2EA] border-l-4 border-l-[#0877C9] bg-[#E8F3FC] p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#0877C9]">
                Need Fault Diagnosis, Commissioning or Overhaul Support?
              </h2>
              <p className="mt-1 text-sm text-[#3D5760]">
                {config.contact.serviceCoverage} Submit your compressor details for technical assistance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPreselectedService('Compressor fault diagnosis');
                navigate('/contact', 'enquiry-form');
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
            >
              <span>Request Technical Service</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Related Technical Guides */}
      <section className="border-t border-[#D6E5F3] bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#0877C9]">Rotary Screw Guides</p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0877C9]">
                Technical Reading Across Serviced Brands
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
                route: '/blog/rotary-screw-compressor-servicing-zimbabwe' as const,
                category: 'Rotary Screw Servicing',
                title: 'Rotary Screw Air Compressor Servicing: What Industrial Operators Should Know',
                summary:
                  'Intake, lubrication, separation, cooling and control checks across Kaishan, Kaitain, Ingersoll Rand, CompAir and Atlas Copco.',
              },
              {
                route: '/blog/rotary-screw-compressor-airend-problems' as const,
                category: 'Airend Diagnostics',
                title: 'Rotary Screw Compressor Airend Problems: Warning Signs and Diagnosis',
                summary:
                  'Spotting mechanical noise, vibration, heat and oil contamination before major strip-down work is authorised.',
              },
              {
                route: '/blog/industrial-screw-compressor-electrical-faults' as const,
                category: 'Electrical & Controls',
                title: 'Industrial Rotary Screw Compressor Electrical Faults: Causes and Troubleshooting',
                summary:
                  'Starting failures, overload trips, controller alarms, power supply stability and safe operator steps.',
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
