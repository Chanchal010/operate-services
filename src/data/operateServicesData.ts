import type { JobPosting } from '../utils/jobs';

export interface InsightArticle {
  id: string;
  date: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  takeaways: string[];
  body: string[];
}

export interface TestimonialItem {
  id: string;
  heading: string;
  quote: string;
  attribution: string;
  role: string;
  image: string;
  imageAlt: string;
}

export interface SolutionTrack {
  id: string;
  number: string;
  title: string;
  summary: string;
  metrics: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  state: string;
  region: string;
  address: string;
  phone: string;
  specialties: string[];
}

export const HERO_IMAGE = '/images/hero_workforce_team_1794749051365.webp';
export const WELDING_IMAGE = '/images/welding_sparks_industrial_1794749052787.webp';
export const VIDEO_POSTER_IMAGE = '/images/rise_video_poster_1794749055176.webp';
export const WAREHOUSE_IMAGE = '/images/partnership_warehouse_1794749053094.webp';
export const ENGINEERING_IMAGE = '/images/partnership_engineering_1794749054885.webp';

export const QUICK_SEARCH_ROLES = [
  'Certified MIG / TIG Welder',
  'Warehouse Loader (Hamali)',
  'Factory Helper & Welder',
  'HT/LT Industrial Electrician',
  'Housekeeping Supervisor',
];

export const JOBS_DATA: JobPosting[] = [
  {
    id: 'os-101',
    title: 'CLRA Form-VI compliant Industrial skilled fabrication & plant trades',
    category: 'Skilled Trades',
    location: 'Dankuni, West Bengal',
    zip: '712311',
    employmentType: 'Full-Time Contract',
    shift: 'Rotating 8-Hour Shift (Zone A Gazette)',
    hourlyMin: 10558,
    hourlyMax: 14500,
    summary:
      'Deploy at Grade-A 3PL logistics parks and cold-chain weighbridge gates across Dankuni & NH-19 freight corridors with full EPF, ESIC, and WB statutory wages.',
    requirements: [
      'Valid Police Verification & Aadhaar KYC',
      '2+ years structural/pipe welding or factory maintenance experience',
      'Basic visitor & vehicle movement register logging',
    ],
    postedDaysAgo: 1,
  },
  {
    id: 'os-102',
    title: 'Warehouse Loader, Unloader & Hamali Crew Lead',
    category: 'Logistics',
    location: 'Uluberia & Dhulagarh, WB',
    zip: '711316',
    employmentType: 'Contract-to-Hire',
    shift: 'Day / Night Fulfillment Shift',
    hourlyMin: 11615,
    hourlyMax: 16200,
    summary:
      'Coordinate container destuffing, pallet stacking, and dock loading teams inside ESR Uluberia and NH-16 3PL logistics parks.',
    requirements: [
      'Experience supervising 10–30 person Hamali / loading crews',
      'Manual & pallet-jack handling safety compliance',
      'Attendance & dock turnaround sheet reporting',
    ],
    postedDaysAgo: 1,
  },
  {
    id: 'os-103',
    title: 'Licensed Industrial Electrician (HT/LT & DG)',
    category: 'Engineering',
    location: 'Haldia Industrial Zone, WB',
    zip: '721602',
    employmentType: 'Direct Placement',
    shift: '1st Shift (8:00 AM – 4:30 PM)',
    hourlyMin: 16500,
    hourlyMax: 24500,
    summary:
      'Operate and maintain 11kV/415V HT-LT electrical panels, MCC feeders, and industrial DG backup generators across petrochemical and factory campuses.',
    requirements: [
      'Valid State Wireman Permit / ITI Electrician credential',
      '3+ years factory HT/LT panel & DG maintenance experience',
      'LOTO & electrical earthing safety discipline',
    ],
    postedDaysAgo: 2,
  },
  {
    id: 'os-104',
    title: 'Mechanized Housekeeping & IFM Floor Supervisor',
    category: 'Manufacturing',
    location: 'Salt Lake Sector V, Kolkata',
    zip: '700091',
    employmentType: 'Full-Time Contract',
    shift: '1st Shift (7:00 AM – 3:30 PM)',
    hourlyMin: 12777,
    hourlyMax: 18500,
    summary:
      'Lead Soft Facility Management operations, ride-on scrubber fleets, chemical dilution checklists, and pantry support teams at IT/ITES corporate towers.',
    requirements: [
      '2+ years Soft IFM supervision in IT parks or hospitals',
      'Familiarity with ride-on scrubber-driers & hygiene audits',
      'Roster management & daily handover checklists',
    ],
    postedDaysAgo: 2,
  },
  {
    id: 'os-105',
    title: 'ITI Welder, Fitter & Karkhana Line Operator',
    category: 'Manufacturing',
    location: 'Howrah & Durgapur, WB',
    zip: '711101',
    employmentType: 'Contract-to-Hire',
    shift: 'Day / Evening Plant Shift',
    hourlyMin: 12777,
    hourlyMax: 19800,
    summary:
      'Execute structural fabrication, MIG/ARC welding, and continuous factory assembly line operations across steel and foundry clusters in Howrah and Durgapur.',
    requirements: [
      'ITI Fitter / Welder certificate or verified workshop experience',
      'Ability to follow fabrication drawings and PPE mandates',
      'Immediate joining readiness for continuous plant shifts',
    ],
    postedDaysAgo: 3,
  },
  {
    id: 'os-106',
    title: 'Commercial HVAC, Chiller & Cold Storage Mechanic',
    category: 'Engineering',
    location: 'Kalyani & Noida NCR',
    zip: '741235',
    employmentType: 'Direct Placement',
    shift: 'Rotating Technical AMC Shift',
    hourlyMin: 15500,
    hourlyMax: 23000,
    summary:
      'Preventive and breakdown maintenance for industrial chillers, VRF systems, and pharma/agro cold-storage refrigeration rooms.',
    requirements: [
      'ITI RAC / HVAC certification',
      'Experience on Freon/Ammonia cold room & chiller plants',
      'Logbook temperature & compressor pressure verification',
    ],
    postedDaysAgo: 4,
  },
];

