import { useSiteConfig } from '../context/SiteConfigContext';
import { getWhatsAppHref } from '../data/siteConfig';
import { WhatsAppIcon } from './SocialIcons';

export function WhatsAppFloatingButton() {
  const { config } = useSiteConfig();

  return (
    <a
      href={getWhatsAppHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${config.company.legalName} (${config.contact.whatsappDisplay})`}
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#B9D2EA] bg-white px-4 py-2 text-sm font-semibold text-[#17343B] shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#25D366] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span>WhatsApp</span>
    </a>
  );
}
