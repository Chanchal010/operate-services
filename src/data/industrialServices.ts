/**
 * src/data/industrialServices.ts
 * B2B Enterprise Fabrication, Shutdown, IFM & Bulk Staffing Services Registry
 */

export interface IndustrialService {
  slug: string;
  name: string;
  shortName: string;
  category: 'Welders & Fabrication' | 'Shutdown & Rigging' | 'Integrated Facility Management' | 'Bulk Warehouse & CLRA';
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
    slug: 'certified-welder-fitter-shutdown-supply',
    name: 'Certified MIG/TIG/6G Welders, Fitters & Shutdown Manpower',
    shortName: 'Welders, Fitters & Shutdowns',
    category: 'Welders & Fabrication',
    tagline: 'Coupon-tested welders, Millwright Fitters, Fabricators, SWL Riggers & Khalasi gangs on 24x7 shifts.',
    description: 'End-to-end industrial welding, rotating equipment Millwright alignment, structural steel fabrication, SWL rigging, and 226+ workmen turnaround teams supervised by Engineer, Diploma & DISH Safety Supervisors.',
    targetIndustries: ['Steel & Rolling Mills', 'Thermal Power', 'Petrochemical Refineries', 'Cement Kilns', 'Heavy EPC'],
    deploymentSlaHours: 48,
    kpisGuaranteed: [
      '<= 2% Radiography / NDT Weld Rework Rate via Pre-Deployment Coupon Checks',
      '100% Form 35 Medicals, Aadhaar KYC & SWL Rigging Compliance',
      'Zero Principal Employer EPF/ESIC Default Liability',
      'Dedicated Foremen & NEBOSH/DISH Safety Supervisors on Every Shift',
    ],
    deliverables: [
      'Monthly digital EPF ECR & ESIC Challan binder attached to GST invoice',
      'Complete ASME/IBR trade-test pass dossiers & Form 35 medical clearances',
      'Daily inch-dia welding, erection tonnage & PTW safety DPR reports',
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
    deploymentSlaHours: 48,
    kpisGuaranteed: [
      '99.6% Daily Shift Attendance via Site Supervisor Muster',
      'Factories Act Safety & MSDS Biodegradable Chemical Protocol',
      '20%+ Cost Optimization via Soft FM + MEP Consolidation',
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
    name: 'Bulk Warehouse Loading, Forklift & Factory Helper Staffing',
    shortName: 'Bulk Warehouse & Helpers',
    category: 'Bulk Warehouse & CLRA',
    tagline: 'Rapid mobilization of 15 to 300+ Hamali loaders, pickers, helpers & certified forklift operators.',
    description: 'High-volume warehouse and factory staffing engineered for Dankuni NH-19, Uluberia NH-16, Haldia, Bhiwandi, and Hoskote 3PL belts with dedicated on-site shift supervisors.',
    targetIndustries: ['E-Commerce Fulfilment', 'Cold Chain & FMCG', '3PL Logistics Parks', 'Port CFS Yards'],
    deploymentSlaHours: 24,
    kpisGuaranteed: [
      '99.4% Daily Roster Fill Rate Even During Festive Peaks',
      'Licensed Forklift & Reach Truck Operators Pre-Tested on Racks',
      '1/6th Reliever Pool & Sub-24h Absenteeism Backfill Guarantee',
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
    category: 'Bulk Warehouse & CLRA',
    tagline: 'Seamless payroll transfer, Form-VI compliance & statutory indemnification for industrial plants.',
    description: 'Transfer existing technical trades and factory contract teams onto OperateServices statutory payroll with exact WB Zone A/B, OR, JH, GJ, MH & KA wage adherence and zero Section 7A risk.',
    targetIndustries: ['Heavy Engineering', 'Steel & Cement', 'FMCG Factories', 'PSU & GeM Projects'],
    deploymentSlaHours: 48,
    kpisGuaranteed: [
      'Zero Section 7A EPF / ESIC Principal Employer Litigation Risk',
      '100% Direct-to-Bank NEFT Salary Credit by the 7th Monthly',
      'Automated CLRA Form-V / Form-VI / XIII Digital Inspection Binder',
    ],
    deliverables: [
      'Immediate Form V principal employer certificate & labour license coverage',
      'Downloadable UAN TRRN & ESIC Challan proof prior to invoice settlement',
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
