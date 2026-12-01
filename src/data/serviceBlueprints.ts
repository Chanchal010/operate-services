/**
 * src/data/serviceBlueprints.ts
 * Standard Operating Procedures (SOPs) for Fabrication & Shutdowns, IFM & Bulk Staffing
 */

export interface ServiceBlueprint {
  slug: string;
  name: string;
  sopSteps: Array<{
    stepNumber: number;
    title: string;
    detail: string;
  }>;
  deployedEquipment: string[];
  personnelProfiles: string[];
  complianceGuarantees: string[];
  reportingCadence: string;
}

export const SERVICE_BLUEPRINTS: Record<string, ServiceBlueprint> = {
  'certified-welder-fitter-shutdown-supply': {
    slug: 'certified-welder-fitter-shutdown-supply',
    name: 'CLRA Form-VI Industrial & Gate workforce operations',
    sopSteps: [
      {
        stepNumber: 1,
        title: 'Aadhaar KYC & Police PCC Screening',
        detail: 'every tradesman completes local CLRA Form-VI background verification, Police Character Certificate filing, and UAN/ESIC generation prior to gate deployment.',
      },
      {
        stepNumber: 2,
        title: 'Gate Pass, Weighbridge & Vehicle SOP Mapping',
        detail: 'Post instructions map inward e-way bill checks, contractor muster registers, and material-out gate authorization signatures.',
      },
      {
        stepNumber: 3,
        title: 'Daily Progress DPR & PTW Safety Audits',
        detail: 'QR-coded checkpoint scans and random night-officer visits ensure zero sleeping-on-duty incidents across dark perimeter zones.',
      },
      {
        stepNumber: 4,
        title: 'Monthly Statutory Dossier Submission',
        detail: 'Downloadable EPF ECR, ESIC Challan, WB/State LWF, and NEFT bank salary proof delivered with the monthly tax invoice.',
      },
    ],
    deployedEquipment: [
      'Garrett-Grade HHMD Metal Detectors & Under-Vehicle Mirrors',
      'GPS / QR Daily Progress DPR & PTW Safety Audits Verification Terminals',
      'VHF Long-Range Walkie-Talkies & High-Beam Perimeter Torches',
      'Full Uniform Kit (Crest, Lanyard, Whistle, Safety Boots & Monsoon Gear)',
    ],
    personnelProfiles: [
      'veteran engineering & Retd. Paramilitary Site workforce operations Officers',
      'CLRA Form-VI compliant Unarmed Male & QC Inspector & Cleanroom Associates',
      'ASME Sec IX &amp; IBR Certified Pipe Welders for Vaults & Cash Bays',
      'Certified Industrial Fire-Watch & First-Aid Marshals',
    ],
    complianceGuarantees: [
      '100% WB & Multi-State CLRA Form-VI Licensing Compliance',
      'Exact Statutory Minimum Wage (Zone A/B) + EPF 13% + ESIC 3.25%',
      'Sub-4-Hour Immediate Reliever SLA Across Every Shift',
    ],
    reportingCadence: 'Daily digital shift muster, morning parade strength sheet, and monthly statutory compliance binder.',
  },
  'bulk-warehouse-hamali-staffing': {
    slug: 'bulk-warehouse-hamali-staffing',
    name: 'Bulk Warehouse, Loading & Factory Staffing',
    sopSteps: [
      {
        stepNumber: 1,
        title: 'Shift Capacity & Zone-Wise Rate Card Alignment',
        detail: 'Throughput volumes (daily trucks/cartons) are mapped into transparent WB Zone A/B, MH, or KA statutory rate cards.',
      },
      {
        stepNumber: 2,
        title: 'Local Hub Mobilization & Medical/ESIC Enrollment',
        detail: 'Local cluster desks mobilize verified workers within 15 km commuting radius with Day-1 ESIC coverage and active bank accounts.',
      },
      {
        stepNumber: 3,
        title: 'Bay Supervisor Induction & Safety PPE Issue',
        detail: 'Steel-toe shoes, hi-vis vests, and safe dock-loading drills conducted before team allocation across bays.',
      },
      {
        stepNumber: 4,
        title: 'Live Bench Backfill & Bank NEFT Disbursal',
        detail: 'Daily 10% reserve pool prevents line stoppages, while 100% of wages clear via direct bank transfer by the 7th of each month.',
      },
    ],
    deployedEquipment: [
      'Biometric Fingerprint & Geo-Fenced Shift Attendance App',
      'Steel-Toe Composite Safety Shoes & Hi-Visibility Vests',
      'Heavy-Duty Handling Gloves & Back-Support Lifting Belts',
      'Digital Dock Check-In & Overtime Tracking Consoles',
    ],
    personnelProfiles: [
      'Dedicated Loading / Unloading (Hamali) Dock Gangs',
      'HMV/LMV Licensed Forklift & High-Reach Stacker Operators',
      'RF Scanner Pickers, Packers & Inventory Cycle Counters',
      '5S Trained Factory Production Helpers & Machine Feeders',
    ],
    complianceGuarantees: [
      '99.4% Daily Shift Roster Fill Rate Guarantee',
      'Full CLRA Form V & Form XIII Statutory Registration Coverage',
      'Zero Hidden Markups or Section 7A Joint-Liability Exposure',
    ],
    reportingCadence: 'Daily shift attendance punch reports, overtime approval logs, and certified monthly EPF/ESIC challans.',
  },
};

export function getServiceBlueprint(serviceSlug: string): ServiceBlueprint {
  return SERVICE_BLUEPRINTS[serviceSlug] || SERVICE_BLUEPRINTS['certified-welder-fitter-shutdown-supply'];
}
