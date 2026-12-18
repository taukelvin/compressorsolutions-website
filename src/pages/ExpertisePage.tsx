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
      <section className="bg-[#081B33] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#CBD6E4]">
              {config.company.legalName} &middot; Technical Expertise
            </p>
            <div className="mt-3 h-0.5 w-14 bg-[#C81E3A]" aria-hidden="true" />
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Rotary Screw Compressor Expertise &amp; Credentials
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#CBD6E4]">
              Practical engineering expertise across rotary screw compressor installation and commissioning, preventative maintenance, fault diagnosis, component repair and replacement, complete overhauls, and compressed-air system design. {config.contact.serviceCoverage}
            </p>
          </div>
        </div>
      </section>

      {/* Mechanical Visual Split */}
      <section className="border-b border-[#E2E9F2] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-lg border border-[#CBD6E4]">
              <IndustrialImage
                src={IMAGES.screwRotor}
                alt="Precision CNC-machined helical male and female rotary screw compressor rotors"
                aspectClass="aspect-[4/3]"
              />
              <div className="border-t border-[#E2E9F2] bg-[#F4F7FB] px-5 py-3.5">
                <p className="text-sm font-bold text-[#081B33]">Screw Element &amp; Complete Overhauls</p>
                <p className="mt-0.5 text-xs text-[#47586E]">
                  Dismantling, inspection, component replacement, precision reassembly, and testing.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[#CBD6E4]">
              <IndustrialImage
                src={IMAGES.diagnostics}
                alt="Open rotary screw compressor service bay with calibrated pressure manifold gauge and precision torque wrench"
                aspectClass="aspect-[4/3]"
              />
              <div className="border-t border-[#E2E9F2] bg-[#F4F7FB] px-5 py-3.5">
                <p className="text-sm font-bold text-[#081B33]">Commissioning, Diagnostics &amp; Component Repair</p>
                <p className="mt-0.5 text-xs text-[#47586E]">
                  Operating pressures, voltage limits, temperature parameters, and sensor, valve, seal, bearing, and controller replacement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConfirmedBrandsBand variant="tinted" showAction={false} />

      {/* Technical Expertise Sections */}
      <section className="bg-[#F4F7FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {config.expertiseSections.map((sec) => (
              <article
                key={sec.id}
                className="rounded-lg border border-[#CBD6E4] bg-white p-6 sm:p-8"
              >
                <div className="border-b border-[#E2E9F2] pb-4">
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#C81E3A]">
                    {sec.number}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-[#081B33]">{sec.title}</h2>
                  <p className="mt-1.5 text-sm text-[#47586E]">{sec.summary}</p>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {sec.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#162336]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D345E]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            <article className="rounded-lg border border-[#CBD6E4] bg-white p-6 sm:p-8">
              <div className="border-b border-[#E2E9F2] pb-4">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#C81E3A]">
                  04
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#081B33]">
                  {config.spareParts.title}
                </h2>
                <p className="mt-1.5 text-sm text-[#47586E]">{config.spareParts.summary}</p>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                {config.spareParts.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#162336]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0D345E]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 rounded-lg border border-[#CBD6E4] bg-[#081B33] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-white">
                Need Fault Diagnosis, Commissioning or Overhaul Support?
              </h2>
              <p className="mt-1 text-sm text-[#CBD6E4]">
                {config.contact.serviceCoverage} Submit your compressor details for technical assistance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPreselectedService('Compressor fault diagnosis');
                navigate('/contact', 'enquiry-form');
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md bg-[#C81E3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A5162E]"
            >
              <span>Request Technical Service</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
