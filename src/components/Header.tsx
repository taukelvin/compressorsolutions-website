import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { type AppRoute, useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { getWhatsAppHref } from '../data/siteConfig';
import { WhatsAppIcon } from './SocialIcons';

const PRIMARY_NAV: Array<{ label: string; route: AppRoute }> = [
  { label: 'Services', route: '/services' },
  { label: 'Projects', route: '/projects' },
  { label: 'Industries', route: '/industries' },
  { label: 'Expertise', route: '/expertise' },
  { label: 'Blog', route: '/blog' },
  { label: 'About', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

const MOBILE_NAV: Array<{ label: string; route: AppRoute }> = [
  { label: 'Home', route: '/' },
  { label: 'Compressor Services', route: '/services' },
  { label: 'Projects & Installations', route: '/projects' },
  { label: 'Industries Served', route: '/industries' },
  { label: 'Technical Expertise', route: '/expertise' },
  { label: 'Blog & Insights', route: '/blog' },
  { label: 'About Us', route: '/about' },
  { label: 'Contact Us', route: '/contact' },
];

export function Header() {
  const { currentRoute, navigate } = useRouter();
  const { config, setPreselectedService } = useSiteConfig();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    navigate(route);
  };

  const handleRequestQuote = () => {
    setMobileOpen(false);
    setPreselectedService('General Quotation / Assessment');
    navigate('/contact', 'enquiry-form');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6E5F3] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xs font-bold tracking-tight text-[#17343B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0877C9] sm:text-sm xl:text-base"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="4" fill="#081B33" />
            <circle cx="11.5" cy="16" r="5" stroke="#FFFFFF" strokeWidth="1.75" />
            <circle cx="20.5" cy="16" r="5" stroke="#CBD6E4" strokeWidth="1.75" />
            <path d="M9.5 11.5L13.5 20.5" stroke="#C81E3A" strokeWidth="1.75" strokeLinecap="round" />
            <path d="M18.5 11.5L22.5 20.5" stroke="#D92B6B" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
          <span>{config.company.legalName}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-5 xl:gap-6 lg:flex">
          {PRIMARY_NAV.map((item) => {
            const active =
              currentRoute === item.route ||
              (item.route === '/blog' && currentRoute.startsWith('/blog/'));
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0877C9] ${
                  active ? 'text-[#0877C9]' : 'text-[#3D5760] hover:text-[#0877C9]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0877C9]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleRequestQuote}
            className="hidden shrink-0 whitespace-nowrap rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#05487A] active:bg-[#043A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9] lg:inline-flex"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#B9D2EA] text-[#0877C9] transition-colors hover:bg-[#F4F9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#D6E5F3] bg-white px-4 py-5 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {MOBILE_NAV.map((item) => {
              const active =
                currentRoute === item.route ||
                (item.route === '/blog' && currentRoute.startsWith('/blog/'));
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#F4F9FF] text-[#0877C9]'
                      : 'text-[#3D5760] hover:bg-[#F4F9FF] hover:text-[#0877C9]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-1.5 w-4 rounded-xs bg-[#FFC857]" aria-hidden="true" />}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 space-y-2.5 border-t border-[#D6E5F3] pt-4">
            <button
              type="button"
              onClick={handleRequestQuote}
              className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62]"
            >
              Request a Quotation
            </button>
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-5 py-2.5 text-sm font-semibold text-[#17343B] transition-colors hover:border-[#25D366] hover:bg-[#F4F9FF]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>WhatsApp ({config.contact.whatsappDisplay})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
