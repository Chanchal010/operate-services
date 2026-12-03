// src/lib/compliance.ts
// ============================================================
// OperateServices Statutory Compliance Library (CLRA, EPF, ESIC, Factories Act, BOCW)
// Pure B2B Industrial, Fabrication, Shutdown & Statutory CLRA/Factories Act Focus
// ============================================================

export interface StateComplianceData {
  state: string;
  stateSlug: string;
  clraStatus: 'licensed' | 'operational' | 'compliant';
  complianceNote: string;
  minWageUnskilled: number; // per day in INR
  minWageSemiSkilled: number;
  minWageSkilled: number;
  minWageEffectiveDate: string;
  gazetteNotificationRef: string;
  labourCommissionerUrl: string;
  keyStatutoryActs: string[];
}

export const STATE_COMPLIANCE_DATA: StateComplianceData[] = [
  {
    state: 'West Bengal',
    stateSlug: 'west-bengal',
    clraStatus: 'licensed',
    complianceNote: 'Primary HQ State — CLRA Form-VI Labour License, WB Factories Act & Zone A/B VDA Compliance',
    minWageUnskilled: 448,
    minWageSemiSkilled: 493,
    minWageSkilled: 543,
    minWageEffectiveDate: '1 Jul 2026 – 31 Dec 2026',
    gazetteNotificationRef: 'WB Labour Commissioner Semi-Annual Minimum Wage & VDA Circular',
    labourCommissionerUrl: 'https://wblc.gov.in/',
    keyStatutoryActs: ['CLRA Act 1970 (Form-VI)', 'Factories Act 1948', 'EPF Act 1952 (Sec 7A Shield)', 'ESIC 3.25% & WB LWF'],
  },
  {
    state: 'Odisha',
    stateSlug: 'odisha',
    clraStatus: 'operational',
    complianceNote: 'Steel, Aluminium, Refinery & Port Belt Compliance (Rourkela, Kalinganagar, Angul, Jharsuguda, Paradip)',
    minWageUnskilled: 462,
    minWageSemiSkilled: 512,
    minWageSkilled: 562,
    minWageEffectiveDate: 'April 2026 – September 2026',
    gazetteNotificationRef: 'Govt. of Odisha Labour & ESI Department VDA Notification',
    labourCommissionerUrl: 'https://labour.odisha.gov.in/',
    keyStatutoryActs: ['CLRA Act 1970', 'Inter-State Migrant Workmen Act (ISMW)', 'Factories Act 1948', 'BOCW & Workmen Comp Act'],
  },
  {
    state: 'Jharkhand',
    stateSlug: 'jharkhand',
    clraStatus: 'operational',
    complianceNote: 'Tata / SAIL / Coal Belt Statutory Compliance (Jamshedpur, Bokaro, Dhanbad, Ranchi)',
    minWageUnskilled: 460,
    minWageSemiSkilled: 495,
    minWageSkilled: 635,
    minWageEffectiveDate: 'April 2026 – September 2026',
    gazetteNotificationRef: 'Jharkhand Labour, Employment & Training Dept Minimum Wage Revision',
    labourCommissionerUrl: 'https://shramadhan.jharkhand.gov.in/',
    keyStatutoryActs: ['CLRA Act 1970', 'Factories Act 1948', 'EPF & ESIC 3.25%', 'Workmen Compensation Act 1923'],
  },
  {
    state: 'Chhattisgarh',
    stateSlug: 'chhattisgarh',
    clraStatus: 'operational',
    complianceNote: 'Steel, Thermal Power & Cement Turnaround Compliance (Bhilai, Raipur, Korba, Raigarh)',
    minWageUnskilled: 425,
    minWageSemiSkilled: 460,
    minWageSkilled: 505,
    minWageEffectiveDate: 'April 2026 – September 2026',
    gazetteNotificationRef: 'Chhattisgarh Labour Commissioner Zone-Wise Industrial VDA Order',
    labourCommissionerUrl: 'https://cglabour.nic.in/',
    keyStatutoryActs: ['CLRA Act 1970', 'Indian Boiler Regulations (IBR Support)', 'EPF Sec 7A Shield', 'ESIC & BOCW Cess'],
  },
  {
    state: 'Gujarat',
    stateSlug: 'gujarat',
    clraStatus: 'operational',
    complianceNote: 'Petrochemical, Refinery & Heavy Engineering Hub Compliance (Jamnagar, Hazira, Dahej, Vadodara, Sanand)',
    minWageUnskilled: 474,
    minWageSemiSkilled: 486,
    minWageSkilled: 499,
    minWageEffectiveDate: 'April 2026 – September 2026',
    gazetteNotificationRef: 'Govt. of Gujarat Labour & Employment Department Special Allowance Notification',
    labourCommissionerUrl: 'https://labour.gujarat.gov.in/',
    keyStatutoryActs: ['CLRA Act 1970', 'Gujarat Factories Rules', 'PESO / Hot-Work Safety', 'EPF, ESIC & GLWF'],
  },
  {
    state: 'Maharashtra',
    stateSlug: 'maharashtra',
    clraStatus: 'compliant',
    complianceNote: 'MIDC Engineering & Automotive Zone I–III Compliance (Chakan Pune, Taloja, Aurangabad, Nagpur)',
    minWageUnskilled: 646,
    minWageSemiSkilled: 685,
    minWageSkilled: 740,
    minWageEffectiveDate: '1 Jul 2026 – 31 Dec 2026',
    gazetteNotificationRef: 'Maharashtra Labour Commissionerate Engineering Industry VDA (Zone I)',
    labourCommissionerUrl: 'https://mahakamgar.maharashtra.gov.in/',
    keyStatutoryActs: ['MH Minimum Wages (Engineering Schedule)', 'CLRA Act Form V', 'MLWF & ESIC 3.25%', 'Factories Act'],
  },
  {
    state: 'Karnataka',
    stateSlug: 'karnataka',
    clraStatus: 'compliant',
    complianceNote: 'Bengaluru Peenya Engineering & Ballari Steel Belt Compliance (Zone 1–3)',
    minWageUnskilled: 783,
    minWageSemiSkilled: 857,
    minWageSkilled: 939,
    minWageEffectiveDate: 'April 2026 – March 2027',
    gazetteNotificationRef: 'Govt. of Karnataka Labour Dept Notification No. KAE 411 LWA 2023',
    labourCommissionerUrl: 'https://labour.karnataka.gov.in/',
    keyStatutoryActs: ['Karnataka Minimum Wages Act', 'CLRA Form V', 'Karnataka LWF & Bonus Act', 'Factories Act OH&S Safety'],
  },
  {
    state: 'Tamil Nadu',
    stateSlug: 'tamil-nadu',
    clraStatus: 'compliant',
    complianceNote: 'Sriperumbudur, Oragadam, Hosur & Ennore Auto/Power/Port Compliance',
    minWageUnskilled: 485,
    minWageSemiSkilled: 525,
    minWageSkilled: 575,
    minWageEffectiveDate: 'April 2026 – March 2027',
    gazetteNotificationRef: 'Govt. of Tamil Nadu Labour Welfare & Skill Development Dept VDA',
    labourCommissionerUrl: 'https://labour.tn.gov.in/',
    keyStatutoryActs: ['CLRA Act 1970', 'TN Factories Act', 'EPF & ESIC 3.25%', 'TN Labour Welfare Fund'],
  },
  {
    state: 'Uttar Pradesh',
    stateSlug: 'uttar-pradesh',
    clraStatus: 'compliant',
    complianceNote: 'Singrauli/Sonbhadra Power Belt & Noida Manufacturing Zone Compliance',
    minWageUnskilled: 432,
    minWageSemiSkilled: 475,
    minWageSkilled: 532,
    minWageEffectiveDate: 'April 2026 – September 2026',
    gazetteNotificationRef: 'UP Labour Commissioner Semi-Annual VDA Revision',
    labourCommissionerUrl: 'https://uplabour.gov.in/',
    keyStatutoryActs: ['CLRA Act 1970', 'UP Factories Act', 'EPF Sec 7A & ESIC', 'BOCW Safety Compliance'],
  },
  {
    state: 'Delhi',
    stateSlug: 'delhi',
    clraStatus: 'compliant',
    complianceNote: 'NCR Industrial & Logistics Compliance under Delhi Labour Dept Gazette',
    minWageUnskilled: 709,
    minWageSemiSkilled: 782,
    minWageSkilled: 860,
    minWageEffectiveDate: 'April 2026 – September 2026',
    gazetteNotificationRef: 'Office of Labour Commissioner Govt. of NCT Delhi Minimum Wage Order',
    labourCommissionerUrl: 'https://labour.delhi.gov.in/',
    keyStatutoryActs: ['Minimum Wages Act 1948', 'CLRA Act 1970', 'EPF & ESIC', 'Workmen Compensation Act'],
  },
  {
    state: 'Telangana',
    stateSlug: 'telangana',
    clraStatus: 'compliant',
    complianceNote: 'Hyderabad Industrial, Pharma & Aerospace Engineering Compliance',
    minWageUnskilled: 490,
    minWageSemiSkilled: 545,
    minWageSkilled: 620,
    minWageEffectiveDate: 'April 2026 – September 2026',
    gazetteNotificationRef: 'Labour Employment Training & Factories Dept, Telangana VDA Circular',
    labourCommissionerUrl: 'https://labour.telangana.gov.in/',
    keyStatutoryActs: ['CLRA Act 1970', 'Telangana Factories Rules', 'EPF & ESIC', 'Minimum Wages Act 1948'],
  },
];

export function getStateCompliance(stateName: string): StateComplianceData | undefined {
  return STATE_COMPLIANCE_DATA.find((s) => s.state.toLowerCase() === stateName.toLowerCase());
}

export function getComplianceBadge(stateName: string): string {
  const data = getStateCompliance(stateName);
  if (!data) return 'CLRA Form-VI Compliant';
  switch (data.clraStatus) {
    case 'licensed':
      return `CLRA Form-VI Licensed — ${stateName}`;
    case 'operational':
      return `CLRA & EPF Active — ${stateName}`;
    default:
      return `Statutory Compliant — ${stateName}`;
  }
}

export function getMinWageDisplay(stateName: string): string {
  const data = getStateCompliance(stateName);
  if (!data) return '₹425–₹750 per day (state-specific, Minimum Wages Act)';
  return `₹${data.minWageUnskilled}–₹${data.minWageSkilled}/day (${stateName} Minimum Wages Act, effective ${data.minWageEffectiveDate})`;
}
