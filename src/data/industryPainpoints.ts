/**
 * src/data/industryPainpoints.ts
 * Indian B2B Statutory Compliance Frameworks & Operational Risk Profiles
 */

export interface IndustryRiskProfile {
  sector: string;
  criticalHazards: string[];
  complianceFramework: string[];
  typicalDowntimeCostPerHour: string;
  mitigationStrategy: string;
  kpisGuaranteed: string[];
  procurementChecklist: string[];
}

export const INDUSTRY_RISK_PROFILES: Record<string, IndustryRiskProfile> = {
  petrochemical: {
    sector: 'Petrochemical, Refinery & Dock Terminals',
    criticalHazards: [
      'Flammable vapour and tank-farm boundary breaches in restricted zones',
      'Unauthorized hot-work or uninspected contractor entry inside tank dykes',
      'Heavy drum & FIBC bag handling strains along port loading jetties',
    ],
    complianceFramework: [
      'CLRA Form-VI compliant Valid State industrial staffing contractor License & Police PCC',
      'Factories Act 1948 Section 41A–H Hazardous Process Safety Compliance',
      'CLRA 1970 Principal Employer Liability & Mandatory EPF/ESIC Coverage',
    ],
    typicalDowntimeCostPerHour: '₹3,50,000 – ₹12,00,000 / hour',
    mitigationStrategy: 'Deploy DISH / NEBOSH safety supervisors, ATEX-aware industrial tradesmans, and licensed forklift operators backed by daily breathalyzer and Police PCC checks.',
    kpisGuaranteed: ['Zero Unverified Gate Entries', '100% ESIC & Workmen Compensation Coverage', '< 4h Emergency Crew Replacement SLA'],
    procurementChecklist: [
      'Valid CLRA Form-VI compliant covering operational district',
      'Updated EPF TRRN & ESIC Challan remittance proofs',
      'Signed Aadhaar KYC, Police PCC & Form 35 per worker',
      'Hazardous PPE & fire-watch drill logbooks',
    ],
  },
  logistics: {
    sector: 'Warehousing, 3PL Logistics & Cold Chain Hubs',
    criticalHazards: [
      'High absenteeism causing 32-ft container detention and missed e-commerce cutoffs',
      'Material pilferage during night-shift loading and unverified gate dispatch',
      'Forklift-pedestrian dock collisions in high-throughput cross-dock lanes',
    ],
    complianceFramework: [
      'Contract Labour (Regulation & Abolition) Act Form V & XIII Compliance',
      'West Bengal / State Minimum Wages Act Zone A & B Schedules',
      'EPF Section 7A & ESIC 3.25% Employer Remittance Compliance',
    ],
    typicalDowntimeCostPerHour: '₹75,000 – ₹2,50,000 / hour (Vehicle Detention)',
    mitigationStrategy: 'Dedicated on-site muster supervisors with 15% bench pool, weighbridge workforce operations integration, and pre-tested forklift operators.',
    kpisGuaranteed: ['99.4% Daily Shift Roster Fill Rate', 'Zero Unaccounted Gate Dispatch', '100% Bank NEFT Wage Payment by 7th'],
    procurementChecklist: [
      'Proof of state CLRA Labour License matching sanctioned headcount',
      'Verified LMV/HMV license & rack test record for MHE operators',
      'Minimum wage compliance sheet showing zero illegal undercutting',
      'ESIC Pehchan cards active prior to day-one gate punch',
    ],
  },
  manufacturing: {
    sector: 'Heavy Engineering, Steel & Continuous Manufacturing',
    criticalHazards: [
      'Electric arc-flash & transformer panel faults during shift handovers',
      'Unregistered contract workers triggering Principal Employer labour notices',
      'Shop-floor housekeeping oil/scrap slip hazards and 5S non-compliance',
    ],
    complianceFramework: [
      'Factories Act 1948 & State Factories Rules Safety Registers',
      'WB State Licensing Board Wireman Permit (for HT/LT Electricians)',
      'CLRA Form-VI Gate workforce operations + EPF/ESIC Zero-Default Statutory Guarantee',
    ],
    typicalDowntimeCostPerHour: '₹2,00,000 – ₹8,50,000 / hour',
    mitigationStrategy: 'ITI-certified MEP technicians following strict LOTO protocols alongside CLRA Form-VI gate control and statutory third-party payroll shielding.',
    kpisGuaranteed: ['Zero PE Show-Cause Notices', '100% LOTO & Insulated PPE Adherence', 'Sub-24h Technical Backfill SLA'],
    procurementChecklist: [
      'Valid ITI trade certificates and Electrical Wireman permits',
      '3-month historical EPF ECR & ESIC payment acknowledgements',
      'Bank-verified muster roll and statutory Bonus/LWF provisioning',
      'Site-specific ESIC accident escalation & emergency tie-up SOP',
    ],
  },
  cleanroom: {
    sector: 'IT/ITES Campuses, Pharma Cleanrooms & Hospitals',
    criticalHazards: [
      'Cross-contamination or improper biomedical/chemical waste segregation',
      'Unauthorized visitor tailgating in 24/7 SEZ data centers and lobbies',
      'Chiller & AHU uptime degradation impacting server or GMP temperatures',
    ],
    complianceFramework: [
      'CLRA Form-VI, Factories Act 1948 & EPF/ESIC Statutory Governance',
      'Bio-Medical Waste Management Rules & MSDS Chemical Safety',
      'Shops & Establishments + Fabrication & Shutdowns & ESIC Mandatory Compliance',
    ],
    typicalDowntimeCostPerHour: '₹1,50,000 – ₹6,00,000 / hour',
    mitigationStrategy: 'GMP-trained mechanized housekeeping crews using color-coded HEPA tools, VMS lobby tradesmen, and licensed HVAC/BMS operators.',
    kpisGuaranteed: ['> 98% Monthly SLAs Score', '100% Biodegradable MSDS Chemicals', '24x7 HVAC & DG Log Integrity'],
    procurementChecklist: [
      'CLRA Form-VI, EPF ECR & Factories Act compliance dossiers',
      'Police verification certificates for all trade-tested welders, fitters & Khalasis & night janitors',
      'Equipment deployment list (ride-on scrubbers, single-disc machines)',
      'Comprehensive Public Liability & Employee Compensation coverage',
    ],
  },
};

export function getIndustryRiskProfile(sectorKey: string): IndustryRiskProfile {
  const clean = sectorKey.toLowerCase();
  if (clean.includes('petro') || clean.includes('port') || clean.includes('maritime')) {
    return INDUSTRY_RISK_PROFILES.petrochemical;
  }
  if (clean.includes('it') || clean.includes('cleanroom') || clean.includes('pharma') || clean.includes('hospital')) {
    return INDUSTRY_RISK_PROFILES.cleanroom;
  }
  if (clean.includes('logistic') || clean.includes('warehouse') || clean.includes('3pl')) {
    return INDUSTRY_RISK_PROFILES.logistics;
  }
  return INDUSTRY_RISK_PROFILES.manufacturing;
}
