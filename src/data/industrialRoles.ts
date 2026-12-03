/**
 * src/data/industrialRoles.ts
 * Master B2B Industrial, Fabrication, Shutdown, IFM & Logistics Roles Registry
 */

export interface IndustrialRole {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Welders & Fabricators' | 'Fitters & Riggers' | 'Khalasi & Helpers' | 'Supervision & HSE' | 'IFM & Logistics';
  socCode: string;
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
    slug: 'certified-mig-tig-welder',
    title: 'Certified MIG, TIG & 6G IBR Industrial Welder',
    shortTitle: 'MIG / TIG / 6G Welder',
    category: 'Welders & Fabricators',
    socCode: 'NCO 7212.01',
    certifications: ['3G/4G/6G ASME Sec IX & IBR Trade Test Pass', 'Factories Act Form 35 Medical Clearance'],
    oshaRequired: ['Hot-Work Permit Isolation', 'FR Leather Apron, Auto-Darkening Helmet & Flashback Checks'],
    equipmentHandled: ['MIG/MAG CO2 Machines', 'GTAW TIG Argon Inverters', '400A SMAW Rectifiers', 'Electrode Baking Ovens'],
    baseHourlyRange: { min: 28000, max: 42000 },
    responsibilities: [
      'Execute structural steel, carbon steel & SS 304/316 pipe welding to <2% radiography rework tolerances.',
      'Follow WPS/PQR welding parameters, root purging, and pre-heating procedures during boiler & kiln shutdowns.',
      'Maintain clean weld passes ready for Dye Penetrant (DP), Ultrasonic (UT), and X-Ray inspections.',
    ],
    workEnvironment: 'Integrated steel mills, refineries, captive power plants & heavy fabrication workshops.',
    relatedRoleSlugs: ['millwright-pipe-fitter', 'khalasi-rigger-crew', 'industrial-safety-supervisor'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'millwright-pipe-fitter',
    title: 'Millwright Fitter (MW Fitter), Pipe Fitter & Structural Fabricator',
    shortTitle: 'MW Fitter & Fabricator',
    category: 'Fitters & Riggers',
    socCode: 'NCO 7233.01',
    certifications: ['ITI Fitter / Blueprint & Isometric Qualification', 'Laser/Dial-Gauge Shaft Alignment Verified'],
    oshaRequired: ['LOTO Positive Isolation Lockouts', 'Confined Space & Rotary Equipment Safety'],
    equipmentHandled: ['Laser/Dial Alignment Kits', 'Hydraulic Torque Wrenches', 'Oxy-Fuel Pug Cutters', 'Vernier & Bore Gauges'],
    baseHourlyRange: { min: 32000, max: 45000 },
    responsibilities: [
      'Align steam turbines, multistage pumps, heavy rolling-stand gearboxes & rotary kiln trunnion rollers.',
      'Fabricate, bevel & fit up isometric process piping, boiler headers, and heavy PEB girders per GA drawings.',
      'Execute precision bearing clearance checks and hydrostatic valve overhaul testing during turnarounds.',
    ],
    workEnvironment: 'Thermal power stations, petrochemical turnarounds, steel mills & cement kilns.',
    relatedRoleSlugs: ['certified-mig-tig-welder', 'khalasi-rigger-crew', 'industrial-safety-supervisor'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'khalasi-rigger-crew',
    title: 'SWL Certified Rigger & Bulk Khalasi Erection Crew',
    shortTitle: 'Khalasi & Rigger Crew',
    category: 'Khalasi & Helpers',
    socCode: 'NCO 7215.01',
    certifications: ['IS 13367 Crane Signaling & SWL Sling Certification', 'Form 35 Physical & Height Clearance'],
    oshaRequired: ['Double-Lanyard Full Body Harness', 'Pinch-Point & Overhead Crane Barricading Safety'],
    equipmentHandled: ['1T–20T Chain-Pulley Blocks', 'Tirfors & Hydraulic Jacks', 'D-Shackles, Web Slings & Tag Lines'],
    baseHourlyRange: { min: 20000, max: 30000 },
    responsibilities: [
      'Execute heavy equipment shifting, EOT/crawler crane slinging, structural girder erection & mill roll changes.',
      'Follow IS 13367 hand/VHF crane signaling for blind heavy lifts in refineries, smelters & EPC sites.',
      'Operate hydraulic jacks, steel rollers & chain blocks for machinery positioning cleanly on shutdown timelines.',
    ],
    workEnvironment: 'Rolling mills, construction/erection yards, refineries, ports & captive power turnarounds.',
    relatedRoleSlugs: ['millwright-pipe-fitter', 'factory-production-helper', 'industrial-safety-supervisor'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'industrial-safety-supervisor',
    title: 'Engineer, Diploma, Safety Supervisor & Erection Foreman',
    shortTitle: 'Foreman & Safety Supervisor',
    category: 'Supervision & HSE',
    socCode: 'NCO 3257.01',
    certifications: ['BE/Diploma Engineering OR NEBOSH IGC / IOSH / DISH HSE', '10+ Years Foreman Site Leadership'],
    oshaRequired: ['Factories Act Permit-to-Work (PTW) Issuer', 'Toolbox Talk (TBT), LOTO & Confined-Space Gas Audits'],
    equipmentHandled: ['Multi-Gas Detectors', 'Laser Distance Meters', 'Digital DPR & QA/QC Weld Log Tablets'],
    baseHourlyRange: { min: 28000, max: 52000 },
    responsibilities: [
      'Coordinate daily multi-trade deployment rosters (226+ workmen strength) alongside client engineering managers.',
      'Verify hot-work permits, height harnesses, SWL slings, and LOTO electrical isolation prior to every shift.',
      'Compile inch-dia welding logs, structural tonnage DPRs, and monthly CLRA/EPF compliance records.',
    ],
    workEnvironment: 'Heavy steel turnarounds, PSU thermal AOH, petrochemical turnarounds & EPC infra packages.',
    relatedRoleSlugs: ['certified-mig-tig-welder', 'millwright-pipe-fitter', 'khalasi-rigger-crew'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'warehouse-loader-hamali',
    title: 'Warehouse Loader, Unloader & Hamali Gang Crew',
    shortTitle: 'Loader / Hamali Crew',
    category: 'IFM & Logistics',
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
    relatedRoleSlugs: ['forklift-reach-truck-operator', 'factory-production-helper'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'forklift-reach-truck-operator',
    title: 'Certified Forklift & Reach Truck MHE Operator',
    shortTitle: 'Forklift / Reach Truck Operator',
    category: 'IFM & Logistics',
    socCode: 'NCO 8344.01',
    certifications: ['Valid LMV/HMV Transport Driving License', 'MHE Reach-Truck Practical Evaluation Pass'],
    oshaRequired: ['IS/OSHA Powered Industrial Truck Speed & Horn Discipline', 'Pre-Shift Hydraulic Check'],
    equipmentHandled: ['3T–5T Counterbalance Diesel/Electric Forklifts', 'High-Reach VNA Stackers', 'Electric Pallet Stackers'],
    baseHourlyRange: { min: 17500, max: 24500 },
    responsibilities: [
      'Stack and retrieve high-bay pallet loads up to 11 meters safely across narrow racking aisles.',
      'Load heavy IBC drums and jumbo FIBC bags onto flatbeds with zero structural rack damage.',
    ],
    workEnvironment: 'High-bay 3PL warehouses, steel coil yards, and petrochemical dispatch bays.',
    relatedRoleSlugs: ['warehouse-loader-hamali', 'factory-production-helper'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'mechanized-housekeeping-operator',
    title: 'Mechanized Housekeeping & Cleanroom Sanitization Operator',
    shortTitle: 'IFM Housekeeping Crew',
    category: 'IFM & Logistics',
    socCode: 'NCO 9112.01',
    certifications: ['IFM Chemical Dilution & Color-Coded SOP Certification', 'Aadhaar KYC & Police Verification'],
    oshaRequired: ['MSDS Chemical Handling', 'Biomedical / Industrial Waste Segregation & Slip-Signage'],
    equipmentHandled: ['Ride-On Auto Floor Scrubbers', 'Single-Disc Rotary Buffers', 'Wet/Dry HEPA Vacuums', 'High-Pressure Jet Washers'],
    baseHourlyRange: { min: 13200, max: 17500 },
    responsibilities: [
      'Maintain dust-free corporate offices, pharma GMP cleanrooms, washrooms, and factory shop floors.',
      'Operate mechanized scrubber-dryers during non-peak traffic hours with zero surface residues.',
    ],
    workEnvironment: 'IT parks, pharma cleanrooms, multi-specialty hospitals, and modern plants.',
    relatedRoleSlugs: ['iti-licensed-electrician-mep', 'factory-production-helper'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'iti-licensed-electrician-mep',
    title: 'ITI Licensed HT/LT Electrician & DG Utility Operator',
    shortTitle: 'ITI HT/LT Electrician',
    category: 'Fitters & Riggers',
    socCode: 'NCO 7411.01',
    certifications: ['NCVT/SCVT ITI Electrician Certificate', 'State Licensing Board Wireman / Supervisor Permit'],
    oshaRequired: ['LOTO Lockout/Tagout Isolation', 'Class-0 Insulated Gloves & Arc-Flash PPE'],
    equipmentHandled: ['11kV/33kV VCB & ACB Switchgear Panels', '500kVA–2000kVA DG Sets', 'VFD Drives & Welding Rectifiers'],
    baseHourlyRange: { min: 22000, max: 35000 },
    responsibilities: [
      'Manage welding rectifier banks, temporary shutdown lighting, HT transformer panels & DG synchronization.',
      'Troubleshoot single/three-phase production line tripping faults under strict LOTO permits.',
    ],
    workEnvironment: 'IT SEZ power blocks, steel rolling mills, fabrication yards, and hospitals.',
    relatedRoleSlugs: ['hvac-chiller-bms-technician', 'factory-production-helper', 'khalasi-rigger-crew'],
    indexabilityStatus: 'eligible',
    featured: true,
  },
  {
    slug: 'hvac-chiller-bms-technician',
    title: 'Industrial HVAC Chiller, AHU & BMS Plant Technician',
    shortTitle: 'HVAC / Chiller Tech',
    category: 'Fitters & Riggers',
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
    title: 'Factory Production Helper, Fettler & Machine Attendant',
    shortTitle: 'Factory & Plant Helper',
    category: 'Khalasi & Helpers',
    socCode: 'NCO 9329.01',
    certifications: ['Factories Act Medical Fitness Certificate (Form 35)', 'Aadhaar Biometric & Bank Verification'],
    oshaRequired: ['5S Shop-Floor Safety & Machine Safety Interlock Compliance', 'Mandatory Helmets/Safety Shoes'],
    equipmentHandled: ['Automated Packaging Lines', 'Punching & Stamping Feeds', 'Grinding/Fettling Bays'],
    baseHourlyRange: { min: 15500, max: 20500 },
    responsibilities: [
      'Support shopfloor fabrication helpers, machine feeding, material shifting & visual QC sorting.',
      'Maintain 5S bay readiness alongside welders, fitters & CNC technicians across rotating plant shifts.',
    ],
    workEnvironment: 'Steel plants, foundries, auto ancillaries, FMCG bottling & engineering karkhanas.',
    relatedRoleSlugs: ['khalasi-rigger-crew', 'warehouse-loader-hamali', 'certified-mig-tig-welder'],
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
