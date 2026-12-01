export interface EnterpriseClientSector {
  id: string;
  name: string;
  shortName: string;
  category:
    | 'Heavy Steel & Power'
    | 'Engineering & Foundries'
    | '3PL Warehousing & Logistics'
    | 'IT Parks & Commercial'
    | 'Govt, PSU & Healthcare';
  tag: string;
  description: string;
  deploymentScale: string;
}

export const ENTERPRISE_CLIENT_SECTORS: EnterpriseClientSector[] = [
  {
    id: 'steel-power-refinery',
    name: 'Integrated Steel Plants, Captive Power & Petrochemical Complexes',
    shortName: 'Steel, Power & Refineries',
    category: 'Heavy Steel & Power',
    tag: 'Durgapur · Rourkela · Haldia · Jamnagar',
    description:
      'Coupon-tested MIG/TIG/6G welders, Millwright & pipe fitters, SWL-certified riggers, Khalasi gangs, and DISH safety supervisors.',
    deploymentScale: '40–250+ turnaround crew',
  },
  {
    id: 'heavy-epc-foundries',
    name: 'Heavy Engineering, Structural Fabrication & Foundry Karkhanas',
    shortName: 'Engineering & Foundries',
    category: 'Engineering & Foundries',
    tag: 'Howrah · Jamshedpur · Raipur · Pune',
    description:
      'Blueprint fabricators, structural fitters, EOT crane riggers, furnace/fettling helpers, and third-party CLRA factory payroll.',
    deploymentScale: '25–200+ skilled & helper team',
  },
  {
    id: 'logistics-3pl-ports',
    name: 'Grade-A Warehouses, 3PL Parks & Port Tank Terminals',
    shortName: 'Warehousing & Ports',
    category: '3PL Warehousing & Logistics',
    tag: 'Dankuni · Uluberia · Haldia · Bhiwandi',
    description:
      'High-volume Hamali loading/unloading gangs, licensed forklift & reach-truck MHE operators, WMS pickers, and marine cargo Khalasis.',
    deploymentScale: '30–300+ dock & plant crew',
  },
  {
    id: 'it-parks-sez',
    name: 'IT/ITES Campuses, Data Centers & Commercial SEZs',
    shortName: 'IT Parks & Commercial',
    category: 'IT Parks & Commercial',
    tag: 'Salt Lake Sec V · New Town · Bengaluru',
    description:
      'Soft IFM mechanized housekeeping, BMS/DG MEP maintenance technicians, HVAC chiller mechanics, and corporate pantry/peon staff.',
    deploymentScale: '20–300+ IFM team',
  },
  {
    id: 'hospitals-pharma',
    name: 'Multi-Specialty Hospitals, Diagnostics & WHO-GMP Pharma Units',
    shortName: 'Healthcare & Pharma',
    category: 'Govt, PSU & Healthcare',
    tag: 'Pan-India Clinical Compliance',
    description:
      'NABH infection-control sanitation staff, biomedical waste handling stewards, GDA ward attendants, and AHU/cleanroom MEP operators.',
    deploymentScale: '25–250+ hospital & pharma staff',
  },
  {
    id: 'govt-psu-tenders',
    name: 'Government Establishments, PSUs & Railway Fabrication EPCs',
    shortName: 'Govt, PSU & EPC',
    category: 'Govt, PSU & Healthcare',
    tag: 'GeM 4.0 · CPPP · CLRA Form-VI',
    description:
      'Audit-ready statutory deployment with monthly EPF TRRN/ECR challans, ESIC coverage, Zone A/B wage parity, and Form 35 medicals.',
    deploymentScale: '10–500+ contracted roles',
  },
];
