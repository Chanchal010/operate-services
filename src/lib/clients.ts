// src/lib/clients.ts
// Enterprise, Government, PSU & Industrial Client Sector Profiles for OperateServices

export interface EnterpriseClientSector {
  id: string;
  name: string;
  shortName: string;
  category: 'Manufacturing & Factories' | '3PL Warehousing & Logistics' | 'IT Parks & Commercial' | 'Govt, PSU & Healthcare';
  tag: string;
  description: string;
  deploymentScale: string;
}

export const ENTERPRISE_CLIENT_SECTORS: EnterpriseClientSector[] = [
  {
    id: 'mfg-steel-foundry',
    name: 'Heavy Engineering, Steel & Foundry Plants',
    shortName: 'Steel & Foundries',
    category: 'Manufacturing & Factories',
    tag: 'Durgapur · Howrah · Panagarh',
    description: '24x7 perimeter security guards, furnace/karkhana floor helpers, ITI welders, fitters, and HT/LT electrical teams.',
    deploymentScale: '50–500+ shift crew',
  },
  {
    id: 'fmcg-bottling',
    name: 'FMCG, Food Processing & Cold Storage',
    shortName: 'FMCG & Cold Chain',
    category: 'Manufacturing & Factories',
    tag: 'Dankuni · Khordha · Siliguri',
    description: 'Clean-zone housekeeping crews, cold-room ammonia/freon HVAC techs, packaging line operators, and dock loaders.',
    deploymentScale: '30–300+ multi-shift',
  },
  {
    id: '3pl-fulfillment',
    name: 'Grade-A 3PL & E-Commerce Fulfillment Parks',
    shortName: '3PL Fulfillment',
    category: '3PL Warehousing & Logistics',
    tag: 'Uluberia · Sankrail · Dhulagarh',
    description: 'High-volume pickers, packers, container destuffing Hamali gangs, weighbridge sentries, and MHE support helpers.',
    deploymentScale: '40–400+ dock crew',
  },
  {
    id: 'port-petrochem',
    name: 'Port Terminals, Inland Containers & Petrochemicals',
    shortName: 'Port & Cargo Hubs',
    category: '3PL Warehousing & Logistics',
    tag: 'Haldia · Kidderpore · JNPT',
    description: 'ISPS-protocol security guarding, tank-farm fire watch teams, pipeline fitters, and commercial cargo handling crews.',
    deploymentScale: '25–250+ vetted crew',
  },
  {
    id: 'it-parks-sez',
    name: 'IT/ITES Campuses, Data Centers & Tech SEZs',
    shortName: 'IT Parks & SEZs',
    category: 'IT Parks & Commercial',
    tag: 'Salt Lake Sec V · New Town · Bengaluru',
    description: 'Soft IFM mechanized housekeeping, BMS/DG MEP maintenance technicians, concierge guards, and corporate pantry/peon staff.',
    deploymentScale: '20–300+ IFM team',
  },
  {
    id: 'retail-malls',
    name: 'Shopping Malls, Commercial Complexes & Hospitality',
    shortName: 'Malls & Commercial',
    category: 'IT Parks & Commercial',
    tag: 'Kolkata · Delhi NCR · Mumbai',
    description: 'Crowd-management bouncers, event security, facade glass cleaning, HVAC/chiller AMC staff, and deep janitorial teams.',
    deploymentScale: '15–150+ shift team',
  },
  {
    id: 'hospitals-pharma',
    name: 'Multi-Specialty Hospitals, Diagnostics & Pharma Units',
    shortName: 'Healthcare & Pharma',
    category: 'Govt, PSU & Healthcare',
    tag: 'Pan-India Clinical Compliance',
    description: 'Infection-control sanitation staff, biomedical waste handling stewards, 24/7 emergency ward security, and STP operators.',
    deploymentScale: '25–250+ hospital staff',
  },
  {
    id: 'govt-psu-tenders',
    name: 'Government Establishments, PSUs & Infrastructure EPCs',
    shortName: 'Govt, PSU & EPC',
    category: 'Govt, PSU & Healthcare',
    tag: 'GeM 4.0 · CPPP · CLRA Ready',
    description: 'Audit-ready statutory deployment with monthly EPF ECR, ESIC challans, Zone A/B wage parity, and PSARA Form-V compliance.',
    deploymentScale: '10–500+ contracted roles',
  },
];
