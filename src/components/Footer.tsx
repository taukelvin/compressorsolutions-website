import { ArrowUpRight } from 'lucide-react';
import { type AppRoute, useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { getWhatsAppHref } from '../data/siteConfig';
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from './SocialIcons';

const FOOTER_LINKS: Array<{ label: string; route: AppRoute }> = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Compressor Services', route: '/services' },
  { label: 'Projects & Installations', route: '/projects' },
  { label: 'Industries Served', route: '/industries' },
  { label: 'Technical Expertise', route: '/expertise' },
  { label: 'Blog & Insights', route: '/blog' },
  { label: 'Contact Us', route: '/contact' },
];

function renderSocialIcon(platform: 'linkedin' | 'facebook' | 'instagram') {
  switch (platform) {
    case 'linkedin':
      return <LinkedInIcon className="h-5 w-5" />;
    case 'facebook':
      return <FacebookIcon className="h-5 w-5" />;
    case 'instagram':
      return <InstagramIcon className="h-5 w-5" />;
  }
}

export function Footer() {
  const { navigate } = useRouter();
  const { config, setPreselectedService } = useSiteConfig();

  return (
    <footer className="border-t-2 border-[#0877C9] bg-[#17343B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Corporate Identity */}
          <div className="md:col-span-5">
            <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white">
              {config.company.legalName}
            </p>
            <p className="mt-1 text-sm font-medium text-[#D6E5F3]">
              {config.company.positioning} &middot; {config.company.tagline}
            </p>
            <div className="mt-3 h-0.5 w-14 bg-[#35BDB0]" aria-hidden="true" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#CFE0EE]">
              {config.company.introSummary}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setPreselectedService('Screw compressor servicing');
                  navigate('/contact', 'enquiry-form');
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0877C9] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#075A96] active:bg-[#05487A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Request Servicing</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#35BDB0]/55 bg-[#17343B] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#25D366] hover:bg-[#075A96]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Column 2: Site Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold tracking-tight text-[#8FC9F5]">Navigation</h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.route);
                    }}
                    className="text-sm text-[#CFE0EE] transition-colors hover:text-[#35BDB0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact Details */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold tracking-tight text-[#8FC9F5]">
              Direct Contact
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <span className="block text-xs font-medium text-[#8FC9F5]">Telephone</span>
                <a
                  href={config.contact.telephoneHref}
                  className="font-medium text-white transition-colors hover:text-[#35BDB0]"
                >
                  {config.contact.telephoneDisplay}
                </a>
              </div>
              <div>
                <span className="block text-xs font-medium text-[#8FC9F5]">WhatsApp</span>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-[#25D366]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>{config.contact.whatsappDisplay}</span>
                </a>
              </div>
              <div>
                <span className="block text-xs font-medium text-[#8FC9F5]">Email</span>
                <a
                  href={`mailto:${config.contact.email}`}
                  className="font-medium text-white transition-colors hover:text-[#35BDB0]"
                >
                  {config.contact.email}
                </a>
              </div>
              <div>
                <span className="block text-xs font-medium text-[#8FC9F5]">Location &amp; Coverage</span>
                <span className="block font-medium text-white">{config.contact.location}</span>
                <span className="mt-0.5 block text-xs text-[#D6E5F3]">
                  {config.contact.serviceCoverage}
                </span>
              </div>

              {config.socialLinks.length > 0 && (
                <div className="pt-2">
                  <span className="block text-xs font-medium text-[#8FC9F5]">Social Profiles</span>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    {config.socialLinks.map((social) => (
                      <a
                        key={social.url}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-white hover:text-[#35BDB0]"
                      >
                        {renderSocialIcon(social.platform)}
                        <span>{social.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#2A4C58] pt-8 text-xs text-[#A9C7DC] sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} {config.company.legalName}
            </p>
            <p className="text-[11px] text-[#8FB1C8]">
              Website designed by{' '}
              <a
                href="https://www.aphrotrix.co.zw"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#A9C7DC] underline decoration-[#35BDB0]/50 underline-offset-2 transition-colors hover:text-[#35BDB0] hover:decoration-[#35BDB0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Aphrotrix
              </a>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/service-desk"
              onClick={(e) => {
                e.preventDefault();
                navigate('/service-desk');
              }}
              className="hover:text-white"
            >
              Service Desk
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href="/robots.txt" className="hover:text-white">
              Robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