export const INSIGHTS_DATA: InsightArticle[] = [
  {
    id: 'epf-section-7a-audit-shield',
    date: 'November 2026',
    category: 'Statutory Compliance',
    readTime: '6 min read',
    title: 'EPF Section 7A & Principal Employer Liability: Auditing Your Manpower Partner',
    excerpt:
      'How CFOs and plant HR heads eliminate vicarious financial liability under EPF Act 1952 and CLRA Act 1970 with verifiable monthly ECR & TRRN compliance packs.',
    takeaways: [
      'Principal employers remain co-liable for contractor EPF/ESIC defaults under CLRA Sec 21(4).',
      'Every monthly invoice must include UAN-mapped ECR challans, TRRN receipts, and NEFT salary proofs.',
      'Transparent Zone A/B statutory billing prevents broker undercutting and gate stoppages.',
    ],
    body: [
      'Many enterprise buyers assume hiring an outside manpower contractor automatically transfers statutory liability. Under Indian labour law (CLRA Act Section 21(4) and EPF Act Section 7A), the Principal Employer remains jointly accountable if a vendor defaults on wages or PF.',
      'OperateServices eliminates audit blind spots by delivering an auditable monthly compliance dossier alongside every invoice—covering bank UTR wage transfers, EPFO ECR challans, ESIC 3.25% contributions, and West Bengal LWF filings.',
    ],
  },
  {
    id: 'wb-zone-a-b-wage-guide',
    date: 'November 2026',
    category: 'West Bengal Payroll',
    readTime: '5 min read',
    title: 'West Bengal Minimum Wages (Zone A vs. Zone B): Jul–Dec 2026 Employer Cost Floor',
    excerpt:
      'Break down official Labour Commissionerate VDA schedules across Municipal Corporations vs. rural industrial pockets plus mandatory 13% EPF, 3.25% ESIC & 8.33% Bonus.',
    takeaways: [
      'WB VDA revisions occur every January and July under State Labour Commissionerate notifications.',
      'Zone A (Municipalities/IT Parks) vs. Zone B wage classification protects plant budgets legally.',
      'Use our live Rate Card Calculator to validate vendor bids before awarding annual rate contracts.',
    ],
    body: [
      'Accepting abnormally low L1 manpower bids that pay below the statutory Zone A or Zone B floor leads directly to worker/technician attrition, union friction, and statutory penalty notices.',
      'By anchoring procurement contracts directly to West Bengal Labour Commissionerate schedules, enterprises achieve stable multi-shift attendance and 100% inspection readiness.',
    ],
  },
  {
    id: 'single-vendor-ifm-warehouse-scale',
    date: 'October 2026',
    category: 'Industrial Operations',
    readTime: '5 min read',
    title: 'Consolidating workforce operations, Mechanized Housekeeping & Hamali Crews Under One IFM SLA',
    excerpt:
      'How 3PL logistics parks in Dankuni and Uluberia cut vendor friction and dock turnaround delays by unifying workforce operations, cleaners, loaders, and MEP tech teams.',
    takeaways: [
      'Single-vendor IFM removes coordination gaps between gate workforce operations and loading dock gangs.',
      'Mechanized scrubber-driers cut IT park & cleanroom floor depreciation substantially.',
      'Embedded cluster supervisors maintain < 4-hour escalation and 98%+ shift fill rates.',
    ],
    body: [
      'Managing five separate micro-contractors for skilled fabrication & plant trades, warehouse loaders, housekeeping staff, and shift electricians creates fragmented accountability and duplicated compliance audits.',
      'OperateServices unifies all B2B manpower, Fabrication & Shutdowns, and technical MEP operations under one consolidated GST invoice and SLA command framework across West Bengal and Pan-India.',
    ],
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    heading: 'Verified 3PL Warehouse Operations',
    quote:
      '"OperateServices mobilized 65 pre-verified warehouse loaders, pickers, and gate workforce operations shift technicians for our Dankuni fulfillment hub within 36 hours—complete with monthly EPF ECR and ESIC challans."',
    attribution: 'Operations Head · East India Fulfillment Network',
    role: 'Dankuni NH-19 Logistics Cluster, West Bengal',
    image: WAREHOUSE_IMAGE,
    imageAlt: 'Warehouse logistics supervision and material handling operations',
  },
  {
    id: 'test-2',
    heading: 'Audit-Ready Statutory Compliance',
    quote:
      '"Switching from fragmented local brokers to OperateServices eliminated attendance gaps on our factory floor and gave our compliance team clean NEFT UTR proofs and Form-V registers every month."',
    attribution: 'Plant HR & Admin Lead · Precision Engineering Works',
    role: 'Howrah & Durgapur Manufacturing Belt',
    image: ENGINEERING_IMAGE,
    imageAlt: 'Industrial facility inspection and engineering supervision',
  },
  {
    id: 'test-3',
    heading: 'Integrated Facility & MEP Uptime',
    quote:
      '"Having licensed HT/LT panel electricians, STP operators, and mechanized housekeeping under one consolidated SLA contract reduced our IT park vendor escalations to near zero."',
    attribution: 'Facility Director · Grade-A Commercial Campus',
    role: 'Salt Lake Sector V & New Town, Kolkata',
    image: WELDING_IMAGE,
    imageAlt: 'Skilled industrial maintenance technician performing precision work',
  },
  {
    id: 'test-4',
    heading: 'Multi-Site B2B Workforce Scaling',
    quote:
      '"During peak festive volume across West Bengal and NCR, OperateServices scaled our dock manpower and last-mile support crews seamlessly with dedicated on-site shift supervisors."',
    attribution: 'Supply Chain Director · Cold Chain & FMCG Distribution',
    role: 'Uluberia & Delhi NCR Hubs',
    image: VIDEO_POSTER_IMAGE,
    imageAlt: 'Industrial facility coordination and supervisor oversight',
  },
];

