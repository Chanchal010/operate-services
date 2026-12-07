// ============================================================
// OperateServices — Work Types, Onboarding Categories & Pre-Defined Message Templates
// Single source of truth powering /onboard, Header Onboard CTA, Floating WhatsApp/Email Modals & Sheets
// Zero PSARA / Zero Security Guards
// ============================================================

export type OnboardingWorkTypeId =
  | 'welding-fabrication'
  | 'fitter-millwright-rigging'
  | 'electrical-power'
  | 'hvac-datacenter-bms'
  | 'cnc-manufacturing-tooling'
  | 'new-age-pm-setu'
  | 'plumbing-utilities-safety'
  | 'warehouse-factory-ifm';

export interface OnboardingWorkType {
  id: OnboardingWorkTypeId;
  title: string;
  shortLabel: string;
  categoryTag: string;
  sampleTrades: string[];
  monthlyPayBracket: string;
  envVarName: string;
  whatsappGroupUrl: string; // Populated via NEXT_PUBLIC_WA_GROUP_* env var or directly here once user creates groups
  b2bInquiryHint: string;
  workerJoinHint: string;
}

export const ONBOARDING_WORK_TYPES: OnboardingWorkType[] = [
  {
    id: 'welding-fabrication',
    title: 'Certified Welders & Structural Fabricators',
    shortLabel: 'Welders & Fabricators',
    categoryTag: 'Fabrication & Heavy Metal',
    sampleTrades: ['MIG / CO2 Welder', 'TIG / Argon SS Welder', '6G IBR Pipe Welder', 'SMAW Arc Welder', 'Structural Fabricator'],
    monthlyPayBracket: '₹21,000 – ₹38,000 / mo',
    envVarName: 'NEXT_PUBLIC_WA_GROUP_WELDING',
    whatsappGroupUrl:
      process.env.NEXT_PUBLIC_WA_GROUP_WELDING ||
      'https://chat.whatsapp.com/C6DFl2jixPaB9tm7NiiIy0',
    b2bInquiryHint: 'Coupon-tested 3G/4G/6G, MIG & TIG teams with <2% NDT rework SLA',
    workerJoinHint: 'Daily shutdown welding calls, fabrication yard jobs & EPF/ESIC shifts',
  },
  {
    id: 'fitter-millwright-rigging',
    title: 'Fitters, Millwrights, Riggers & Khalasi Crews',
    shortLabel: 'Fitters, Riggers & Khalasi',
    categoryTag: 'Shutdowns & Heavy Erection',
    sampleTrades: ['Mechanical Fitter', 'Pipe Fitter', 'Millwright Mechanic', 'SWL Certified Rigger', 'Khalasi / Heavy Shifting'],
    monthlyPayBracket: '₹18,500 – ₹42,000 / mo',
    envVarName: 'NEXT_PUBLIC_WA_GROUP_FITTER_RIGGING',
    whatsappGroupUrl:
      process.env.NEXT_PUBLIC_WA_GROUP_FITTER_RIGGING ||
      'https://chat.whatsapp.com/HnXwfVjJHWr2SZpyhLzeyg',
    b2bInquiryHint: 'Annual Turnaround (TAR) shutdown crews, alignment millwrights & rigging gangs',
    workerJoinHint: 'Steel plant, refinery & heavy engineering turnaround alerts pan-India',
  },
  {
    id: 'electrical-power',
    title: 'ITI Electricians, Wiremen & HT/LT Substation Ops',
    shortLabel: 'Electricians & Power',
    categoryTag: 'Electrical & Switchgear',
    sampleTrades: ['ITI Electrician', 'CEA Wireman', 'HT/LT Panel Operator', 'DG Set Operator', 'Transformer / Substation Tech'],
    monthlyPayBracket: '₹18,500 – ₹36,000 / mo',
    envVarName: 'NEXT_PUBLIC_WA_GROUP_ELECTRICAL',
    whatsappGroupUrl:
      process.env.NEXT_PUBLIC_WA_GROUP_ELECTRICAL ||
      'https://chat.whatsapp.com/BYbrbbVlOON789QL4XzPVM',
    b2bInquiryHint: 'LOTO-inducted shift electricians, AMF DG sync & 33kV/11kV switchgear staff',
    workerJoinHint: 'Plant electrical shifts, Wireman license openings & direct SME hires',
  },
  {
    id: 'hvac-datacenter-bms',
    title: 'HVAC, Chiller, Cold Chain & Data Center BMS Techs',
    shortLabel: 'HVAC, Chiller & BMS',
    categoryTag: 'Cooling & Critical Uptime',
    sampleTrades: ['ITI RAC Technician', 'Chiller Plant Operator', 'Data Center Cooling Tech', 'BMS / IBMS Operator', 'Cleanroom HVAC Tech'],
    monthlyPayBracket: '₹19,000 – ₹42,000 / mo',
    envVarName: 'NEXT_PUBLIC_WA_GROUP_HVAC_BMS',
    whatsappGroupUrl:
      process.env.NEXT_PUBLIC_WA_GROUP_HVAC_BMS ||
      'https://chat.whatsapp.com/G6ptjUlgjM0Aj5KsPoL4yR',
    b2bInquiryHint: '24x7 Data Center CRAC/chiller shifts, IT park BMS consoles & pharma AHU teams',
    workerJoinHint: 'Data center cooling, chiller operator & VRV/VRF technician jobs',
  },
  {
    id: 'cnc-manufacturing-tooling',
    title: 'CNC / VMC Operators, Turners, Machinists & Tool Makers',
    shortLabel: 'CNC / VMC & Tooling',
    categoryTag: 'Precision Manufacturing',
    sampleTrades: ['CNC / VMC Setter-Operator', 'ITI Turner', 'ITI Machinist', 'Tool & Die Maker', 'Sheet Metal Press Tech'],
    monthlyPayBracket: '₹19,000 – ₹44,000 / mo',
    envVarName: 'NEXT_PUBLIC_WA_GROUP_CNC_TOOLING',
    whatsappGroupUrl:
      process.env.NEXT_PUBLIC_WA_GROUP_CNC_TOOLING ||
      'https://chat.whatsapp.com/IWOZJTsWnRt9wlocGStJj2',
    b2bInquiryHint: 'Fanuc/Siemens CNC setters, gauge-tested turners & press-tool maintenance specialists',
    workerJoinHint: 'Direct machine shop, aerospace & auto CNC shift openings (₹0 fee)',
  },
  {
    id: 'new-age-pm-setu',
    title: 'EV, Battery Pack, Solar PV, PLC Automation & Semiconductor',
    shortLabel: 'EV, Solar, PLC & PM-SETU',
    categoryTag: 'New-Age Industry 4.0',
    sampleTrades: ['EV Mechanic', 'Battery Pack Assembly Tech', 'Solar PV Technician', 'PLC & SCADA Tech', 'Mechatronics / Semiconductor / Drone'],
    monthlyPayBracket: '₹21,000 – ₹45,000 / mo',
    envVarName: 'NEXT_PUBLIC_WA_GROUP_PM_SETU',
    whatsappGroupUrl:
      process.env.NEXT_PUBLIC_WA_GROUP_PM_SETU ||
      'https://chat.whatsapp.com/Eexiqb84i315HmJnSXDU5z',
    b2bInquiryHint: 'PM-SETU / Skill India certified EV HV, PLC, robotics & cleanroom utility teams',
    workerJoinHint: 'EV gigafactory, solar O&M, PLC automation & semiconductor fab drives',
  },
  {
    id: 'plumbing-utilities-safety',
    title: 'Plumbers, WTP/STP/RO, Boilers, Lift & Plant HSE Techs',
    shortLabel: 'Utilities, Boilers & HSE',
    categoryTag: 'Plant Utilities & Safety',
    sampleTrades: ['ITI Plumber', 'Pump Operator', 'WTP / STP / ZLD Operator', 'IBR Boiler Attendant', 'Plant Fire & Safety Tech (HSE)'],
    monthlyPayBracket: '₹17,500 – ₹36,000 / mo',
    envVarName: 'NEXT_PUBLIC_WA_GROUP_UTILITIES',
    whatsappGroupUrl:
      process.env.NEXT_PUBLIC_WA_GROUP_UTILITIES ||
      'https://chat.whatsapp.com/KylpQizfzoRE7lM5C7Mvoa',
    b2bInquiryHint: '24x7 ZLD/STP compliance operators, IBR boiler attendants & PTW hot-work HSE techs',
    workerJoinHint: 'Plant utility, RO/ETP treatment, boiler class I/II & safety watch shifts',
  },
  {
    id: 'warehouse-factory-ifm',
    title: 'Warehouse Loaders (Hamali), Forklift/MHE & IFM Staff',
    shortLabel: 'Warehouse, MHE & IFM',
    categoryTag: '3PL Logistics & Facility',
    sampleTrades: ['Warehouse Loader / Hamali', 'Forklift / Reach-Truck Tech', 'AS/RS Automation Tech', 'Factory Helper', 'Mechanized IFM Housekeeping'],
    monthlyPayBracket: '₹14,500 – ₹34,500 / mo',
    envVarName: 'NEXT_PUBLIC_WA_GROUP_WAREHOUSE_IFM',
    whatsappGroupUrl:
      process.env.NEXT_PUBLIC_WA_GROUP_WAREHOUSE_IFM ||
      'https://chat.whatsapp.com/KD0ZGyPdiGjAD0fBeUDcGc',
    b2bInquiryHint: 'Bulk CLRA 3PL dock teams, forklift/reach-truck operators & grade-A IFM squads',
    workerJoinHint: 'Direct warehouse loader, MHE operator, packing & facility crew openings',
  },
];

