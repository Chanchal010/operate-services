/**
 * src/data/industrialCorridors.ts
 * West Bengal Priority & Pan-India Industrial Corridors Registry
 */

export interface IndustrialCorridor {
  slug: string;
  name: string;
  shortName: string;
  state: string;
  stateCode: string;
  metroArea: string;
  corridorType: 'Petrochemical' | 'Logistics' | 'Heavy Manufacturing' | 'IT & Cleanroom' | 'Maritime & Port' | 'Automotive';
  keyZones: string[];
  wageBenchmark: {
    minHourly: number;
    maxHourly: number;
    overtimeMultiplier: number;
  };
  primaryHighways: string[];
  railheadsAndPorts: string[];
  airCargoHubs: string[];
  oshaJurisdiction: string;
  prevailingWageLaw: string;
  activeFacilitiesCount: number;
  deploymentSlaHours: number;
  nearestOpsCenter: string;
  featured?: boolean;
}

export const INDUSTRIAL_CORRIDORS: IndustrialCorridor[] = [
  {
    slug: 'kolkata-dankuni-nh19-logistics-corridor',
    name: 'Kolkata–Dankuni NH-19 Logistics & Warehousing Corridor',
    shortName: 'Dankuni NH-19 Corridor',
    state: 'West Bengal',
    stateCode: 'WB',
    metroArea: 'Kolkata Metropolitan Area / Hooghly',
    corridorType: 'Logistics',
    keyZones: ['Dankuni Freight Hub', 'Kona Expressway', 'Domjur Industrial Belt', 'Singur Logistics Park', 'Ballygunge-Howrah Gateway'],
    wageBenchmark: { minHourly: 13800, maxHourly: 24500, overtimeMultiplier: 2.0 },
    primaryHighways: ['NH-19 (Delhi Road)', 'NH-16 Junction', 'Kona Expressway', 'Belghoria Expressway'],
    railheadsAndPorts: ['Dankuni Dedicated Freight Corridor (DFCC) Terminal', 'Shalimar Freight Terminal', 'Syama Prasad Mookerjee Port (Kolkata Dock)'],
    airCargoHubs: ['Netaji Subhas Chandra Bose International Airport (CCU Cargo)'],
    oshaJurisdiction: 'West Bengal Directorate of Factories & Labour Commissionerate Jurisdiction',
    prevailingWageLaw: 'WB Minimum Wages Zone A (Unskilled ₹11,648 – Highly Skilled ₹15,526+ Basic) + EPF 13% + ESIC 3.25%',
    activeFacilitiesCount: 184,
    deploymentSlaHours: 12,
    nearestOpsCenter: 'Kolkata Eastern Command HQ — Sector V & Dankuni Deployment Desk',
    featured: true,
  },
  {
    slug: 'howrah-uluberia-nh16-freight-corridor',
    name: 'Howrah–Dhulagarh–Uluberia NH-16 Industrial & 3PL Belt',
    shortName: 'Uluberia NH-16 Freight Belt',
    state: 'West Bengal',
    stateCode: 'WB',
    metroArea: 'Howrah Industrial District',
    corridorType: 'Logistics',
    keyZones: ['Dhulagarh Truck & Logistics Park', 'Sankrail Industrial Park (WBIDC)', 'Uluberia Industrial Growth Centre', 'Bagnan Packaging Cluster', 'Amta Road Foundry Belt'],
    wageBenchmark: { minHourly: 13500, maxHourly: 23000, overtimeMultiplier: 2.0 },
    primaryHighways: ['NH-16 (Bombay Road)', 'Andul Road', 'Howrah–Amta Corridor'],
    railheadsAndPorts: ['Sankrail Goods Shed', 'Uluberia Railway Siding', 'Kolkata Dock System (KDS)'],
    airCargoHubs: ['NSCBI Kolkata Air Cargo (45 min via Kona Expy)'],
    oshaJurisdiction: 'WB Labour Commissionerate (Howrah) & Factories Inspectorate',
    prevailingWageLaw: 'WB Zone A / Zone B Notified Schedules + CLRA (WB) Rules 1975',
    activeFacilitiesCount: 220,
    deploymentSlaHours: 14,
    nearestOpsCenter: 'Howrah–Uluberia Logistics Desk — Sankrail / Dankuni Hub',
    featured: true,
  },
  {
    slug: 'salt-lake-new-town-bantala-it-corridor',
    name: 'Salt Lake Sector V, New Town & Bantala SEZ Corridor',
    shortName: 'Sector V & New Town SEZ',
    state: 'West Bengal',
    stateCode: 'WB',
    metroArea: 'Bidhannagar & Rajarhat, Kolkata',
    corridorType: 'IT & Cleanroom',
    keyZones: ['Salt Lake Sector V IT/ITES Hub', 'New Town Action Area I–III', 'Bantala Leather & Biotech Complex', 'Tardaha SEZ'],
    wageBenchmark: { minHourly: 14500, maxHourly: 28000, overtimeMultiplier: 2.0 },
    primaryHighways: ['EM Bypass', 'Biswa Bangla Sarani', 'VIP Road'],
    railheadsAndPorts: ['Sealdah Terminus', 'Kolkata Chitpur Rail Terminal'],
    airCargoHubs: ['NSCBI International Airport Kolkata (20 min)'],
    oshaJurisdiction: 'WB Shops & Establishments Act + CLRA Form-VI Home Dept West Bengal',
    prevailingWageLaw: 'WB Zone A (Municipal Corporation) Statutory Wages + LWF & Gratuity',
    activeFacilitiesCount: 265,
    deploymentSlaHours: 8,
    nearestOpsCenter: 'OperateServices Corporate HQ — Block EN Sector V, Salt Lake',
    featured: true,
  },
  {
    slug: 'haldia-petrochemical-dock-corridor',
    name: 'Haldia Dock Complex, Petrochemical & Refinery Belt',
    shortName: 'Haldia Dock & Petrochem',
    state: 'West Bengal',
    stateCode: 'WB',
    metroArea: 'Purba Medinipur / Haldia Port Zone',
    corridorType: 'Petrochemical',
    keyZones: ['Haldia Dock Complex (HDC)', 'Chiranjibpur Oil Terminal', 'Durgachak Petrochemical Estate', 'Sutahata Tank Farm'],
    wageBenchmark: { minHourly: 15200, maxHourly: 29500, overtimeMultiplier: 2.0 },
    primaryHighways: ['NH-116 (Mecheda–Haldia)', 'Haldia–Tamluk State Highway'],
    railheadsAndPorts: ['Haldia Dock Complex (Major Port)', 'Durgachak Town Siding'],
    airCargoHubs: ['NSCBI Kolkata Air Cargo (115 km)'],
    oshaJurisdiction: 'Directorate of Industrial Safety & Health (DISH WB) & Dock Safety Inspectorate',
    prevailingWageLaw: 'WB Statutory Zone Wages + Hazardous Process Safety Allowances',
    activeFacilitiesCount: 112,
    deploymentSlaHours: 18,
    nearestOpsCenter: 'Haldia Dock & Petrochemical Desk — Durgachak',
    featured: true,
  },
  {
    slug: 'durgapur-asansol-steel-corridor',
    name: 'Durgapur–Asansol Integrated Steel, Power & Cement Belt',
    shortName: 'Durgapur–Asansol Steel Belt',
    state: 'West Bengal',
    stateCode: 'WB',
    metroArea: 'Paschim Bardhaman Industrial Region',
    corridorType: 'Heavy Manufacturing',
    keyZones: ['Durgapur Alloy & Steel Belt', 'Angadpur Industrial Estate', 'Barjora Industrial Park (Bankura)', 'Jamuria Sponge Iron & Cement Zone', 'Andal Aerotropolis'],
    wageBenchmark: { minHourly: 14200, maxHourly: 27000, overtimeMultiplier: 2.0 },
    primaryHighways: ['NH-19 (Grand Trunk Road / AH1)', 'SH-9 Bankura Link'],
    railheadsAndPorts: ['Durgapur Steel Plant Siding', 'Andal Junction Marshalling Yard'],
    airCargoHubs: ['Kazi Nazrul Islam Airport (Andal / Durgapur RDP)'],
    oshaJurisdiction: 'WB Directorate of Factories (Asansol/Durgapur Circle)',
    prevailingWageLaw: 'WB Zone A Municipal + CLRA Section 21 Principal Employer Compliance',
    activeFacilitiesCount: 175,
    deploymentSlaHours: 18,
    nearestOpsCenter: 'Durgapur City Centre Regional Operations Desk',
    featured: true,
  },
  {
    slug: 'kharagpur-vidyasagar-industrial-corridor',
    name: 'Kharagpur–Vidyasagar–Raghunathpur Heavy Engineering Corridor',
    shortName: 'Kharagpur–Vidyasagar Park',
    state: 'West Bengal',
    stateCode: 'WB',
    metroArea: 'Paschim Medinipur & Purulia Industrial Zone',
    corridorType: 'Heavy Manufacturing',
    keyZones: ['Vidyasagar Industrial Park', 'Nimpura Industrial Estate', 'Gokulpur Steel & Foundry Zone', 'Kalaikunda Logistics Belt'],
    wageBenchmark: { minHourly: 13800, maxHourly: 25000, overtimeMultiplier: 2.0 },
    primaryHighways: ['NH-16 (Kolkata–Mumbai)', 'NH-14 (Kharagpur–Jamshedpur Link)'],
    railheadsAndPorts: ['Kharagpur Railway Workshop & Junction', 'Nimpura Freight Yard'],
    airCargoHubs: ['NSCBI Kolkata / Ranchi Airport'],
    oshaJurisdiction: 'WB Factories Inspectorate (Medinipur) & CLRA Form-VI Control Cell',
    prevailingWageLaw: 'WB Zone A/B Statutory Wages + Factories Act 1948 Compliance',
    activeFacilitiesCount: 96,
    deploymentSlaHours: 24,
    nearestOpsCenter: 'Kharagpur & Vidyasagar Field Deployment Desk',
    featured: true,
  },
  {
    slug: 'siliguri-fulbari-north-bengal-corridor',
    name: 'Siliguri–Fulbari–Bagdogra North Bengal Logistics Corridor',
    shortName: 'Siliguri–Fulbari Gateway',
    state: 'West Bengal',
    stateCode: 'WB',
    metroArea: 'Siliguri / Jalpaiguri / Bagdogra',
    corridorType: 'Logistics',
    keyZones: ['Fulbari Land Customs & Cold Chain Park', 'Dabgram Industrial Estate', 'Matigara FMCG Hubs', 'Bagdogra Cargo Terminal Zone'],
    wageBenchmark: { minHourly: 13200, maxHourly: 22000, overtimeMultiplier: 2.0 },
    primaryHighways: ['NH-27 (East-West Corridor)', 'NH-10 (Sikkim Highway)', 'Asian Highway 2'],
    railheadsAndPorts: ['New Jalpaiguri (NJP) Intermodal Rail Hub'],
    airCargoHubs: ['Bagdogra International Airport (IXB Cargo)'],
    oshaJurisdiction: 'WB Labour Dept (Siliguri Regional Office)',
    prevailingWageLaw: 'WB Zone A (Siliguri Municipal Corp) & Tea/Logistics Schedules',
    activeFacilitiesCount: 118,
    deploymentSlaHours: 24,
    nearestOpsCenter: 'Siliguri Sevoke Road North Bengal Command',
    featured: true,
  },
  {
    slug: 'pune-chakan-talegaon-automotive-belt',
    name: 'Pune–Chakan–Ranjangaon MIDC Automotive & EV Corridor',
    shortName: 'Pune Chakan MIDC',
    state: 'Maharashtra',
    stateCode: 'MH',
    metroArea: 'Pune Metropolitan MIDC Belt',
    corridorType: 'Automotive',
    keyZones: ['Chakan MIDC Phases I–V', 'Talegaon Engineering Zone', 'Ranjangaon Mega Food & EV Park', 'Bhosari Industrial Area'],
    wageBenchmark: { minHourly: 16500, maxHourly: 34000, overtimeMultiplier: 2.0 },
    primaryHighways: ['NH-60 (Pune–Nashik)', 'Mumbai–Pune Expressway', 'Chakan–Shikrapur Spine'],
    railheadsAndPorts: ['Talegaon Rail Siding', 'JNPT Nhava Sheva (135 km)'],
    airCargoHubs: ['Pune International Airport (PNQ Cargo)'],
    oshaJurisdiction: 'Maharashtra DISH & CLRA Form-VI Home Department (Mumbai)',
    prevailingWageLaw: 'Maharashtra Zone I Engineering & Shops Act Minimum Wages + MLWF',
    activeFacilitiesCount: 285,
    deploymentSlaHours: 24,
    nearestOpsCenter: 'Pune Chakan MIDC Regional Hub',
    featured: true,
  },
  {
    slug: 'mumbai-bhiwandi-nhava-sheva-logistics',
    name: 'Mumbai MMR–Bhiwandi–JNPT Port 3PL Logistics Spine',
    shortName: 'Bhiwandi & JNPT Spine',
    state: 'Maharashtra',
    stateCode: 'MH',
    metroArea: 'Mumbai Metropolitan & Thane District',
    corridorType: 'Maritime & Port',
    keyZones: ['Bhiwandi Mankoli Mega Warehousing', 'Taloja MIDC', 'Panvel–JNPT CFS Terminals', 'Andheri SEEPZ & BKC'],
    wageBenchmark: { minHourly: 17000, maxHourly: 32000, overtimeMultiplier: 2.0 },
    primaryHighways: ['NH-160 (Mumbai–Agra)', 'Sion–Panvel Expressway', 'NH-48'],
    railheadsAndPorts: ['Jawaharlal Nehru Port (JNPT)', 'Bhiwandi Road Freight Terminal'],
    airCargoHubs: ['CSMIA Mumbai Air Cargo Complex (BOM)'],
    oshaJurisdiction: 'Maharashtra Labour Commissionerate & skilled fabrication & plant trades Board Compliance',
    prevailingWageLaw: 'Maharashtra Zone I Shops & Commercial Establishments Wages',
    activeFacilitiesCount: 340,
    deploymentSlaHours: 16,
    nearestOpsCenter: 'Mumbai Andheri East & Bhiwandi Operations Desk',
  },
  {
    slug: 'bengaluru-peenya-hoskote-corridor',
    name: 'Bengaluru Peenya–Whitefield–Hoskote Tech & Industrial Belt',
    shortName: 'Bengaluru Peenya & Hoskote',
    state: 'Karnataka',
    stateCode: 'KA',
    metroArea: 'Bengaluru Urban & Rural KIADB Zones',
    corridorType: 'IT & Cleanroom',
    keyZones: ['Peenya Industrial Area Phases I–IV', 'Hoskote 3PL Logistics Cluster', 'Bommasandra & Electronic City', 'Whitefield ITPB'],
    wageBenchmark: { minHourly: 17500, maxHourly: 35000, overtimeMultiplier: 2.0 },
    primaryHighways: ['NH-48 (Tumakuru Rd)', 'NH-75 (Hoskote Expressway)', 'NICE Peripheral Ring Road'],
    railheadsAndPorts: ['Whitefield Inland Container Depot (ICD)', 'Yesvantpur Freight Complex'],
    airCargoHubs: ['Kempegowda International Airport (BLR Cargo Village)'],
    oshaJurisdiction: 'Karnataka Dept of Factories, Boilers & Industrial Safety',
    prevailingWageLaw: 'Karnataka Zone I Statutory Minimum Wages + Karnataka LWF',
    activeFacilitiesCount: 295,
    deploymentSlaHours: 24,
    nearestOpsCenter: 'Bengaluru Peenya & Whitefield Operations Desk',
  },
];

export function getAllCorridors(): IndustrialCorridor[] {
  return INDUSTRIAL_CORRIDORS;
}

export function getCorridorBySlug(slug: string): IndustrialCorridor | undefined {
  return INDUSTRIAL_CORRIDORS.find((c) => c.slug === slug);
}
