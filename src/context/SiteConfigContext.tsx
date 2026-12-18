import React, { createContext, useContext, useState } from 'react';
import { SITE_CONFIG, type SiteConfig } from '../data/siteConfig';

interface SiteConfigContextValue {
  config: SiteConfig;
  preselectedService: string;
  setPreselectedService: (service: string) => void;
}

const SiteConfigContext = createContext<SiteConfigContextValue | null>(null);

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const [preselectedService, setPreselectedService] = useState('Screw compressor servicing');

  return (
    <SiteConfigContext.Provider
      value={{
        config: SITE_CONFIG,
        preselectedService,
        setPreselectedService,
      }}
    >
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig(): SiteConfigContextValue {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) {
    throw new Error('useSiteConfig must be used inside SiteConfigProvider');
  }
  return ctx;
}