export type QuickContactIntent = 'B2B_Enterprise' | 'SME_Direct_Hire' | 'ITI_Worker_Candidate';

export function getWorkTypeById(id: string): OnboardingWorkType {
  return ONBOARDING_WORK_TYPES.find((w) => w.id === id) || ONBOARDING_WORK_TYPES[0];
}

export function buildPreDefinedWhatsAppText(params: {
  intent: QuickContactIntent;
  workTypeTitle: string;
  name: string;
  phone: string;
  city: string;
  requirementNote?: string;
}): string {
  const intentLabel =
    params.intent === 'B2B_Enterprise'
      ? 'Enterprise B2B CLRA Manpower Requirement'
      : params.intent === 'SME_Direct_Hire'
        ? 'SME Direct Technician Hiring (₹0 Brokerage)'
        : 'Worker / ITI Technician Onboarding & Jobs';

  const lines = [
    `*OperateServices — ${intentLabel}*`,
    `Work Category: ${params.workTypeTitle}`,
    `Name: ${params.name}`,
    `Phone: ${params.phone}`,
    `City / Industrial Zone: ${params.city}`,
  ];
  if (params.requirementNote?.trim()) {
    lines.push(`Details / Headcount / Experience: ${params.requirementNote.trim()}`);
  }
  lines.push(`Please connect me with the OperateServices Operations Desk.`);
  return lines.join('\n');
}

