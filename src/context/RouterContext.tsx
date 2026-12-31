import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type AppRoute =
  | '/'
  | '/about'
  | '/services'
  | '/projects'
  | '/industries'
  | '/expertise'
  | '/blog'
  | '/blog/industrial-air-compressor-maintenance-zimbabwe'
  | '/blog/signs-industrial-air-compressor-needs-repair'
  | '/blog/compressed-air-leaks-industrial-costs'
  | '/blog/industrial-air-compressor-repair-bulawayo'
  | '/blog/industrial-air-compressor-overheating-causes'
  | '/blog/low-industrial-air-compressor-pressure-causes'
  | '/blog/industrial-air-compressor-installation-bulawayo'
  | '/blog/water-in-compressed-air-lines-causes-solutions'
  | '/blog/how-to-choose-industrial-air-compressor'
  | '/blog/rotary-screw-compressor-servicing-zimbabwe'
  | '/blog/rotary-screw-compressor-airend-problems'
  | '/blog/industrial-screw-compressor-electrical-faults'
  | '/blog/how-does-a-rotary-screw-air-compressor-work'
  | '/blog/screw-compressor-oil-carryover-causes'
  | '/blog/screw-compressor-loading-unloading-problems'
  | '/blog/industrial-air-compressor-major-overhaul-zimbabwe'
  | '/blog/rotary-screw-compressor-airend-overhaul-rebuilding'
  | '/blog/industrial-air-compressor-preventative-maintenance-bulawayo'
  | '/blog/industrial-air-compressor-pressure-problems'
  | '/blog/rotary-screw-compressor-excessive-noise-vibration'
  | '/blog/industrial-air-compressor-motor-problems-repairs'
  | '/contact'
  | '/service-desk';

const VALID_ROUTES = new Set<AppRoute>([
  '/',
  '/about',
  '/services',
  '/projects',
  '/industries',
  '/expertise',
  '/blog',
  '/blog/industrial-air-compressor-maintenance-zimbabwe',
  '/blog/signs-industrial-air-compressor-needs-repair',
  '/blog/compressed-air-leaks-industrial-costs',
  '/blog/industrial-air-compressor-repair-bulawayo',
  '/blog/industrial-air-compressor-overheating-causes',
  '/blog/low-industrial-air-compressor-pressure-causes',
  '/blog/industrial-air-compressor-installation-bulawayo',
  '/blog/water-in-compressed-air-lines-causes-solutions',
  '/blog/how-to-choose-industrial-air-compressor',
  '/blog/rotary-screw-compressor-servicing-zimbabwe',
  '/blog/rotary-screw-compressor-airend-problems',
  '/blog/industrial-screw-compressor-electrical-faults',
  '/blog/how-does-a-rotary-screw-air-compressor-work',
  '/blog/screw-compressor-oil-carryover-causes',
  '/blog/screw-compressor-loading-unloading-problems',
  '/blog/industrial-air-compressor-major-overhaul-zimbabwe',
  '/blog/rotary-screw-compressor-airend-overhaul-rebuilding',
  '/blog/industrial-air-compressor-preventative-maintenance-bulawayo',
  '/blog/industrial-air-compressor-pressure-problems',
  '/blog/rotary-screw-compressor-excessive-noise-vibration',
  '/blog/industrial-air-compressor-motor-problems-repairs',
  '/contact',
  '/service-desk',
]);

function normalizePath(pathname: string): AppRoute {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (VALID_ROUTES.has(clean as AppRoute)) {
    return clean as AppRoute;
  }
  return '/';
}

interface RouterContextValue {
  currentRoute: AppRoute;
  navigate: (to: AppRoute, hash?: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: AppRoute, hash?: string) => {
    const targetUrl = hash ? `${to}#${hash}` : to;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentRoute(to);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ currentRoute, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
