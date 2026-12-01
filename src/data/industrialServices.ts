/**
 * src/data/industrialServices.ts
 * B2B Enterprise Security, IFM & Bulk Staffing Services Registry
 */

export interface IndustrialService {
  slug: string;
  name: string;
  shortName: string;
  category: 'PSARA Security' | 'Integrated Facility Management' | 'Bulk Warehouse Staffing' | 'CLRA Payroll';
  tagline: string;
  description: string;
  targetIndustries: string[];
  deploymentSlaHours: number;
  kpisGuaranteed: string[];
  deliverables: string[];
  featured?: boolean;
}

export const INDUSTRIAL_SERVICES: IndustrialService[] = [
  {
    slug: 'psara-industrial-security-guards',
    name: 'PSARA Industrial & Factory Gate Security Services',
    shortName: 'PSARA Gate Security',
    category: 'PSARA Security',
    tagline: 'Police-verified, PSARA-trained guards & ex-servicemen supervisors on 24/7 rotating shifts.',
    description: 'End-to-end industrial perimeter protection, weighbridge & e-way bill audit logging, GPS night patrolling, and rapid QRT relief across West Bengal and Pan-India plants.',
    targetIndustries: ['Manufacturing', 'Warehousing & 3PL', 'Petrochemical', 'IT Parks & SEZs', 'Hospitals'],
    deploymentSlaHours: 12,
    kpisGuaranteed: [
      '100% PSARA License & Police PCC Verification on Gate Dossier',
      '< 4 Hour Guard Reliever Guarantee Across All 3 Shifts',
      'Zero Principal Employer EPF/ESIC Default Liability',
      'Biometric Muster & Night QRT Audit Compliance',
    ],
    deliverables: [
      'Monthly digital EPF ECR & ESIC Challan binder attached to GST invoice',
      'Complete Aadhaar KYC, PCC & 160-hr training dossiers per guard',
      'Fortnightly field officer night surprise-check audit report',
    ],
    featured: true,
  },
  {
    slug: 'integrated-facility-management',
    name: 'Integrated Facility Management (IFM) & MEP Engineering',
    shortName: 'Integrated Facility Management',
    category: 'Integrated Facility Management',
    tagline: 'Single-vendor soft housekeeping, GMP cleanroom sanitization, and HT/LT MEP utilities.',
    description: 'Consolidated facility management combining mechanized floor scrubbing, corporate janitorial teams, certified electricians, HVAC chiller operators, STP/WTP upkeep, and horticulture.',
    targetIndustries: ['IT/ITES Campuses', 'Hospitals & Pharma', 'Commercial Towers', 'Clean Manufacturing'],
    deploymentSlaHours: 24,
    kpisGuaranteed: [
      '99.6% Daily Shift Attendance via Site Supervisor Muster',
      'ISO 45001 Safety & MSDS Biodegradable Chemical Protocol',
      '20%+ Cost Optimization via Hard + Soft Vendor Consolidation',
    ],
    deliverables: [
      'Daily digitized washroom, cleanroom & lobby sanitation checklists',
      'Preventive maintenance schedules for DG sets, transformers & chillers',
      '100% WB/MH/KA minimum wage & CLRA statutory compliance guarantee',
    ],
    featured: true,
  },
  {
    slug: 'bulk-warehouse-hamali-staffing',
    name: 'Bulk Warehouse Loading, Forklift & Logistics Staffing',
    shortName: 'Bulk Warehouse Staffing',
    category: 'Bulk Warehouse Staffing',
    tagline: 'Rapid mobilization of 15 to 300+ loaders, pickers, and certified forklift operators.',
    description: 'High-volume warehouse and factory staffing engineered for Dankuni NH-19, Uluberia NH-16, Haldia, Bhiwandi, and Hoskote 3PL belts with dedicated on-site shift supervisors.',
    targetIndustries: ['E-Commerce Fulfilment', 'Cold Chain & FMCG', '3PL Logistics Parks', 'Port CFS Yards'],
    deploymentSlaHours: 16,
    kpisGuaranteed: [
      '99.4% Daily Roster Fill Rate Even During Festive Peaks',
      'Licensed Forklift & Reach Truck Operators Pre-Tested on Racks',
      'Sub-24 Hour Absenteeism Bench Backfill Guarantee',
    ],
    deliverables: [
      'Dedicated on-site muster supervisor per 40-worker bay team',
      'Aadhaar KYC, bank NEFT payroll before 7th & ESIC Pehchan Card',
      'Safety PPE issue (steel-toe shoes, hi-vis vests, helmets)',
    ],
    featured: true,
  },
  {
    slug: 'clra-contract-payroll-management',
    name: 'Zero-Risk CLRA Contract Payroll & Statutory Staffing',
    shortName: 'CLRA Contract Payroll',
    category: 'CLRA Payroll',
    tagline: 'Seamless payroll transfer, Form V compliance & statutory indemnification for industrial plants.',
    description: 'Transfer existing blue-collar and factory contract teams onto OperateServices statutory payroll with exact WB Zone A/B, Maharashtra & Karnataka wage adherence and zero Section 7A risk.',
    targetIndustries: ['Heavy Engineering', 'Steel & Cement', 'FMCG Factories', 'PSU & GeM Projects'],
    deploymentSlaHours: 48,
    kpisGuaranteed: [
      'Zero Section 7A EPF / ESIC Principal Employer Litigation Risk',
      '100% Direct-to-Bank NEFT Salary Credit by the 7th Monthly',
      'Automated CLRA Form V / XIII / XVII Digital Inspection Binder',
    ],
    deliverables: [
      'Immediate Form V principal employer certificate & labour license coverage',
      'Downloadable UAN TRRN & ESIC Chalan proof prior to invoice settlement',
      'Annual Bonus, LWF & Gratuity reserve accounting transparency',
    ],
    featured: true,
  },
];

export function getAllServices(): IndustrialService[] {
  return INDUSTRIAL_SERVICES;
}

export function getServiceBySlug(slug: string): IndustrialService | undefined {
  return INDUSTRIAL_SERVICES.find((s) => s.slug === slug);
}
