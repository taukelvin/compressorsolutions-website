import diagnosticsImg from '../assets/images/compressor_maintenance_diagnostics_1796231038832.jpg';
import heroRoomImg from '../assets/images/hero_compressor_room_1796231037331.jpg';
import plantPipingImg from '../assets/images/industrial_plant_piping_1796231039353.jpg';
import miningStationImg from '../assets/images/mining_air_station_1796231040507.jpg';
import overhaulBenchImg from '../assets/images/overhaul_airend_workshop_1796231038727.jpg';
import screwRotorImg from '../assets/images/screw_element_rotor_1796231036956.jpg';
import installCompressorCabinetImg from '../assets/projects/install_compressor_cabinet.jpg';
import installDigitalControllerImg from '../assets/projects/install_digital_controller.jpg';
import installDryerControlPanelImg from '../assets/projects/install_dryer_control_panel.jpg';
import installPipeworkValveImg from '../assets/projects/install_pipework_valve.jpg';

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  summary: string;
  scopePoints: string[];
  image: string;
  imageAlt: string;
}

export interface ProjectPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectVideo {
  src: string;
  poster: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  category: string;
  title: string;
  description: string;
  scopePoints: string[];
  photos: ProjectPhoto[];
  video: ProjectVideo;
  videoTitle?: string;
  ctaLabel?: string;
  enquiryService?: string;
  galleryFit?: 'cover' | 'contain';
}

export interface IndustryItem {
  id: string;
  number: string;
  name: string;
  demandProfile: string;
  typicalApplications: string[];
  airSystemFocus: string;
}

export interface TechnicalLeadProfile {
  name: string;
  title: string;
  biographyParagraphs: string[];
  qualificationsAndTraining: Array<{
    label: string;
    detail: string;
  }>;
  experienceHighlights: string[];
}

export interface ExpertiseSection {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
}

export interface SparePartsConfig {
  title: string;
  summary: string;
  items: string[];
  note: string;
}

export interface SiteConfig {
  company: {
    legalName: string;
    shortName: string;
    positioning: string;
    tagline: string;
    introSummary: string;
    heroHeadline: string;
    heroSubheadline: string;
  };
  contact: {
    telephoneDisplay: string;
    telephoneHref: string;
    whatsappDisplay: string;
    whatsappDigits: string;
    whatsappDefaultMessage: string;
    email: string;
    location: string;
    serviceCoverage: string;
  };
  socialLinks: Array<{
    platform: 'linkedin' | 'facebook' | 'instagram';
    label: string;
    url: string;
  }>;
  technicalLead: TechnicalLeadProfile;
  brandsServiced: string[];
  componentRepairItems: string[];
  spareParts: SparePartsConfig;
  services: ServiceItem[];
  projects: ProjectItem[];
  industries: IndustryItem[];
  expertiseSections: ExpertiseSection[];
}

export const IMAGES = {
  heroRoom: heroRoomImg,
  screwRotor: screwRotorImg,
  diagnostics: diagnosticsImg,
  overhaulBench: overhaulBenchImg,
  plantPiping: plantPipingImg,
  miningStation: miningStationImg,
} as const;

