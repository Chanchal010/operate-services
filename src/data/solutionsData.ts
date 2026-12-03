export interface NavLeafItem {
  id: string;
  label: string;
  href: string;
  description?: string;
}

export interface NavColumnGroup {
  heading?: {
    id: string;
    label: string;
    href: string;
  };
  items: NavLeafItem[];
}

export interface TopNavMenu {
  id: 'solutions' | 'industries' | 'insights' | 'about';
  label: string;
  title: string;
  columns: NavColumnGroup[];
}

export interface LocaleOption {
  code: string;
  country: string;
  lang: string;
  href: string;
  active?: boolean;
}

export interface SolutionCard {
  id: string;
  title: string;
  href: string;
  summary: string;
}

export interface StatMetric {
  id: string;
  target: number;
  suffix: string;
  label: string;
  description: string;
}

export interface IndustryCard {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imagePosition?: string;
  inlineLink?: {
    text: string;
    targetId: string;
  };
}

export interface PageDetailContent {
  id: string;
  category: 'Solutions' | 'Industries' | 'Insights' | 'About Us' | 'Careers' | 'Company';
  title: string;
  subtitle: string;
  summary: string;
  highlights: { title: string; detail: string }[];
  metrics: { value: string; label: string }[];
  rolesOrCapabilities: string[];
}

export const HERO_IMAGE = '/images/hero_aerotek_workers_1794754110578.webp';
export const IMG_MANUFACTURING_SUPPLY = '/images/industry_manufacturing_supply_1794754112500.webp';
export const IMG_CONSTRUCTION_SHIPYARD = '/images/industry_construction_shipyard_1794754109302.webp';
export const IMG_AVIATION_AUTO = '/images/industry_aviation_automotive_1794754112580.webp';
export const IMG_HEALTHCARE_SCIENCE = '/images/industry_healthcare_lifesciences_1794754117210.webp';

export const TOP_UTILITY_LINKS = [
  { id: 'search-jobs', label: 'HIRE BULK STAFF', href: '/hire-workers' },
  { id: 'locations', label: 'PAN-INDIA HUBS', href: '/location' },
  { id: 'contact-us', label: 'REQUEST AUDIT', href: '/request-audit' },
  { id: 'contractor-login', label: 'RATE CALCULATOR', href: '/rate-card-calculator' },
] as const;

