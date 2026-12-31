/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SeoHead } from './components/SeoHead';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { RouterProvider, useRouter } from './context/RouterContext';
import { SiteConfigProvider } from './context/SiteConfigContext';
import { AboutPage } from './pages/AboutPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { ExpertisePage } from './pages/ExpertisePage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceDeskPage } from './pages/ServiceDeskPage';
import { ServicesPage } from './pages/ServicesPage';

function ActivePage() {
  const { currentRoute } = useRouter();

  switch (currentRoute) {
    case '/about':
      return <AboutPage />;
    case '/services':
      return <ServicesPage />;
    case '/projects':
      return <ProjectsPage />;
    case '/industries':
      return <IndustriesPage />;
    case '/expertise':
      return <ExpertisePage />;
    case '/blog':
      return <BlogIndexPage />;
    case '/blog/industrial-air-compressor-maintenance-zimbabwe':
    case '/blog/signs-industrial-air-compressor-needs-repair':
    case '/blog/compressed-air-leaks-industrial-costs':
    case '/blog/industrial-air-compressor-repair-bulawayo':
    case '/blog/industrial-air-compressor-overheating-causes':
    case '/blog/low-industrial-air-compressor-pressure-causes':
    case '/blog/industrial-air-compressor-installation-bulawayo':
    case '/blog/water-in-compressed-air-lines-causes-solutions':
    case '/blog/how-to-choose-industrial-air-compressor':
    case '/blog/rotary-screw-compressor-servicing-zimbabwe':
    case '/blog/rotary-screw-compressor-airend-problems':
    case '/blog/industrial-screw-compressor-electrical-faults':
    case '/blog/how-does-a-rotary-screw-air-compressor-work':
    case '/blog/screw-compressor-oil-carryover-causes':
    case '/blog/screw-compressor-loading-unloading-problems':
    case '/blog/industrial-air-compressor-major-overhaul-zimbabwe':
    case '/blog/rotary-screw-compressor-airend-overhaul-rebuilding':
    case '/blog/industrial-air-compressor-preventative-maintenance-bulawayo':
    case '/blog/industrial-air-compressor-pressure-problems':
    case '/blog/rotary-screw-compressor-excessive-noise-vibration':
    case '/blog/industrial-air-compressor-motor-problems-repairs':
      return <BlogPostPage />;
    case '/contact':
      return <ContactPage />;
    case '/service-desk':
      return <ServiceDeskPage />;
    case '/':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <SiteConfigProvider>
        <SeoHead />
        <div className="flex min-h-screen flex-col bg-white text-[#17343B]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[#075A96] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            <ActivePage />
          </main>
          <Footer />
          <WhatsAppFloatingButton />
        </div>
      </SiteConfigProvider>
    </RouterProvider>
  );
}