export const SITE_CONFIG: SiteConfig = {
  company: {
    legalName: 'COMPRESS SYNC SOLUTIONS (PVT) LTD',
    shortName: 'COMPRESS SYNC SOLUTIONS',
    positioning: 'Screw Compressor Specialists',
    tagline: 'We keep you pressurized.',
    introSummary:
      'COMPRESS SYNC SOLUTIONS (PVT) LTD is an industrial compressed air engineering service company based in Bulawayo, Zimbabwe, serving industrial customers throughout Zimbabwe with rotary screw compressor servicing, preventative maintenance, installation and commissioning, fault diagnosis, component repair and replacement, complete compressor overhauls, compressed-air system design, and spare parts and oils supply.',
    heroHeadline: 'Screw Compressor Specialists Keeping Your Plant Pressurized',
    heroSubheadline:
      'Industrial rotary screw compressor installation and commissioning, preventative maintenance, fault diagnosis, component repairs, complete overhauls, compressed-air system design, and spare parts supply. Serving industrial customers throughout Zimbabwe.',
  },
  contact: {
    telephoneDisplay: '+263 777 443 154',
    telephoneHref: 'tel:+263777443154',
    whatsappDisplay: '+263 777 443 154',
    whatsappDigits: '263777443154',
    whatsappDefaultMessage:
      'Hello Compress Sync Solutions, I would like to enquire about your compressor services.',
    email: 'compresssales@gmail.com',
    location: 'Bulawayo, Zimbabwe',
    serviceCoverage: 'Serving industrial customers throughout Zimbabwe.',
  },
  socialLinks: [],
  technicalLead: {
    name: 'Sibonginkosi Ndlovu',
    title: 'Lead Compressor Technician | Class 1 Fitter & Turner',
    biographyParagraphs: [
      'Sibonginkosi Ndlovu serves as Lead Compressor Technician at COMPRESS SYNC SOLUTIONS (PVT) LTD. A qualified Class 1 Fitter & Turner, he completed his apprenticeship training in 2014 and brings five years of practical compressor experience.',
      'Sibonginkosi completed specialist compressor training through D&R Compressor Services in South Africa in 2020. This training forms part of his professional technical background and specialist knowledge of industrial screw compressors.',
      'His technical focus covers industrial compressor installation and commissioning, preventative maintenance, root-cause fault diagnosis, component repair and replacement, and complete rotary screw compressor overhauls.',
    ],
    qualificationsAndTraining: [
      {
        label: 'Class 1 Fitter & Turner Qualification',
        detail: 'Trade-qualified Class 1 Fitter & Turner; completed apprenticeship training in 2014.',
      },
      {
        label: 'Specialist Compressor Training (2020)',
        detail: 'Completed specialist compressor training in 2020 through D&R Compressor Services in South Africa as part of his professional technical background.',
      },
      {
        label: 'Five Years of Compressor Experience',
        detail: 'Practical industrial experience across rotary screw compressor servicing, preventative maintenance, fault diagnosis, and breakdown repairs.',
      },
      {
        label: 'Installation, Component Replacement & Overhauls',
        detail: 'Electrical and compressed-air piping installation, parameter commissioning, sensor/seal/airend/bearing/controller/valve replacement, and complete overhauls.',
      },
    ],
    experienceHighlights: [
      'Class 1 Fitter & Turner — apprenticeship training completed in 2014',
      'Specialist compressor training completed in 2020 (D&R Compressor Services, South Africa)',
      'Five years of industrial rotary screw compressor experience',
      'Installation and commissioning, fault diagnosis, component replacement, and complete compressor overhauls',
    ],
  },
  brandsServiced: [
    'Kaishan',
    'Kaitain',
    'Ingersoll Rand',
    'CompAir',
    'Atlas Copco',
  ],
  componentRepairItems: [
    'Compressor sensors',
    'Seals',
    'Airends',
    'Bearings',
    'Controllers',
    'Valves',
  ],
  spareParts: {
    title: 'Compressor Spare Parts & Consumables',
    summary:
      'COMPRESS SYNC SOLUTIONS (PVT) LTD supplies compressor spare parts and oils to support scheduled servicing, preventative maintenance, and corrective mechanical repairs for industrial compressed-air plants.',
    items: [
      'Compressor oils supplied for rotary screw compressor servicing and oil changes',
      'Replacement compressor spare parts and wear components for maintenance and repairs',
      'Support for components including sensors, seals, airends, bearings, controllers, and valves',
      'Consumable and part identification based on your compressor equipment requirements',
    ],
    note: 'Contact our service desk with your compressor unit details to enquire about spare parts and compressor oils.',
  },
  services: [
    {
      id: 'servicing',
      number: '01',
      slug: 'screw-compressor-servicing',
      title: 'Screw compressor servicing',
      summary:
        'Scheduled servicing for rotary screw air compressors, replacing air intake filters, oil filters, air-oil separator elements, and compressor oils alongside mechanical operating checks.',
      scopePoints: [
        'Air filter, oil filter, and air-oil separator element replacement',
        'Compressor oil change and lubricant circuit inspection',
        'Drive belt, coupling, and cooler exterior inspection and cleaning',
        'Load/unload pressure and operating temperature checks',
      ],
      image: IMAGES.heroRoom,
      imageAlt:
        'Industrial rotary screw air compressor plant room with multi-unit compressors and overhead distribution manifold prepared for scheduled servicing',
    },
    {
      id: 'preventative-maintenance',
      number: '02',
      slug: 'preventative-maintenance',
      title: 'Preventative maintenance',
      summary:
        'Scheduled preventative compressor maintenance designed to support long-term equipment reliability, detect wear early, and reduce unexpected breakdowns across production shifts.',
      scopePoints: [
        'Scheduled inspection programs supporting consistent equipment reliability',
        'Early detection of thermal, sealing, and mechanical wear to reduce unexpected breakdowns',
        'Intake, minimum pressure, blowdown, and thermostatic valve inspection',
        'Condensate drainage, oil cooler heat-transfer, and air-oil circuit checks',
      ],
      image: IMAGES.plantPiping,
      imageAlt:
        'Industrial compressed air plant with vertical air receiver tanks, inline filtration manifolds, dryers, and stainless header piping for preventative maintenance',
    },
    {
      id: 'installation-commissioning',
      number: '03',
      slug: 'compressor-installation-and-commissioning',
      title: 'Compressor installation and commissioning',
      summary:
        'Professional industrial compressor installation and commissioning covering mechanical placement, utility hookups, parameter setup, and verified operational handover.',
      scopePoints: [
        'Electrical power connections and protective starter/control checks',
        'Compressed-air pressure piping connections and dryer/filter integration',
        'Setting and adjusting operating pressures for plant demand',
        'Setting voltage limits and operating temperature parameters prior to handover',
      ],
      image: installDryerControlPanelImg,
      imageAlt:
        'Industrial air dryer, electrical control panel, isolation valves, and compressed-air pipework during compressor installation and commissioning',
    },
    {
      id: 'fault-diagnosis',
      number: '04',
      slug: 'compressor-fault-diagnosis',
      title: 'Compressor fault diagnosis',
      summary:
        'Systematic root-cause troubleshooting for high discharge temperature trips, oil carry-over, failure to build pressure, abnormal mechanical noise, and electrical control faults.',
      scopePoints: [
        'High-temperature shutdown and cooling circuit investigation',
        'Separator differential pressure and oil carry-over fault tracing',
        'Compressor sensor, controller, pressure switch, and solenoid checks',
        'Clear technical fault findings prior to corrective repairs',
      ],
      image: IMAGES.screwRotor,
      imageAlt:
        'Precision-machined helical male and female rotary screw compressor rotors inspected during mechanical fault diagnosis',
    },
    {
      id: 'breakdown-repairs',
      number: '05',
      slug: 'compressor-breakdown-repairs',
      title: 'Compressor breakdown repairs',
      summary:
        'Corrective mechanical and pneumatic repairs plus targeted component repair and replacement for tripped, leaking, or non-pressurizing rotary screw compressors.',
      scopePoints: [
        'Repair and replacement of compressor sensors, controllers, and valves',
        'Replacement of seals, bearings, airends, hoses, oil coolers, and gaskets',
        'Electrical starter, voltage limit, and control fault troubleshooting',
        'Post-repair pressure build-up and operational load verification',
      ],
      image: IMAGES.diagnostics,
      imageAlt:
        'Open industrial rotary screw air compressor cabinet showing internal mechanical components including airend housing, intake valve, oil separator canister, braided oil lines, and pressure gauge',
    },
    {
      id: 'overhaul-services',
      number: '06',
      slug: 'screw-compressor-overhaul-services',
      title: 'Screw compressor overhaul services',
      summary:
        'Complete screw compressor overhaul services encompassing dismantling, detailed mechanical inspection, component replacement, precision reassembly, and operational testing.',
      scopePoints: [
        'Complete dismantling of the rotary screw compressor assembly and airend',
        'Detailed inspection of rotor housings, shafts, valves, and wear surfaces',
        'Component replacement including bearings, seals, airends, valves, and sensors',
        'Precision reassembly, drive alignment checks, and controlled load testing',
      ],
      image: IMAGES.overhaulBench,
      imageAlt:
        'Disassembled rotary screw compressor airend housing, twin helical screw rotors, angular contact bearings, dial indicator, and calibration tools on a workshop overhaul bench',
    },
    {
      id: 'system-design',
      number: '07',
      slug: 'compressed-air-system-design',
      title: 'Compressed-air system design',
      summary:
        'Technical compressed-air system design supporting efficient compressor room layout, downstream air treatment integration, and dependable distribution pipework.',
      scopePoints: [
        'Compressor room layout planning for ventilation, access, and servicing',
        'Integration of compressors, air receivers, air dryers, and inline filtration',
        'Compressed-air pressure piping routing and isolation valve arrangement',
        'System configuration aligned to industrial plant pressure requirements',
      ],
      image: IMAGES.miningStation,
      imageAlt:
        'Heavy-duty stationary rotary screw air compressor package on concrete plinth with flanged steel discharge piping and isolation valves',
    },
    {
      id: 'maintenance-support',
      number: '08',
      slug: 'compressor-maintenance-and-technical-support',
      title: 'Compressor maintenance and technical support',
      summary:
        'Ongoing technical support, equipment condition assessments, and spare-parts and compressor oil supply guidance for single and multi-unit industrial installations.',
      scopePoints: [
        'Technical condition assessments for operating rotary screw units',
        'Spare parts, compressor oils, and consumable requirement identification',
        'Support for air receivers, air dryers, and inline filtration systems',
        'Practical recommendations for compressor room reliability and upkeep',
      ],
      image: installCompressorCabinetImg,
      imageAlt:
        'Industrial rotary screw air compressor cabinet installation with lockable service doors and ventilation grille',
    },
  ],
  projects: [
    {
      id: 'industrial-compressor-air-dryer-installation',
      number: '01',
      slug: 'industrial-compressor-and-air-dryer-installation',
      category: 'Compressed Air Installation',
      title: 'Industrial Compressor & Air Dryer Installation',
      description:
        'Installation of a new industrial air compressor and air dryer, including their integration into an industrial compressed-air installation.',
      scopePoints: [
        'Placement and setup of the new industrial rotary screw air compressor cabinet',
        'Installation of the air dryer unit and twin inline air filtration assemblies',
        'Integration of galvanized discharge pipework and isolation ball valves',
        'Electrical control panel mounting and compressor digital controller setup',
      ],
      photos: [
        {
          id: 'compressor-cabinet',
          src: installCompressorCabinetImg,
          alt: 'New industrial rotary screw air compressor cabinet with lockable access doors and perforated ventilation grille',
          caption: 'Compressor Cabinet & Ventilation Enclosure',
        },
        {
          id: 'digital-controller',
          src: installDigitalControllerImg,
          alt: 'Industrial air compressor cabinet showing digital control panel, emergency stop button, and access panels',
          caption: 'Compressor Digital Control Panel & Service Doors',
        },
        {
          id: 'dryer-and-panel',
          src: installDryerControlPanelImg,
          alt: 'Installed industrial air dryer unit connected to electrical control panel, isolation valves, and inline air filters',
          caption: 'Air Dryer, Electrical Control Panel & Inline Filters',
        },
        {
          id: 'pipework-and-valve',
          src: installPipeworkValveImg,
          alt: 'Galvanized steel discharge pipework elbow and brass isolation valve integrated with industrial air compressor enclosures',
          caption: 'Discharge Pipework & Brass Isolation Valve',
        },
      ],
      video: {
        src: '/assets/aistudio/VID-20261204-WA0008_546fe3b5.mp4',
        poster: installDigitalControllerImg,
        caption: 'Walkthrough video of the installed industrial compressor, air dryer, control panel, and compressed-air pipework.',
      },
    },
    {
      id: '90kw-industrial-compressor-minor-service',
      number: '02',
      slug: '90kw-industrial-compressor-minor-service',
      category: 'Screw Compressor Servicing',
      title: '90 kW Industrial Compressor – Minor Service',
      description:
        'Minor servicing performed on a 90 kW industrial screw compressor, followed by startup and operational verification.',
      scopePoints: [
        'Minor servicing performed on a 90 kW industrial screw compressor',
        'Internal inspection of air-oil separator tank, drive motor, coupling housing, and screw airend',
        'Post-service controller startup and operational verification',
      ],
      photos: [
        {
          id: 'minor-service-internal-cabinet',
          src: '/assets/aistudio/IMG-20261207-WA0007_da3b164e.jpg',
          alt: 'Open 90 kW industrial screw compressor enclosure showing internal air-oil separator tank, screw airend, braided hoses, and discharge piping',
          caption: 'Internal Air-Oil Separator, Airend & Discharge Piping',
        },
        {
          id: 'minor-service-drive-motor',
          src: '/assets/aistudio/IMG-20261207-WA0006_b1a7f885.jpg',
          alt: 'Internal side view of 90 kW industrial screw compressor electric drive motor, coupling housing, intake ducting, and screw airend assembly',
          caption: 'Drive Motor, Coupling Housing & Screw Airend Assembly',
        },
      ],
      video: {
        src: '/assets/aistudio/VID-20261207-WA0008_5f64e1e9.mp4',
        poster: '/assets/aistudio/IMG-20261207-WA0007_da3b164e.jpg',
        caption: 'Original startup and operational verification video recorded on the 90 kW compressor controller after minor servicing.',
      },
      videoTitle: 'Startup & Operational Verification Video',
      ctaLabel: 'Request Compressor Servicing',
      enquiryService: 'Screw compressor servicing',
      galleryFit: 'contain',
    },
  ],
  industries: [
    {
      id: 'manufacturing',
      number: '01',
      name: 'Manufacturing',
      demandProfile: 'Continuous pneumatic actuation, automated production machinery, and plant air distribution.',
      typicalApplications: [
        'Pneumatic cylinders, clamping fixtures, and assembly tooling',
        'Automated packaging, labelling, and material handling lines',
        'Consistent plant header pressure across production shifts',
      ],
      airSystemFocus: 'Target sector — dependable compressor servicing to reduce unplanned production stoppages.',
    },
    {
      id: 'mining',
      number: '02',
      name: 'Mining & Mineral Processing',
      demandProfile: 'Dusty, high-ambient operating conditions placing heavy demands on intake filtration and cooling circuits.',
      typicalApplications: [
        'Processing plant pneumatic valves and instrumentation',
        'Mine workshop air tools and maintenance bays',
        'Dust-collector pulse-jet cleaning manifolds',
      ],
      airSystemFocus: 'Target sector — thermal stability, filtration upkeep, and reliable mechanical performance.',
    },
    {
      id: 'food-processing',
      number: '03',
      name: 'Food & Beverage Processing',
      demandProfile: 'Clean, dry compressed air requirements across packaging, sorting, and hygienic plant utilities.',
      typicalApplications: [
        'Bottling, sealing, and automated packaging machines',
        'Pneumatic conveying and process valve actuation',
        'Downstream dryer and coalescing filtration maintenance',
      ],
      airSystemFocus: 'Target sector — air-oil separator integrity and effective condensate control.',
    },
    {
      id: 'engineering-fabrication',
      number: '04',
      name: 'Engineering & Fabrication',
      demandProfile: 'Intermittent high-flow air demand for cutting, grinding, surface preparation, and workshop tooling.',
      typicalApplications: [
        'CNC plasma assist air and heavy pneumatic workshop tools',
        'Abrasive blasting and industrial spray-painting booths',
        'Metal-forming presses and pneumatic clamping stations',
      ],
      airSystemFocus: 'Target sector — reliable pressure delivery and unloader valve regulation.',
    },
    {
      id: 'industrial-production',
      number: '05',
      name: 'Industrial Production',
      demandProfile: 'Extended-hour utility air plants supporting plastics moulding, textiles, timber, and general processing.',
      typicalApplications: [
        'Blow moulding, extrusion cooling, and pneumatic transfer',
        'Process instrumentation and automated control air',
        'Multi-compressor plant room air supply continuity',
      ],
      airSystemFocus: 'Target sector — scheduled servicing and preventative wear-part replacement.',
    },
    {
      id: 'other-operations',
      number: '06',
      name: 'Other Compressed-Air-Dependent Operations',
      demandProfile: 'Commercial workshops, fleet maintenance centres, agricultural processing, and utility facilities.',
      typicalApplications: [
        'Automotive, tyre, and heavy fleet service workshops',
        'Milling, seed handling, and agricultural processing plants',
        'Standby compressed air packages for critical site utilities',
      ],
      airSystemFocus: 'Target sector — practical maintenance scaled to individual or multi-unit plants.',
    },
  ],
  expertiseSections: [
    {
      id: 'compressor-types',
      number: '01',
      title: 'Rotary Screw Compressor & System Design Focus',
      summary:
        'Technical delivery centred on stationary industrial rotary screw air compressor packages, downstream air treatment, and compressed-air system design.',
      items: [
        'Oil-injected fixed-speed and Variable Speed Drive (VSD) rotary screw air compressors',
        'Compressed-air system design covering compressor room layout and distribution pipework',
        'Belt-driven and direct-coupled rotary screw assemblies',
        'Integration of air receivers, air dryers, and inline filtration manifolds',
      ],
    },
    {
      id: 'installation-commissioning',
      number: '02',
      title: 'Installation, Commissioning & Parameter Setup',
      summary:
        'Industrial compressor installation and commissioning from utility hookups through verified pressure, electrical, and thermal parameter configuration.',
      items: [
        'Electrical power connections and protective starter and control circuit checks',
        'Compressed-air pressure piping connections and dryer/filtration integration',
        'Setting and adjusting operating pressures to match plant air demand',
        'Setting voltage limits and operating temperature parameters prior to commissioning handover',
      ],
    },
    {
      id: 'component-overhaul',
      number: '03',
      title: 'Component Repair, Replacement & Complete Overhauls',
      summary:
        'Targeted replacement of critical compressor components alongside complete rotary screw compressor overhauls from dismantling to operational load testing.',
      items: [
        'Component repair and replacement: compressor sensors, seals, airends, bearings, controllers, and valves',
        'Complete overhaul workflow: dismantling, inspection, component replacement, reassembly, and testing',
        'High-temperature trip, oil cooling circuit, and separator differential pressure fault diagnosis',
        'Scheduled preventative maintenance supporting equipment reliability and reducing unexpected breakdowns',
      ],
    },
  ],
};

export function getWhatsAppHref(customMessage?: string): string {
  const message = customMessage || SITE_CONFIG.contact.whatsappDefaultMessage;
  return `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
