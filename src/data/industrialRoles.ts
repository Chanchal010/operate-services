/**
 * src/data/industrialRoles.ts
 * Master B2B Workforce & Security Roles Registry (West Bengal & Pan-India)
 */

export interface IndustrialRole {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Security' | 'IFM & Housekeeping' | 'Logistics & Hamali' | 'Factory & MEP' | 'Payroll';
  socCode: string; // NCO-2015 National Classification of Occupations (India)
  certifications: string[];
  oshaRequired: string[];
  equipmentHandled: string[];
  baseHourlyRange: {
    min: number;
    max: number;
  };
  responsibilities: string[];
  workEnvironment: string;
  relatedRoleSlugs: string[];
  indexabilityStatus: 'eligible' | 'not-yet-eligible' | 'noindex';
  featured?: boolean;
}

export const INDUSTRIAL_ROLES: IndustrialRole[] = [
  {
    slug: 'psara-industrial-security-guard',
    title: 'PSARA Certified Industrial Security Guard',
    shortTitle: 'PSARA Security Guard',
    category: 'Security',
    socCode: 'NCO 5414.01',
    certifications: ['PSARA 160-Hour Guard Training Certificate', 'Valid Police Character Certificate (PCC)'],
    oshaRequired: ['Fire Extinguisher Drill Certification', 'Emergency Evacuation & Gate Safety Protocol'],
    equipmentHandled: ['HHMD Metal Detectors', 'Under-Vehicle Search Mirrors', 'Digital Guard Tour Patrol Scanners', 'VHF Walkie-Talkies'],
    baseHourlyRange: { min: 14500, max: 19500 },
    responsibilities: [
      'Enforce strict 24/7 factory gate pass, contractor labour inward/outward, and material weighbridge registers.',
      'Execute hourly perimeter rounds with GPS guard-tour tagging across godowns and transformer yards.',
      'Conduct incoming truck seal verification and vehicle chassis checks at bonded docks.',
    ],
    workEnvironment: 'Manufacturing plants, 3PL warehouses, SEZs, and corporate campuses.',
    relatedRoleSlugs: ['armed-ex-serviceman-gunman', 'warehouse-loader-hamali', 'mechanized-housekeeping-operator'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'armed-ex-serviceman-gunman',
    title: 'Armed Security Guard & Ex-Serviceman Supervisor',
    shortTitle: 'Armed Guard / ESM',
    category: 'Security',
    socCode: 'NCO 5414.02',
    certifications: ['All-India / State Arms License (NPB)', 'Ex-Servicemen Discharge Book or PSARA Armed Clearence'],
    oshaRequired: ['Safe Firearm Handling & Armory SOP', 'High-Value Cash / Perimeter QRT Protocol'],
    equipmentHandled: ['12-Bore DBBL / Approved Firearms', 'Biometric Access Consoles', 'CCTV Control Room Consoles'],
    baseHourlyRange: { min: 22000, max: 32000 },
    responsibilities: [
      'Provide armed deterrence at high-value bullion vaults, bank currency chests, and isolated plant boundaries.',
      'Command 3-shift unarmed guard rosters and audit daily handover parading records.',
      'Coordinate emergency incident escalation with local police stations and plant directors.',
    ],
    workEnvironment: 'Petrochemical terminals, bullion hubs, cash logistics, and heavy factories.',
    relatedRoleSlugs: ['psara-industrial-security-guard', 'warehouse-loader-hamali'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'warehouse-loader-hamali',
    title: 'Warehouse Loader, Unloader & Hamali Gang Crew',
    shortTitle: 'Loader / Hamali Crew',
    category: 'Logistics & Hamali',
    socCode: 'NCO 9333.01',
    certifications: ['Aadhaar Biometric KYC & ESIC Pehchan Card', 'Manual Material Handling Safety Briefing'],
    oshaRequired: ['Steel-Toe Safety Shoe PPE', 'Safe Carton Stacking & Dock Wheel Chock Rules'],
    equipmentHandled: ['Hydraulic Hand Pallet Trucks (HPT)', 'Shrink-Wrap Trolleys', 'Conveyor Boom Loaders', 'RF Barcode Scanners'],
    baseHourlyRange: { min: 13800, max: 18500 },
    responsibilities: [
      'Perform rapid loading, unloading, container de-stuffing, and palletizing on FMCG & 3PL docks.',
      'Sort cartons by SKU zones, assist checker tallies, and maintain zero damage during bay transfer.',
      'Execute cyclic inventory counting and staging along dispatch bays.',
    ],
    workEnvironment: 'Fulfilment centers, cold storage chambers, ICDs, and FMCG mother depots.',
    relatedRoleSlugs: ['forklift-reach-truck-operator', 'psara-industrial-security-guard', 'factory-production-helper'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'forklift-reach-truck-operator',
    title: 'Certified Forklift & Reach Truck MHE Operator',
    shortTitle: 'Forklift / Reach Truck Operator',
    category: 'Logistics & Hamali',
    socCode: 'NCO 8344.01',
    certifications: ['Valid LMV/HMV Transport Driving License', 'MHE Reach-Truck Practical Evaluation Pass'],
    oshaRequired: ['IS/OSHA Powered Industrial Truck Speed & Horn Discipline', 'Pre-Shift Hydraulic Check'],
    equipmentHandled: ['3T–5T Counterbalance Diesel/Electric Forklifts', 'High-Reach VNA Stackers', 'Electric Pallet Stackers'],
    baseHourlyRange: { min: 17500, max: 24500 },
    responsibilities: [
      'Stack and retrieve high-bay pallet loads up to 11 meters safely across narrow racking aisles.',
      'Load heavy IBC drums and jumbo FIBC bags onto flatbeds with zero structural rack damage.',
      'Perform daily battery charging/distilled water checks and shift safety log sign-offs.',
    ],
    workEnvironment: 'High-bay 3PL warehouses, steel coils yards, and petrochemical dispatch bays.',
    relatedRoleSlugs: ['warehouse-loader-hamali', 'factory-production-helper'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'mechanized-housekeeping-operator',
    title: 'Mechanized Housekeeping & Cleanroom Sanitization Operator',
    shortTitle: 'IFM Housekeeping Crew',
    category: 'IFM & Housekeeping',
    socCode: 'NCO 9112.01',
    certifications: ['IFM Chemical Dilution & Color-Coded SOP Certification', 'Aadhaar KYC & Police Verification'],
    oshaRequired: ['MSDS Chemical Handling', 'Biomedical / Industrial Waste Segregation & Slip-Signage'],
    equipmentHandled: ['Ride-On Auto Floor Scrubbers', 'Single-Disc Rotary Buffers', 'Wet/Dry HEPA Vacuums', 'High-Pressure Jet Washers'],
    baseHourlyRange: { min: 13200, max: 17500 },
    responsibilities: [
      'Maintain dust-free corporate offices, pharma GMP cleanrooms, washrooms, and factory shop floors.',
      'Operate mechanized scrubber-dryers during non-peak traffic hours with zero surface residues.',
      'Adhere to strict hospital/campus sanitization checklists and consumable inventory logs.',
    ],
    workEnvironment: 'IT parks, pharma cleanrooms, multi-specialty hospitals, and modern plants.',
    relatedRoleSlugs: ['iti-licensed-electrician-mep', 'psara-industrial-security-guard'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'iti-licensed-electrician-mep',
    title: 'ITI Licensed HT/LT Electrician & DG Utility Operator',
    shortTitle: 'ITI HT/LT Electrician',
    category: 'Factory & MEP',
    socCode: 'NCO 7411.01',
    certifications: ['NCVT/SCVT ITI Electrician Certificate', 'State Licensing Board Wireman / Supervisor Permit'],
    oshaRequired: ['LOTO Lockout/Tagout Isolation', 'Class-0 Insulated Gloves & Arc-Flash PPE'],
    equipmentHandled: ['11kV/33kV VCB & ACB Switchgear Panels', '500kVA–2000kVA DG Sets', 'VFD Drives & Fluke Clamp Meters'],
    baseHourlyRange: { min: 19500, max: 29500 },
    responsibilities: [
      'Operate and log daily HT transformer oil temperatures, PCC/MCC panels, and DG synchronization.',
      'Perform preventive breaker servicing, motor winding IR megatesting, and earthing pit checks.',
      'Troubleshoot single/three-phase production line tripping faults under strict LOTO permits.',
    ],
    workEnvironment: 'IT SEZ power blocks, steel rolling mills, cold chains, and hospitals.',
    relatedRoleSlugs: ['hvac-chiller-bms-technician', 'factory-production-helper'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'hvac-chiller-bms-technician',
    title: 'Industrial HVAC Chiller, AHU & BMS Plant Technician',
    shortTitle: 'HVAC / Chiller Tech',
    category: 'Factory & MEP',
    socCode: 'NCO 7127.01',
    certifications: ['ITI RAC (Refrigeration & Air Conditioning)', 'Chiller Plant Safety & EPA/CBRI Training'],
    oshaRequired: ['Refrigerant Pressure Handling', 'Electrical Panel LOTO & Cooling Tower Water Safety'],
    equipmentHandled: ['Screw & Centrifugal Water-Cooled Chillers', 'DX Packages & Precision AHUs', 'Siemens/Honeywell BMS Panels'],
    baseHourlyRange: { min: 21000, max: 31000 },
    responsibilities: [
      'Monitor chiller approach temperatures, condenser water pumps, and cleanroom HEPA differential pressures.',
      'Conduct coil cleaning, belt adjustments, refrigerant leak testing, and BMS alarm logging.',
    ],
    workEnvironment: 'Commercial IT towers, hospitals, cold chain facilities, and API pharma suites.',
    relatedRoleSlugs: ['iti-licensed-electrician-mep', 'mechanized-housekeeping-operator'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'factory-production-helper',
    title: 'Factory Production Line Helper & Machine Attendant',
    shortTitle: 'Factory Line Helper',
    category: 'Factory & MEP',
    socCode: 'NCO 9329.01',
    certifications: ['Factories Act Medical Fitness Certificate (Form 7)', 'Aadhaar Biometric & Bank Verification'],
    oshaRequired: ['5S Shop-Floor Safety & Machine Guarding Compliance', 'Mandatory Helmets/Safety Shoes'],
    equipmentHandled: ['Automated Packaging Lines', 'Punching & Stamping Feeds', 'Weighing & Labelling Consoles'],
    baseHourlyRange: { min: 13200, max: 17000 },
    responsibilities: [
      'Assist machine operators with raw-material feeding, finished goods bundling, and visual QC sorting.',
      'Keep machine bays clean per 5S methodology across rotating 8-hour plant shifts.',
    ],
    workEnvironment: 'FMCG bottling plants, plastic molding units, foundry workshops, and food factories.',
    relatedRoleSlugs: ['warehouse-loader-hamali', 'iti-licensed-electrician-mep'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
];

export function getAllIndustrialRoles(): IndustrialRole[] {
  return INDUSTRIAL_ROLES;
}

export function getRoleBySlug(slug: string): IndustrialRole | undefined {
  return INDUSTRIAL_ROLES.find((r) => r.slug === slug);
}
