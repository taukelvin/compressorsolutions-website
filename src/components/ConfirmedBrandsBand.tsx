import { ArrowUpRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';

interface ConfirmedBrandsBandProps {
  variant?: 'light' | 'tinted';
  showAction?: boolean;
}

export function ConfirmedBrandsBand({
  variant = 'light',
  showAction = true,
}: ConfirmedBrandsBandProps) {
  const { config, setPreselectedService } = useSiteConfig();
  const { navigate } = useRouter();

  const surfaceBg = variant === 'tinted' ? 'bg-[#F4F9FF]' : 'bg-white';

  return (
    <section className={`border-b border-[#D6E5F3] ${surfaceBg} py-12 lg:py-14`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold text-[#0877C9]">
              Compressor Brands Serviced
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0877C9] sm:text-3xl">
              Specialist Screw Compressor Services
            </h2>
          </div>
          {showAction && (
            <button
              type="button"
              onClick={() => {
                setPreselectedService('Screw compressor servicing');
                navigate('/contact', 'enquiry-form');
              }}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0877C9] transition-colors hover:text-[#075A96] active:text-[#043A62]"
            >
              <span>Request Brand-Specific Service Quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {config.brandsServiced.map((brand, idx) => (
            <div
              key={brand}
              className="flex flex-col justify-between rounded-lg border border-[#B9D2EA] border-t-2 border-t-[#35BDB0] bg-white p-5 transition-colors hover:border-[#0877C9]"
            >
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums text-[#0877C9]">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 text-lg font-bold tracking-tight text-[#17343B]">
                  {brand}
                </h3>
              </div>
              <p className="mt-3 border-t border-[#D6E5F3] pt-2.5 text-xs text-[#3D5760]">
                Rotary screw servicing, maintenance &amp; fault diagnosis
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[#3D5760]">
          Independent specialist service notice: {config.company.legalName} provides independent servicing, maintenance, and repair across these rotary screw compressor brands and does not claim authorised dealership or manufacturer certification.
        </p>
      </div>
    </section>
  );
}
