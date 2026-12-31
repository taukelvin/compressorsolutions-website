import { useEffect } from 'react';
import { type AppRoute, useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { getBlogPostByRoute } from '../data/blogPosts';

interface RouteMeta {
  title: string;
  description: string;
  breadcrumbName: string;
}

const ROUTE_META: Record<AppRoute, RouteMeta> = {
  '/': {
    title: 'COMPRESS SYNC SOLUTIONS (PVT) LTD | Screw Compressor Specialists',
    description:
      'Industrial screw compressor installation and commissioning, preventative maintenance, fault diagnosis, component replacement, overhauls, system design, and spare parts in Bulawayo, Zimbabwe. Serving industrial customers throughout Zimbabwe.',
    breadcrumbName: 'Home',
  },
  '/about': {
    title: 'About Us | COMPRESS SYNC SOLUTIONS (PVT) LTD',
    description:
      'About COMPRESS SYNC SOLUTIONS (PVT) LTD in Bulawayo, Zimbabwe — Screw Compressor Specialists serving industrial customers throughout Zimbabwe.',
    breadcrumbName: 'About Us',
  },
  '/services': {
    title: 'Compressor Services | COMPRESS SYNC SOLUTIONS (PVT) LTD',
    description:
      'Compressor installation and commissioning, preventative maintenance, fault diagnosis, component replacement, complete overhauls, compressed-air system design, and spare parts and oils supply.',
    breadcrumbName: 'Compressor Services',
  },
  '/projects': {
    title: 'Projects & Installations | COMPRESS SYNC SOLUTIONS (PVT) LTD',
    description:
      'Industrial compressor and air dryer installation projects by COMPRESS SYNC SOLUTIONS (PVT) LTD. Serving industrial customers throughout Zimbabwe.',
    breadcrumbName: 'Projects & Installations',
  },
  '/industries': {
    title: 'Industries Served | COMPRESS SYNC SOLUTIONS (PVT) LTD',
    description:
      'Industrial compressed air support for manufacturing, mining, food processing, engineering and fabrication, and industrial production throughout Zimbabwe.',
    breadcrumbName: 'Industries Served',
  },
  '/expertise': {
    title: 'Technical Expertise | COMPRESS SYNC SOLUTIONS (PVT) LTD',
    description:
      'Rotary screw compressor installation, commissioning, fault diagnosis, sensor/seal/airend/bearing/controller/valve replacement, complete overhauls, and system design across Kaishan, Kaitain, Ingersoll Rand, CompAir, and Atlas Copco.',
    breadcrumbName: 'Technical Expertise',
  },
  '/blog': {
    title: 'Technical Blog & Maintenance Guides | Compress Sync Solutions',
    description:
      'Practical industrial air compressor maintenance guides and technical insights for manufacturers, workshops and industrial facilities in Bulawayo and throughout Zimbabwe.',
    breadcrumbName: 'Blog',
  },
  '/blog/industrial-air-compressor-maintenance-zimbabwe': {
    title: 'Industrial Air Compressor Maintenance in Zimbabwe | Compress Sync Solutions',
    description:
      'Discover why regular industrial air compressor maintenance is essential for equipment reliability, energy efficiency and reduced production downtime in Zimbabwe.',
    breadcrumbName: 'Why Regular Air Compressor Maintenance Matters for Industrial Operations',
  },
  '/blog/signs-industrial-air-compressor-needs-repair': {
    title: '7 Signs Your Industrial Air Compressor Needs Repair | Zimbabwe',
    description:
      'Learn seven warning signs of industrial air compressor failure, from overheating and unusual noise to pressure fluctuations. Know when to seek professional compressor repairs.',
    breadcrumbName: '7 Warning Signs Your Industrial Air Compressor Needs Immediate Attention',
  },
  '/blog/compressed-air-leaks-industrial-costs': {
    title: 'Compressed Air Leaks: Causes, Costs and Prevention | Zimbabwe',
    description:
      'Discover how compressed air leaks increase electricity costs, reduce system pressure and affect industrial productivity. Learn how businesses can identify and prevent air leaks.',
    breadcrumbName: 'How Compressed Air Leaks Increase Industrial Operating Costs',
  },
  '/blog/industrial-air-compressor-repair-bulawayo': {
    title: 'Industrial Air Compressor Repair in Bulawayo, Zimbabwe | Compress Sync Solutions',
    description:
      'Looking for industrial air compressor repairs in Bulawayo? Learn about common compressor faults, professional diagnosis and reliable repair services.',
    breadcrumbName:
      'Industrial Air Compressor Repair in Bulawayo: Keeping Your Equipment Running Reliably',
  },
  '/blog/industrial-air-compressor-overheating-causes': {
    title: 'Industrial Air Compressor Overheating: Causes and Solutions | Zimbabwe',
    description:
      'Is your industrial air compressor overheating? Understand common causes, warning signs and the importance of professional compressor diagnosis.',
    breadcrumbName:
      'Why Is Your Industrial Air Compressor Overheating? Common Causes and Solutions',
  },
  '/blog/low-industrial-air-compressor-pressure-causes': {
    title: 'Low Air Compressor Pressure: Causes and Solutions | Bulawayo, Zimbabwe',
    description:
      'Experiencing low air compressor pressure? Discover common causes, possible system faults and how professional compressor troubleshooting can help.',
    breadcrumbName:
      'Low Air Compressor Pressure: Common Causes and How to Diagnose the Problem',
  },
  '/blog/industrial-air-compressor-installation-bulawayo': {
    title: 'Industrial Air Compressor Installation in Bulawayo | Zimbabwe',
    description:
      'Planning an industrial air compressor installation in Bulawayo? Understand equipment positioning, ventilation, pipework and system requirements.',
    breadcrumbName: 'Industrial Air Compressor Installation: What Businesses Need to Know',
  },
  '/blog/water-in-compressed-air-lines-causes-solutions': {
    title: 'Water in Compressed Air Lines: Causes and Solutions | Zimbabwe',
    description:
      'Finding water in your compressed air lines? Understand why moisture develops, how it affects industrial equipment and what system checks are important.',
    breadcrumbName: 'Why Is There Water in Your Compressed Air Lines? Causes and Solutions',
  },
  '/blog/how-to-choose-industrial-air-compressor': {
    title: 'How to Choose the Right Industrial Air Compressor | Zimbabwe',
    description:
      'Choosing an industrial air compressor? Learn how to assess air demand, pressure requirements, operating conditions and equipment suitability.',
    breadcrumbName: 'How to Choose the Right Industrial Air Compressor for Your Business',
  },
  '/blog/rotary-screw-compressor-servicing-zimbabwe': {
    title: 'Rotary Screw Compressor Servicing in Zimbabwe | Kaishan, Atlas Copco & More',
    description:
      'Learn what industrial rotary screw compressor servicing involves. Compress Sync Solutions supports Kaishan, Kaitain, Ingersoll Rand, CompAir and Atlas Copco compressors in Bulawayo.',
    breadcrumbName: 'Rotary Screw Air Compressor Servicing: What Industrial Operators Should Know',
  },
  '/blog/rotary-screw-compressor-airend-problems': {
    title: 'Rotary Screw Compressor Airend Problems: Symptoms and Diagnosis',
    description:
      'Learn about rotary screw compressor airend problems, common warning signs and why accurate diagnosis matters for industrial compressor repairs.',
    breadcrumbName: 'Rotary Screw Compressor Airend Problems: Warning Signs and Diagnosis',
  },
  '/blog/industrial-screw-compressor-electrical-faults': {
    title: 'Industrial Air Compressor Electrical Faults: Causes and Diagnosis',
    description:
      'Experiencing industrial air compressor electrical faults? Understand common motor, power supply and control system problems affecting rotary screw compressors.',
    breadcrumbName:
      'Industrial Rotary Screw Compressor Electrical Faults: Causes and Troubleshooting',
  },
  '/blog/how-does-a-rotary-screw-air-compressor-work': {
    title: 'How Does a Rotary Screw Air Compressor Work? | Industrial Compressor Guide',
    description:
      'Understand how an industrial rotary screw air compressor works, including its airend, rotors, oil system, separator and cooling components.',
    breadcrumbName: 'How Does an Industrial Rotary Screw Air Compressor Work?',
  },
  '/blog/screw-compressor-oil-carryover-causes': {
    title: 'Screw Compressor Oil Carryover: Causes and Solutions | Zimbabwe',
    description:
      'Finding oil in your compressed air lines? Understand screw compressor oil carryover, possible separator problems and why accurate diagnosis matters.',
    breadcrumbName: 'Why Is Your Rotary Screw Compressor Carrying Oil Into the Air Lines?',
  },
  '/blog/screw-compressor-loading-unloading-problems': {
    title: 'Screw Compressor Loading and Unloading Problems: Causes and Diagnosis',
    description:
      'Does your rotary screw compressor keep loading and unloading? Understand pressure control, inlet valve problems and common causes of compressor cycling issues.',
    breadcrumbName: 'Why Does Your Rotary Screw Compressor Keep Loading and Unloading?',
  },
  '/blog/industrial-air-compressor-major-overhaul-zimbabwe': {
    title: 'Industrial Air Compressor Major Overhaul in Zimbabwe: What the Process Involves',
    description:
      'Learn what an industrial air compressor major overhaul in Zimbabwe involves, from inspection of the airend, motor and cooling systems to testing, rebuilding and repair-vs-replace decisions.',
    breadcrumbName: 'Industrial Air Compressor Major Overhaul in Zimbabwe: What the Process Involves',
  },
  '/blog/rotary-screw-compressor-airend-overhaul-rebuilding': {
    title: 'Rotary Screw Compressor Airend Overhaul: Bearings, Rotors and Rebuilding',
    description:
      'Learn what a rotary screw compressor airend overhaul involves, including bearing, seal and rotor inspection, clearances, rebuilding vs replacement and signs to seek specialist diagnosis.',
    breadcrumbName: 'Rotary Screw Compressor Airend Overhaul: Bearings, Rotors and Rebuilding',
  },
  '/blog/industrial-air-compressor-preventative-maintenance-bulawayo': {
    title: 'Industrial Air Compressor Preventative Maintenance in Bulawayo, Zimbabwe',
    description:
      'Practical guide to industrial air compressor preventative maintenance in Bulawayo, Zimbabwe — covering scheduled inspections, monitoring, avoiding breakdowns and manufacturer intervals.',
    breadcrumbName: 'Industrial Air Compressor Preventative Maintenance in Bulawayo, Zimbabwe',
  },
  '/blog/industrial-air-compressor-pressure-problems': {
    title: 'Industrial Air Compressor Pressure Problems: Causes, Diagnosis and Solutions',
    description:
      'Diagnose industrial air compressor pressure problems including fluctuations, pressure drops under demand, excessive pressure, control system faults and restricted filters in Zimbabwe.',
    breadcrumbName: 'Industrial Air Compressor Pressure Problems: Causes, Diagnosis and Solutions',
  },
  '/blog/rotary-screw-compressor-excessive-noise-vibration': {
    title: 'Rotary Screw Air Compressor Excessive Noise and Vibration: Causes and Diagnosis',
    description:
      'Learn what causes excessive noise and vibration in industrial rotary screw compressors — from bearing wear and coupling misalignment to cooling fan and airend symptoms — and when to arrange diagnosis.',
    breadcrumbName: 'Rotary Screw Air Compressor Excessive Noise and Vibration: Causes and Diagnosis',
  },
  '/blog/industrial-air-compressor-motor-problems-repairs': {
    title: 'Industrial Air Compressor Motor Problems: Diagnosis and Repair in Zimbabwe',
    description:
      'Understand common electric motor problems in rotary screw compressors including overheating, starting failures, power supply faults, bearing wear and repair vs replacement in Bulawayo and Zimbabwe.',
    breadcrumbName: 'Industrial Air Compressor Motor Problems: Diagnosis and Repair in Zimbabwe',
  },
  '/contact': {
    title: 'Contact Us | COMPRESS SYNC SOLUTIONS (PVT) LTD',
    description:
      'Contact COMPRESS SYNC SOLUTIONS (PVT) LTD in Bulawayo, Zimbabwe. Serving industrial customers throughout Zimbabwe. Call or WhatsApp +263 777 443 154.',
    breadcrumbName: 'Contact Us',
  },
  '/service-desk': {
    title: 'Service Desk Inbox | COMPRESS SYNC SOLUTIONS (PVT) LTD',
    description: 'Authenticated enquiry and attachment portal for COMPRESS SYNC SOLUTIONS (PVT) LTD.',
    breadcrumbName: 'Service Desk',
  },
};

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string): void {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead() {
  const { currentRoute } = useRouter();
  const { config } = useSiteConfig();

  useEffect(() => {
    const meta = ROUTE_META[currentRoute] ?? ROUTE_META['/'];
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${currentRoute === '/' ? '/' : currentRoute}`;

    const activeBlogPost = getBlogPostByRoute(currentRoute);

    document.title = meta.title;
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', activeBlogPost ? 'article' : 'website');
    upsertMeta('property', 'og:site_name', config.company.legalName);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertLink('canonical', canonicalUrl);

    if (activeBlogPost) {
      upsertMeta(
        'name',
        'keywords',
        [activeBlogPost.primaryKeyword, ...activeBlogPost.secondaryKeywords].join(', '),
      );
      upsertMeta('property', 'article:published_time', activeBlogPost.publishedDate);
    } else {
      const existingKeywords = document.querySelector<HTMLMetaElement>('meta[name="keywords"]');
      if (existingKeywords) {
        existingKeywords.remove();
      }
      const existingPublished = document.querySelector<HTMLMetaElement>(
        'meta[property="article:published_time"]',
      );
      if (existingPublished) {
        existingPublished.remove();
      }
    }

    const verificationCode = (
      (import.meta.env.VITE_GOOGLE_SITE_VERIFICATION as string | undefined) || ''
    ).trim();
    if (verificationCode) {
      upsertMeta('name', 'google-site-verification', verificationCode);
    }

    const gaId = ((import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || '').trim();
    if (/^G-[A-Z0-9]+$/i.test(gaId) && !document.getElementById('css-ga4-init')) {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('config', gaId, { anonymize_ip: true });
        const marker = document.createElement('meta');
        marker.id = 'css-ga4-init';
        marker.name = 'css-ga4-configured';
        marker.content = gaId;
        document.head.appendChild(marker);
      } else if (!document.getElementById('css-ga4-script')) {
        const script = document.createElement('script');
        script.id = 'css-ga4-script';
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
        document.head.appendChild(script);

        const inline = document.createElement('script');
        inline.id = 'css-ga4-init';
        inline.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`;
        document.head.appendChild(inline);
      }
    }

    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: config.company.legalName,
      url: origin,
      logo: `${origin}/favicon-512x512.png`,
      slogan: config.company.tagline,
      description: config.company.introSummary,
      telephone: config.contact.telephoneDisplay,
      email: config.contact.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bulawayo',
        addressCountry: 'ZW',
      },
      areaServed: {
        '@type': 'Country',
        name: 'Zimbabwe',
      },
      knowsAbout: [
        'Compressor installation and commissioning',
        'Screw compressor services',
        'Preventative maintenance',
        'Compressor fault diagnosis',
        'Compressor component repair and replacement',
        'Complete screw compressor overhaul services',
        'Compressed-air system design',
        'Compressor spare parts and oils',
      ],
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement:
        currentRoute === '/'
          ? [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` }]
          : activeBlogPost
            ? [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: activeBlogPost.title,
                  item: canonicalUrl,
                },
              ]
            : [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: meta.breadcrumbName,
                  item: canonicalUrl,
                },
              ],
    };

    const schemas: Array<Record<string, unknown>> = [orgSchema, breadcrumbSchema];

    if (activeBlogPost) {
      const absoluteImageUrl = /^https?:\/\//i.test(activeBlogPost.heroImage)
        ? activeBlogPost.heroImage
        : `${origin}${activeBlogPost.heroImage.startsWith('/') ? '' : '/'}${activeBlogPost.heroImage}`;

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: activeBlogPost.title,
        alternativeHeadline: activeBlogPost.seoTitle,
        description: activeBlogPost.metaDescription,
        keywords: [activeBlogPost.primaryKeyword, ...activeBlogPost.secondaryKeywords].join(', '),
        image: absoluteImageUrl,
        inLanguage: 'en-ZW',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        datePublished: activeBlogPost.publishedDate,
        author: {
          '@type': 'Organization',
          name: 'Compress Sync Solutions',
          url: origin,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Compress Sync Solutions',
          url: origin,
          logo: {
            '@type': 'ImageObject',
            url: `${origin}/favicon-512x512.png`,
          },
        },
      });
    }

    let ldScript = document.getElementById('css-structured-data') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'css-structured-data';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(schemas);
  }, [currentRoute, config]);

  return null;
}