export function buildPreDefinedEmailDraft(params: {
  intent: QuickContactIntent;
  workTypeTitle: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  companyOrSkill?: string;
  notes?: string;
}): { subject: string; body: string } {
  const prefix =
    params.intent === 'B2B_Enterprise'
      ? '[B2B Manpower RFP]'
      : params.intent === 'SME_Direct_Hire'
        ? '[Direct Hire Request]'
        : '[ITI Candidate Onboarding]';

  const subject = `${prefix} ${params.workTypeTitle} — ${params.city} (${params.name})`;
  const body = [
    `Hello OperateServices Operations Desk,`,
    ``,
    `Inquiry Type: ${params.intent.replace(/_/g, ' ')}`,
    `Work Category: ${params.workTypeTitle}`,
    `Contact Name: ${params.name}`,
    `Work / Candidate Email: ${params.email}`,
    `Phone / WhatsApp: ${params.phone}`,
    `Location / Plant Belt: ${params.city}`,
    params.companyOrSkill ? `Company / Trade Qualification: ${params.companyOrSkill}` : null,
    params.notes?.trim() ? `\nScope / Requirement Details:\n${params.notes.trim()}` : null,
    ``,
    `Sent via OperateServices Lead Portal`,
  ]
    .filter((x) => x !== null)
    .join('\n');

  return { subject, body };
}