export const MAIN_NAV_MENUS: TopNavMenu[] = [
  {
    id: 'solutions',
    label: 'B2B SERVICES',
    title: 'B2B SERVICES',
    columns: [
      {
        heading: {
          id: 'workforce operations-solutions',
          label: 'Fabrication & Shutdowns',
          href: '/services/mig-tig-arc-welder-supply',
        },
        items: [
          {
            id: 'mig-tig-arc-welder-supply',
            label: 'Industrial skilled fabrication & plant trades',
            href: '/services/mig-tig-arc-welder-supply',
            description: 'CLRA Form-VI compliant 24/7 factory & warehouse gate workforce operations with Police PCC.',
          },
          {
            id: 'millwright-fitter-fabricator-supply',
            label: 'Armed tradesmen & veteran engineering',
            href: '/services/millwright-fitter-fabricator-supply',
            description: 'Cash transit, bullion & high-workforce operations plant perimeter protection.',
          },
          {
            id: 'corporate-workforce operations',
            label: 'Corporate & IT Park workforce operations',
            href: '/services/corporate-office-workforce operations',
            description: 'VMS reception workforce operations, CCTV monitoring & female frisking marshals.',
          },
        ],
      },
      {
        heading: {
          id: 'ifm-manpower',
          label: 'IFM & Bulk Manpower',
          href: '/services/integrated-facility-management',
        },
        items: [
          {
            id: 'integrated-facility-management',
            label: 'Integrated Facility Management',
            href: '/services/integrated-facility-management',
            description: 'Consolidated soft housekeeping, MEP engineering & campus maintenance.',
          },
          {
            id: 'loading-unloading-labour',
            label: 'Warehouse & Hamali Gangs',
            href: '/services/loading-unloading-labour',
            description: 'Dedicated dock loading teams, forklift operators & 3PL bay manpower.',
          },
          {
            id: 'contract-payroll-management',
            label: 'CLRA Contract Payroll',
            href: '/services/contract-payroll-management',
            description: '100% Principal Employer indemnity across EPF, ESIC, LWF & Bonus.',
          },
        ],
      },
    ],
  },
  {
    id: 'industries',
    label: 'SECTORS & HUBS',
    title: 'SECTORS & HUBS',
    columns: [
      {
        heading: {
          id: 'wb-corridors',
          label: 'West Bengal Priority Corridors',
          href: '/corridors/kolkata-dankuni-nh19-logistics-corridor',
        },
        items: [
          {
            id: 'kolkata-dankuni',
            label: 'Kolkata–Dankuni NH-19 Logistics',
            href: '/corridors/kolkata-dankuni-nh19-logistics-corridor',
          },
          {
            id: 'uluberia-howrah',
            label: 'Howrah–Uluberia NH-16 Freight Belt',
            href: '/corridors/howrah-uluberia-nh16-freight-corridor',
          },
          {
            id: 'haldia-petrochem',
            label: 'Haldia Dock & Petrochemical Zone',
            href: '/corridors/haldia-petrochemical-dock-corridor',
          },
          {
            id: 'durgapur-asansol',
            label: 'Durgapur–Asansol Steel Belt',
            href: '/corridors/durgapur-asansol-steel-corridor',
          },
        ],
      },
      {
        heading: {
          id: 'industry-verticals',
          label: 'Industry Verticals',
          href: '/sectors',
        },
        items: [
          {
            id: 'manufacturing-plants',
            label: 'Manufacturing & Heavy Engineering',
            href: '/sectors/manufacturing-heavy-engineering',
          },
          {
            id: 'warehousing-logistics',
            label: 'Warehousing, 3PL & Cold Chain',
            href: '/sectors/warehousing-3pl-logistics',
          },
          {
            id: 'it-parks-campuses',
            label: 'IT Parks, Hospitals & Pharma Cleanrooms',
            href: '/sectors/it-ites-corporate-campuses',
          },
        ],
      },
    ],
  },
  {
    id: 'insights',
    label: 'COMPLIANCE & GUIDES',
    title: 'COMPLIANCE & GUIDES',
    columns: [
      {
        heading: {
          id: 'procurement-hub',
          label: 'Enterprise Procurement',
          href: '/procurement',
        },
        items: [
          {
            id: 'compliance-shield',
            label: 'CLRA Form-VI, CLRA, EPF & ESIC Shield',
            href: '/compliance',
            description: 'Zero-default Principal Employer indemnification & Section 7A safety.',
          },
          {
            id: 'rate-card-calculator',
            label: 'WB / MH / KA Wage Calculator',
            href: '/rate-card-calculator',
            description: 'Interactive Zone A/B statutory CTC and minimum wage estimator.',
          },
          {
            id: 'gem-tenders',
            label: 'GeM & PSU Tender Readiness',
            href: '/tenders',
            description: 'Verify ISO, CLRA Form-VI & audited manpower tender credentials.',
          },
        ],
      },
      {
        items: [
          {
            id: 'case-studies',
            label: 'Verified Deployment Case Studies',
            href: '/case-studies',
          },
          {
            id: 'insights-library',
            label: 'Labour Law & IFM Insights',
            href: '/insights',
          },
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'B2B HIRING & COMPANY',
    title: 'B2B HIRING & COMPANY',
    columns: [
      {
        heading: {
          id: 'bulk-hiring-hub',
          label: 'Bulk Blue-Collar Hiring',
          href: '/for-companies',
        },
        items: [
          {
            id: 'for-companies',
            label: 'For Companies (SLAs & Bulk Crew)',
            href: '/for-companies',
          },
          {
            id: 'for-contractors',
            label: 'For EPC & Site Contractors',
            href: '/for-contractors',
          },
          {
            id: 'post-job',
            label: 'Post Bulk Manpower Requirement',
            href: '/post-job',
          },
        ],
      },
      {
        items: [
          {
            id: 'about-operate',
            label: 'About OperateServices India',
            href: '/about',
          },
          {
            id: 'credentials-vault',
            label: 'Statutory Credentials Vault',
            href: '/credentials',
          },
          {
            id: 'contact-desk',
            label: 'Request Custom Site Quote',
            href: '/quote',
          },
        ],
      },
    ],
  },
];

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: 'in-wb', country: 'West Bengal (HQ)', lang: 'EN', href: '/location/state/west-bengal', active: true },
  { code: 'in-mh', country: 'Maharashtra', lang: 'EN', href: '/location/state/maharashtra' },
  { code: 'in-ka', country: 'Karnataka', lang: 'EN', href: '/location/state/karnataka' },
  { code: 'in-pan', country: 'Pan-India (852+ Cities)', lang: 'EN', href: '/location' },
];

export const WORKFORCE_SOLUTIONS_CARDS: SolutionCard[] = [
  {
    id: 'welder-fitter-shutdown-crews',
    title: 'CLRA Form-VI Industrial & Gate workforce operations',
    href: '/services/mig-tig-arc-welder-supply',
    summary:
      'Coupon-tested MIG/TIG/6G welders, Millwright Fitters, Structural Fabricators, SWL Riggers & bulk Khalasi turnaround teams across India.',
  },
  {
    id: 'integrated-facility-management',
    title: 'Integrated Facility Management (IFM)',
    href: '/services/integrated-facility-management',
    summary:
      'Mechanized floor scrubbing, GMP cleanroom housekeeping, STP/WTP operation, and HT/LT electrical engineering under single-invoice SLAs.',
  },
  {
    id: 'warehouse-hamali-logistics',
    title: 'Bulk Warehouse & Hamali Staffing',
    href: '/hire-workers',
    summary:
      'Mobilize 15 to 300+ loaders, forklift operators, pickers, and factory shift helpers across Dankuni, Uluberia, Haldia, Bhiwandi & Chakan.',
  },
  {
    id: 'clra-payroll-compliance',
    title: 'CLRA Payroll & Statutory Shield',
    href: '/compliance',
    summary:
      'Principal Employer protection with live WB Zone A/B, MH & KA minimum wages, EPF 13%, ESIC 3.25%, Bonus & downloadable TRRN/Challan dossiers.',
  },
];

export const IMPACT_STATS: StatMetric[] = [
  {
    id: 'hubs',
    target: 852,
    suffix: '+',
    label: 'Indian Cities & Hubs',
    description:
      'Rapid mobilization infrastructure across 147 West Bengal industrial clusters (Kolkata, Dankuni, Haldia, Durgapur) and 852+ Pan-India logistics and manufacturing cities.',
  },
  {
    id: 'crew',
    target: 14500,
    suffix: '+',
    label: 'Active Deployed Staff',
    description:
      'CLRA Form-VI compliant skilled fabrication & plant trades, IFM housekeeping teams, HT/LT electricians, and warehouse loaders working under verified EPF, ESIC, and CLRA compliance.',
  },
  {
    id: 'slas',
    target: 99.4,
    suffix: '%',
    label: 'Statutory Audit Pass Rate',
    description:
      'Zero Principal Employer Section 7A notices with 100% digital bank NEFT wage disbursal by the 7th of every month and pre-audited monthly ECR challan binders.',
  },
];

export const INDUSTRY_CARDS: IndustryCard[] = [
  {
    id: 'manufacturing-heavy-engineering',
    title: 'Manufacturing & Heavy Steel Plants',
    description:
      'Supporting continuous-process factories across Durgapur, Haldia, Jamshedpur, Chakan, and Peenya with ITI welders, mill helpers, and 24/7 perimeter workforce operations.',
    href: '/sectors/manufacturing-heavy-engineering',
    image: IMG_MANUFACTURING_SUPPLY,
    imagePosition: 'object-left',
  },
  {
    id: 'warehousing-3pl-logistics',
    title: 'Warehousing, 3PL & Cold Chain Hubs',
    description:
      'Dedicated container loading gangs, reach-truck operators, and weighbridge gate workforce operations across NH-16 Uluberia, NH-19 Dankuni, Bhiwandi, and Hoskote.',
    href: '/sectors/warehousing-3pl-logistics',
    image: IMG_MANUFACTURING_SUPPLY,
    imagePosition: 'object-right',
  },
  {
    id: 'it-ites-corporate-campuses',
    title: 'IT Parks, SEZs & Corporate Towers',
    description:
      'Mechanized soft IFM, BMS HVAC chiller maintenance, VMS lobby workforce operations, and horticulture across Salt Lake Sector V, Rajarhat New Town, Whitefield, and BKC.',
    href: '/sectors/it-ites-corporate-campuses',
    image: IMG_HEALTHCARE_SCIENCE,
    imagePosition: 'object-center',
    inlineLink: {
      text: 'Integrated Facility Management',
      targetId: 'integrated-facility-management',
    },
  },
  {
    id: 'pharma-hospitals-cleanrooms',
    title: 'Pharma Cleanrooms & Multi-Specialty Hospitals',
    description:
      'GMP-compliant sanitation teams, patient support ward boys, biomedical waste handling, and sterile corridor access control across Kolkata, Hyderabad & Ahmedabad.',
    href: '/sectors/healthcare-hospitals-pharma',
    image: IMG_HEALTHCARE_SCIENCE,
    imagePosition: 'object-bottom',
  },
  {
    id: 'ports-petrochemicals-terminals',
    title: 'Ports, Petrochemicals & Tank Farms',
    description:
      'Explosive-zone gate monitoring, fire-watch marshals, FIBC drum handling, and HSE-certified turnarounds for Haldia Dock, Paradip, and Dahej corridors.',
    href: '/sectors/ports-petrochemicals-energy',
    image: IMG_CONSTRUCTION_SHIPYARD,
    imagePosition: 'object-left',
  },
  {
    id: 'psu-gem-government-infrastructure',
    title: 'GeM, PSU & Government Campuses',
    description:
      'Audit-ready statutory manpower outsourcing, university campus IFM, and licensed workforce operations contracts structured strictly to GFR & GeM Service Level Agreements.',
    href: '/tenders',
    image: IMG_CONSTRUCTION_SHIPYARD,
    imagePosition: 'object-center',
  },
  {
    id: 'automotive-ev-tier1-plants',
    title: 'Automotive, EV & Ancillary OEMs',
    description:
      'Zero-downtime 3-shift press operators, forklift tuggers, and factory sanitization teams across Singur, Sanand, Chakan, and Oragadam.',
    href: '/sectors/automotive-ev-components',
    image: IMG_AVIATION_AUTO,
    imagePosition: 'object-right',
  },
  {
    id: 'airports-rail-cargo-terminals',
    title: 'Cargo Terminals & Dry Ports (ICD)',
    description:
      'Bonded cargo yard workforce operations, material tally clerks, and terminal facility upkeep around NSCBI Kolkata Air Cargo, Bagdogra, and Durgapur Aerotropolis.',
    href: '/sectors/airports-aviation-cargo',
    image: IMG_AVIATION_AUTO,
    imagePosition: 'object-left',
  },
];

export const PAGE_DETAILS_BY_ID: Record<string, PageDetailContent> = {
  'welder-fitter-shutdown-crews': {
    id: 'welder-fitter-shutdown-crews',
    category: 'Solutions',
    title: 'CLRA Form-VI Industrial & Gate workforce operations',
    subtitle: 'Licensed industrial staffing, Weighbridge Control & 24/7 Rapid Deployment Support',
    summary:
      'OperateServices deploys trade-tested welders, MW fitters, Khalasis, and DISH/NEBOSH safety supervisors tailored for steel plants, refineries, power stations, and EPC sites.',
    highlights: [
      {
        title: '100% Police PCC & Aadhaar Verified',
        detail: 'Complete physical & digital credential dossiers maintained at your site gate before shift induction.',
      },
      {
        title: 'Weighbridge & E-Way Bill Reconciliation',
        detail: 'Trained gate supervisors stop pilferage through dual inward/outward material pass audits.',
      },
    ],
    metrics: [
      { value: '< 4 hrs', label: 'Reliever SLA' },
      { value: '100%', label: 'CLRA Form-VI compliant' },
      { value: '24/7', label: 'Daily Progress DPR & PTW Safety Audits' },
    ],
    rolesOrCapabilities: [
      'Certified MIG / TIG Welder',
      'Armed Ex-Serviceman riggers & fabricators',
      'QC Inspector & Cleanroom Associate',
      'Fire Safety Marshal',
    ],
  },
  'integrated-facility-management': {
    id: 'integrated-facility-management',
    category: 'Solutions',
    title: 'Integrated Facility Management (IFM)',
    subtitle: 'Hard MEP Engineering + Soft Mechanized Housekeeping',
    summary:
      'Unify housekeeping, cleanroom sanitation, HT/LT electrical engineering, chiller maintenance, and horticulture into a single compliant vendor SLA.',
    highlights: [
      {
        title: 'Mechanized Floor & Glass Care',
        detail: 'Ride-on scrubber dryers, industrial vacuums, and biodegradable MSDS chemical dosing.',
      },
      {
        title: 'Licensed MEP & DG Maintenance',
        detail: 'ITI-certified wiremen, HVAC operators, and STP/WTP technicians maintaining 99.8% uptime.',
      },
    ],
    metrics: [
      { value: '18–22%', label: 'Vendor Consolidation Savings' },
      { value: 'Factories Act OH&S', label: 'Safety Standard' },
      { value: '100%', label: 'Digital PPM Logs' },
    ],
    rolesOrCapabilities: [
      'Mechanized Housekeeper',
      'HT/LT Licensed Electrician',
      'HVAC Chiller Operator',
      'Campus Gardener',
    ],
  },
  'bulk-warehouse-manpower': {
    id: 'bulk-warehouse-manpower',
    category: 'Solutions',
    title: 'Bulk Warehouse, Loading & Factory Staffing',
    subtitle: 'Managed Hamali Gangs, Reach Truck Operators & Shift Helpers',
    summary:
      'Zero-friction bulk deployment across West Bengal Zone A/B and Pan-India logistics corridors with dedicated on-site muster supervisors.',
    highlights: [
      {
        title: 'CLRA Form V & PE Shield',
        detail: 'OperateServices acts as compliant contractor with verified EPF TRRN, ESIC Challans, and Bonus reserves.',
      },
      {
        title: '72-Hour Bulk Mobilization',
        detail: 'Ramp 20 to 250+ loaders, packers, and helpers rapidly during festive or plant capacity surges.',
      },
    ],
    metrics: [
      { value: '99.4%', label: 'Shift Roster Fill' },
      { value: '7th', label: 'NEFT Salary Date' },
      { value: '147+', label: 'WB Active Hubs' },
    ],
    rolesOrCapabilities: [
      'Loading / Unloading Gang',
      'Forklift & Reach Truck Driver',
      'RF Picker / Packer',
      'Production Helper',
    ],
  },
};

export function getDetailContent(id: string): PageDetailContent {
  return (
    PAGE_DETAILS_BY_ID[id] ?? {
      id,
      category: 'Solutions',
      title: 'Enterprise B2B Workforce & Facility Solutions',
      subtitle: 'Fabrication & Shutdowns · Integrated Facility Management · Bulk CLRA Manpower',
      summary:
        'Explore OperateServices West Bengal and Pan-India B2B workforce, workforce operations, and facility governance solutions structured around exact statutory minimum wages.',
      highlights: [
        {
          title: 'West Bengal Priority & Pan-India Scale',
          detail: 'Dedicated rapid deployment across Kolkata, Dankuni, Uluberia, Haldia, Durgapur, and 852+ cities nationwide.',
        },
        {
          title: 'Zero Principal Employer Compliance Risk',
          detail: 'Monthly EPF ECR, ESIC Challans, WB LWF, and Police PCC verification delivered automatically.',
        },
      ],
      metrics: [
        { value: '852+', label: 'Indian Cities' },
        { value: '14,500+', label: 'Active Crew' },
        { value: '99.4%', label: 'SLA Fill Rate' },
      ],
      rolesOrCapabilities: [
        'CLRA Form-VI Industrial skilled fabrication & plant trades',
        'Integrated Facility Management (IFM)',
        'Warehouse Loaders & Forklift Operators',
        'HT/LT Electricians & Factory Technicians',
      ],
    }
  );
}