export const SOLUTIONS_TRACKS: SolutionTrack[] = [
  {
    id: 'workforce operations-safety',
    number: '01',
    title: 'Heavy Steel Fabrication, Welding & Shutdowns',
    summary:
      'Coupon-tested 3G/4G/6G MIG, TIG & ARC welders, Millwright Fitters, Structural Fabricators, SWL Riggers & 50–100+ Khalasi crews.',
    metrics: '24x7 Command & < 4-hour cluster escalation across WB & NCR',
  },
  {
    id: 'facility-ifm',
    number: '02',
    title: 'Integrated Facility Management (IFM) & Housekeeping',
    summary:
      'Mechanized scrubber-drier housekeeping, hospital sanitization, pest control, facade cleaning, and corporate pantry/peon support.',
    metrics: 'standardized IFM & QA/QC SOPs protecting Grade-A commercial & plant assets',
  },
  {
    id: 'warehouse-factory-manpower',
    number: '03',
    title: 'Warehouse Loading (Hamali) & Factory Manpower',
    summary:
      'Rapid batch deployment of container loaders, pickers/packers, karkhana helpers, ITI welders, and assembly operators on 24–48h SLAs.',
    metrics: '10 to 500+ shift crews under consolidated GST invoicing',
  },
  {
    id: 'technical-mep-payroll',
    number: '04',
    title: 'Technical MEP Contractors & CLRA Payroll Shield',
    summary:
      'HT/LT electricians, DG/STP/WTP operators, HVAC chiller techs, plus 100% EPF/ESIC/Bonus/Zone A-B third-party payroll management.',
    metrics: 'Zero Principal Employer Section 7A & CLRA liability exposure',
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'loc-kolkata-hq',
    city: 'Kolkata (Sector V HQ)',
    state: 'WB',
    region: 'West Bengal Command',
    address: 'Salt Lake Electronics Complex, Sector V, Kolkata, WB 700091',
    phone: '+91 33 4000 8900',
    specialties: ['Corporate IFM', 'Fabrication & Shutdowns', 'IT Park & BFSI Support'],
  },
  {
    id: 'loc-barrackpore-north',
    city: 'Barrackpore & Kalyani',
    state: 'WB',
    region: 'North 24 Parganas / Nadia',
    address: 'BT Road Industrial Operations Desk, Barrackpore, Kolkata, WB 700120',
    phone: '+91 33 4000 8901',
    specialties: ['Govt, PSU & Heavy Steel Contracts', 'Pharma Cold Storage HVAC', 'tradesmen'],
  },
  {
    id: 'loc-dankuni-howrah',
    city: 'Dankuni & Uluberia',
    state: 'WB',
    region: 'Hooghly / Howrah Logistics Belt',
    address: 'NH-19 Freight & Logistics Staging Desk, Dankuni, Hooghly, WB 712311',
    phone: '+91 33 4000 8902',
    specialties: ['3PL Hamali Crews', 'Warehouse Staffing', 'Foundry Manpower'],
  },
  {
    id: 'loc-haldia-durgapur',
    city: 'Haldia & Durgapur',
    state: 'WB',
    region: 'Port & Heavy Steel Belt',
    address: 'City Centre Industrial Coordination Office, Durgapur, WB 713216',
    phone: '+91 33 4000 8903',
    specialties: ['Petrochemical workforce operations', 'HT/LT Electricians', 'Factory Welders'],
  },
  {
    id: 'loc-siliguri',
    city: 'Siliguri & Dabgram',
    state: 'WB',
    region: 'North Bengal & Northeast Gateway',
    address: 'Sevoke Road Logistics & Tea Belt Desk, Siliguri, WB 734001',
    phone: '+91 33 4000 8904',
    specialties: ['Cold Chain Logistics', 'Commercial Housekeeping', 'Tea & Trade workforce operations'],
  },
  {
    id: 'loc-ncr-pan-india',
    city: 'Delhi NCR, Mumbai & Bengaluru',
    state: 'Pan-India',
    region: 'National Industrial Hubs',
    address: 'Sector 62 Noida / Chakan Pune / Peenya Bengaluru Hub Network',
    phone: '+91 11 4000 8910',
    specialties: ['Multi-State IFM', 'Mathadi-Safe Logistics', 'Enterprise Payroll'],
  },
];
