// ============================================================
// OperateServices — Buyer Intent Copywriting & Dynamic Meta Engine
// Pure B2B Industrial, Fabrication, Shutdown & IFM Manpower Focus
// ============================================================

export type BuyerIntentType = 'transactional' | 'investigative' | 'compliance' | 'operational';

export interface BuyerIntentProfile {
  id: BuyerIntentType;
  label: string;
  badgeText: string;
  angleDescription: string;
  heroHeadlineFormula: string;
  valuePropTitle: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  trustHighlight: string;
}

export const BUYER_INTENTS: Record<BuyerIntentType, BuyerIntentProfile> = {
  transactional: {
    id: 'transactional',
    label: 'Direct Deployment & Quotation',
    badgeText: 'Rapid Trade Mobilization & Rate Desk',
    angleDescription:
      'Fast mobilization of trade-tested welders, fitters, Khalasis, riggers, and plant helpers with transparent statutory cost breakdowns.',
    heroHeadlineFormula: 'Hire {serviceName} for {industryName} in {cityName}',
    valuePropTitle: 'Rapid 48-Hour Trade Mobilization & Transparent Rate Cards',
    primaryCtaText: 'Request Immediate Rate Card',
    secondaryCtaText: 'Speak to Deployment Desk',
    trustHighlight:
      'Guaranteed deployment of coupon-tested welders, fitters, Khalasis & factory teams within 48 to 72 hours.',
  },

  investigative: {
    id: 'investigative',
    label: 'Factories Act OH&S & Trade-Tested Quality',
    badgeText: 'CLRA Form-VI & NCVT/SCVT Compliant Partner',
    angleDescription:
      'Audited industrial credentials, <2% radiography rework SLA, and proven shutdown turnarounds across India’s core manufacturing belts.',
    heroHeadlineFormula: 'Trusted {serviceName} Partner for {industryName} in {cityName}',
    valuePropTitle: 'Pre-Tested Fabrication, Rigging & Plant Engineering Teams',
    primaryCtaText: 'Download Technical Capability Dossier',
    secondaryCtaText: 'Schedule Site Assessment',
    trustHighlight:
      'Backed by 226+ verified active workmen & engineering supervisors deployed across Steel, Power, Refinery & EPC plants.',
  },

  compliance: {
    id: 'compliance',
    label: '100% CLRA Form-VI & Statutory Compliant',
    badgeText: 'CLRA Form-VI Licensed & 100% Statutory Compliant',
    angleDescription:
      'Complete legal indemnification for Principal Employers under CLRA Act, Factories Act, BOCW, State Minimum Wages, EPF & ESIC.',
    heroHeadlineFormula: 'CLRA Compliant {serviceName} in {cityName} for {industryName}',
    valuePropTitle: 'Zero Principal Employer Liability & 100% Statutory Transparency',
    primaryCtaText: 'Request Compliance & Wage Audit',
    secondaryCtaText: 'Verify CLRA & ISO Credentials',
    trustHighlight:
      'Zero Principal Employer Liability: 100% electronic bank wage transfers, Form 35 medicals, EPF TRRN & ESIC ECR.',
  },

  operational: {
    id: 'operational',
    label: 'SLA Managed & Reliever-Backed Rosters',
    badgeText: 'Contractual SLAs & On-Site Foreman Supervision',
    angleDescription:
      'Dedicated Engineer/Diploma/Safety Supervisors, mandatory 1/6th weekly-off relievers, and <4-hour replacement SLAs.',
    heroHeadlineFormula: 'Managed {serviceName} with SLAs for {industryName} in {cityName}',
    valuePropTitle: 'On-Site Supervision, Safety PTW & Uninterrupted Shift Continuity',
    primaryCtaText: 'Review Service Level Agreement',
    secondaryCtaText: 'Book Plant Manpower Audit',
    trustHighlight:
      'Disciplined shift continuity with bundled Foremen, DISH/NEBOSH Safety Supervisors, and 1/6th reliever pools.',
  },
};

export function getBuyerIntent(id: string): BuyerIntentProfile {
  return BUYER_INTENTS[id as BuyerIntentType] || BUYER_INTENTS.transactional;
}

export function generatePageMetadata({
  serviceName,
  cityName,
  districtName,
  industryName,
  wageZone,
  intent = 'transactional',
}: {
  serviceName: string;
  cityName: string;
  districtName: string;
  industryName: string;
  wageZone: 'A' | 'B';
  intent?: BuyerIntentType;
}): {
  title: string;
  description: string;
  h1: string;
  canonicalUrl: string;
} {
  const intentObj = getBuyerIntent(intent);

  let title = '';
  let description = '';

  switch (intent) {
    case 'compliance':
      title = `CLRA Licensed ${serviceName} in ${cityName} for ${industryName} | Zone ${wageZone} Compliant - OperateServices`;
      description = `Hire 100% statutory compliant ${serviceName} in ${cityName}, ${districtName}. Full adherence to Minimum Wages (Zone ${wageZone}), CLRA Form-VI, Factories Act, EPF, and ESIC with zero Principal Employer risk.`;
      break;

    case 'investigative':
      title = `Best ${serviceName} Contractor for ${industryName} in ${cityName} | CLRA & PTW Compliant - OperateServices`;
      description = `Looking for trade-tested ${serviceName} in ${cityName}? OperateServices deploys CLRA & PTW Compliant industrial crews with <2% NDT rework rates for manufacturing, steel, power, and logistics sites in ${districtName}.`;
      break;

    case 'operational':
      title = `${serviceName} with SLA Supervision for ${industryName} in ${cityName} | OperateServices`;
      description = `Managed ${serviceName} for ${industryName} in ${cityName}, ${districtName}. Includes dedicated Foremen, NEBOSH/DISH Safety Supervisors, 1/6th relievers, and 48-hour mobilization SLAs.`;
      break;

    case 'transactional':
    default:
      title = `Hire ${serviceName} for ${industryName} in ${cityName}, ${districtName} | OperateServices`;
      description = `Deploy vetted ${serviceName} for ${industryName} in ${cityName}. Rapid 48–72 hour mobilization, Form 35 medical clearances, and competitive third-party payroll rates across ${districtName}.`;
      break;
  }

  const h1 = intentObj.heroHeadlineFormula
    .replace('{serviceName}', serviceName)
    .replace('{industryName}', industryName)
    .replace('{cityName}', cityName);

  return {
    title,
    description,
    h1,
    canonicalUrl: `/services/${serviceName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}/${cityName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}/${industryName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
  };
}
