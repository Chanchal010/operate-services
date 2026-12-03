// ============================================================
// OperateServices — Master 40-Trade NCVT / SCVT / PM-SETU Registry
// Powers Track A (Enterprise B2B Contracting) & Track B (Zero-Brokerage Hiring & Jobs)
// Zero PSARA / Zero Security Guards / Zero Unverified ISO Claims
// ============================================================

export interface ITICapabilityRow {
  roleTitle: string;
  equipmentAndSkills: string;
  qualificationCert: string;
}

export interface ITITradeProfile {
  slug: string; // e.g. 'electrician', 'rac-technician', 'ev-mechanic'
  name: string;
  shortName: string;
  categorySlug:
    | 'core-electrical-power'
    | 'hvac-cooling-datacenters'
    | 'manufacturing-heavy-industry'
    | 'new-age-pm-setu'
    | 'mechanical-plumbing-utilities'
    | 'logistics-smart-warehousing';
  categoryName: string;
  isPMSETUNewAge: boolean;
  ncvtScvtCode: string;
  certificationTags: string[];
  monthlyWageRange: [number, number]; // INR base take-home/minimum bracket
  dailyShiftRange: [number, number]; // INR per 8-hr shift
  directAnswerSummary: string; // 55-75 words AI-Overview optimized block
  capabilityMatrix: ITICapabilityRow[];
  pmSetuReadinessNote: string;
  industriesServed: string[];
  relatedTradeSlugs: string[];
  keywords: string[];
}

export const ITI_TRADES: ITITradeProfile[] = [
  // ==========================================================
  // 1. CORE ELECTRICAL & POWER (7 Trades)
  // ==========================================================
  {
    slug: 'electrician',
    name: 'ITI Electrician',
    shortName: 'ITI Electrician',
    categorySlug: 'core-electrical-power',
    categoryName: 'Core Electrical & Power',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-442 (2-Year NCVT/SCVT)',
    certificationTags: ['NCVT / SCVT', 'Supervisory Wireman License', 'LOTO Certified'],
    monthlyWageRange: [18500, 32000],
    dailyShiftRange: [720, 1250],
    directAnswerSummary:
      'OperateServices supplies NCVT/SCVT-verified ITI Electricians for 24x7 factory power distribution, LT/HT motor control centers (MCC), AMF panels, and industrial earthing systems. Enterprise contracts ship with CLRA Form-VI registration, EPF/ESIC challans, and LOTO Permit-to-Work induction, while SMEs can hire pre-screened ITI electricians directly at ₹0 brokerage.',
    capabilityMatrix: [
      {
        roleTitle: 'Shift Maintenance Electrician',
        equipmentAndSkills: '3-phase Star-Delta/VFD starters, MCC panels, megger IR testing, motor rewinding',
        qualificationCert: 'NCVT Electrician + State Wireman Permit',
      },
      {
        roleTitle: 'Industrial Cabling & Earthing Tech',
        equipmentAndSkills: 'Armoured XLPE glanding, copper/GI chemical earth pits, DB termination',
        qualificationCert: 'SCVT / NCVT + LOTO Safety Induction',
      },
      {
        roleTitle: 'HT/LT Shift Utility Technician',
        equipmentAndSkills: 'ACB/VCB racking, APFC capacitor bank balancing, harmonic load logs',
        qualificationCert: 'CITS / Supervisory License Holder',
      },
    ],
    pmSetuReadinessNote:
      'ITI Electrician cohorts updated under Skill India & PM-SETU smart-grid labs train on smart energy meters, VFD drives, and solar-hybrid net metering switchboards.',
    industriesServed: ['Steel & Rolling Mills', 'Automotive & EV Plants', 'IT Parks & Data Centers', 'Pharma Cleanrooms'],
    relatedTradeSlugs: ['wireman', 'ht-lt-panel-operator', 'dg-set-operator', 'plc-scada-technician'],
    keywords: ['hire iti electrician', 'iti electrician contract staffing', 'industrial electrician manpower', 'wireman license technician'],
  },
  {
    slug: 'wireman',
    name: 'ITI Wireman',
    shortName: 'ITI Wireman',
    categorySlug: 'core-electrical-power',
    categoryName: 'Core Electrical & Power',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-441 (2-Year NCVT/SCVT)',
    certificationTags: ['NCVT / SCVT', 'CEA Licensing Board Permit', 'IS 732 Conduit Norms'],
    monthlyWageRange: [17000, 27500],
    dailyShiftRange: [680, 1080],
    directAnswerSummary:
      'OperateServices deploys CEA-licensed ITI Wiremen specializing in heavy industrial busbar trunking, concealed conduit layout, distribution board dress-up, and high-bay factory lighting retrofits. Both multi-shift CLRA contract squads and zero-brokerage direct SME hires arrive with Aadhaar eKYC, insulated PPE tools, and Form 35 medical clearance.',
    capabilityMatrix: [
      {
        roleTitle: 'Commercial & Plant Wireman',
        equipmentAndSkills: 'Busbar risers, armoured tray laying, ELCB/RCCB fault isolation, earth continuity',
        qualificationCert: 'NCVT Wireman + State Licensing Permit',
      },
      {
        roleTitle: 'Warehouse & Shed Lighting Tech',
        equipmentAndSkills: 'High-bay LED arrays, emergency exit inverters, motion-sensor trunking',
        qualificationCert: 'SCVT Wireman + Working-at-Height PTW',
      },
      {
        roleTitle: 'Panel Wiring Assembly Tech',
        equipmentAndSkills: 'Ferrule stamping, DIN rail crimping, schematic point-to-point continuity test',
        qualificationCert: 'NCVT Wireman + IPC Wiring Basics',
      },
    ],
    pmSetuReadinessNote:
      'PM-SETU modular cabling tracks equip ITI Wiremen with structured fiber-power hybrid raceway routing and smart building sub-metering diagnostics.',
    industriesServed: ['3PL Warehouses', 'Commercial Towers', 'Engineering Sheds', 'Retail Logistics'],
    relatedTradeSlugs: ['electrician', 'lineman', 'solar-pv-installation-technician', 'ht-lt-panel-operator'],
    keywords: ['iti wireman manpower', 'hire licensed wireman', 'industrial panel wiring technician'],
  },
  {
    slug: 'lineman',
    name: 'ITI Lineman',
    shortName: 'ITI Lineman',
    categorySlug: 'core-electrical-power',
    categoryName: 'Core Electrical & Power',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Lineman / Power Distribution',
    certificationTags: ['NCVT Certified', 'HT Pole & Aerial Rigging', 'CEA Safety Gear'],
    monthlyWageRange: [19000, 31000],
    dailyShiftRange: [740, 1200],
    directAnswerSummary:
      'OperateServices supplies certified HT/LT Linemen for private industrial townships, SEZ distribution feeders, AB cable stringing, and plant overhead switchyard upkeep. Teams execute under LOTO shutdown permits with hot-stick discharge rods, full-body safety harnesses, and complete EPF, ESIC, and Workmen Compensation coverage.',
    capabilityMatrix: [
      {
        roleTitle: 'Overhead Feeder Lineman',
        equipmentAndSkills: 'ACSR conductor stringing, disc insulator replacement, GOAB/DO fuse maintenance',
        qualificationCert: 'NCVT Lineman + CEA Safety Clearance',
      },
      {
        roleTitle: 'Underground XLPE Jointing Tech',
        equipmentAndSkills: 'Heat-shrink HT termination, cable fault thumping, trench duct sealing',
        qualificationCert: 'NCVT Electrician/Lineman + Jointer Cert',
      },
      {
        roleTitle: 'SEZ Utility Feeder Crew',
        equipmentAndSkills: 'Pole-mounted transformer oil checks, lightning arrestor & stay-wire tensioning',
        qualificationCert: 'State Licensing Board Authorized Helper',
      },
    ],
    pmSetuReadinessNote:
      'Smart-feeder modules teach automated sectionalizer inspection and insulated boom-truck line diagnostics for zero-outage SEZ maintenance.',
    industriesServed: ['Industrial Estates & SEZs', 'Steel Plants', 'Solar Farms', 'Captive Townships'],
    relatedTradeSlugs: ['electrician', 'substation-operator', 'transformer-maintenance-technician', 'wireman'],
    keywords: ['iti lineman staffing', 'ht lt lineman contract manpower', 'sez utility lineman hire'],
  },
  {
    slug: 'ht-lt-panel-operator',
    name: 'HT/LT Panel Operator',
    shortName: 'HT/LT Panel Operator',
    categorySlug: 'core-electrical-power',
    categoryName: 'Core Electrical & Power',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Electrician + Switchgear Endorsement',
    certificationTags: ['11kV–33kV Authorized', 'Arc-Flash PPE Ready', 'CLRA Form-VI'],
    monthlyWageRange: [21000, 34000],
    dailyShiftRange: [820, 1320],
    directAnswerSummary:
      'OperateServices provides round-the-clock HT/LT Switchgear & PCC/MCC Panel Operators trained in VCB/ACB breaker operations, numerical relay logging, power factor management, and emergency load shedding. Every operator holds CEA-compliant switchgear authorization and complete EPF/ESIC payroll backing under CLRA governance.',
    capabilityMatrix: [
      {
        roleTitle: '11kV/33kV HT Breaker Operator',
        equipmentAndSkills: 'VCB racking in/out, SF6 pressure tracking, numerical overcurrent/earth fault logbook',
        qualificationCert: 'NCVT Electrician + State Supervisory License',
      },
      {
        roleTitle: 'PCC / APFC Shift Operator',
        equipmentAndSkills: 'ACB tripping recovery, harmonic filter monitoring, feeder amp/kVA hour logging',
        qualificationCert: 'ITI Electrician + 2+ Yrs Plant Switchgear',
      },
      {
        roleTitle: 'Process Line MCC Operator',
        equipmentAndSkills: 'Soft-starter/VFD reset, interlock diagnostics, thermal camera busbar inspection',
        qualificationCert: 'NCVT + LOTO & Arc-Flash Protocol',
      },
    ],
    pmSetuReadinessNote:
      'Upgraded switchgear bays integrate Modbus/IEC-61850 digital relay communication and automated SCADA load telemetry training.',
    industriesServed: ['Data Centers', 'Cement & Rolling Mills', 'IT Parks', 'Refineries & Chemical Plants'],
    relatedTradeSlugs: ['substation-operator', 'dg-set-operator', 'electrician', 'bms-operator'],
    keywords: ['ht lt panel operator staffing', 'pcc mcc operator contract', 'switchgear technician hire'],
  },
  {
    slug: 'dg-set-operator',
    name: 'DG Set Operator',
    shortName: 'DG Set Operator',
    categorySlug: 'core-electrical-power',
    categoryName: 'Core Electrical & Power',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Electrician / Diesel Mechanic',
    certificationTags: ['AMF Sync Ready', '500kVA–2500kVA Exp', 'Fuel Log Discipline'],
    monthlyWageRange: [18500, 29000],
    dailyShiftRange: [720, 1120],
    directAnswerSummary:
      'OperateServices deploys continuous-shift DG Set Operators experienced across 250 kVA to 2,500 kVA synchronized Cummins, Caterpillar, Kirloskar, and Perkins powerhouses. Operators manage AMF changeover sequencing, coolant/lube checks, HSD reconciliation, and CPCB acoustic/emission logbooks for factories, hospitals, and Tier-3 data centers.',
    capabilityMatrix: [
      {
        roleTitle: 'High-Capacity AMF Sync Operator',
        equipmentAndSkills: 'Synchronization panels, governor load sharing, reverse power relay checks',
        qualificationCert: 'ITI Electrician / Diesel Mechanic',
      },
      {
        roleTitle: 'Preventive B-Check & HSD Tech',
        equipmentAndSkills: 'Lube oil, coolant pH, V-belt tension, daily diesel dip-stick & hour-meter audit',
        qualificationCert: 'NCVT Trade + CPCB-IV+ Awareness',
      },
      {
        roleTitle: 'Data Center / Hospital Standby Op',
        equipmentAndSkills: 'Dual-redundant UPS/DG changeover drills, load-bank periodic trial run logging',
        qualificationCert: 'SCVT/NCVT + Tier-3 Critical Utility Exp',
      },
    ],
    pmSetuReadinessNote:
      'Modern DG & hybrid microgrid curricula emphasize CPCB-IV+ SCR after-treatment Urea monitoring and cloud telemetry alert handling.',
    industriesServed: ['Data Centers & IT Parks', 'Hospitals', 'Continuous Process Plants', 'Cold Storages'],
    relatedTradeSlugs: ['diesel-mechanic', 'ht-lt-panel-operator', 'substation-operator', 'chiller-plant-operator'],
    keywords: ['dg set operator manpower', 'amf panel operator staffing', 'hire generator operator industrial'],
  },
  {
    slug: 'transformer-maintenance-technician',
    name: 'Transformer Maintenance Technician',
    shortName: 'Transformer Tech',
    categorySlug: 'core-electrical-power',
    categoryName: 'Core Electrical & Power',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Electrician + High-Voltage Maintenance',
    certificationTags: ['BDV Oil Testing', 'OLTC Servicing', 'Buchholz & WTI/OTI'],
    monthlyWageRange: [21500, 35000],
    dailyShiftRange: [840, 1380],
    directAnswerSummary:
      'OperateServices supplies specialized Transformer Maintenance Technicians for plant shutdowns and annual preventive maintenance (APM). Crews perform dielectric BDV oil testing, transformer oil filtration/dehydration, silica-gel breather replacement, OLTC contact dressing, IR megger testing, and Buchholz/WTI/OTI trip circuit calibration.',
    capabilityMatrix: [
      {
        roleTitle: 'OLTC & Winding Test Technician',
        equipmentAndSkills: 'Turns-ratio, winding resistance, tan-delta prep, OLTC diverter maintenance',
        qualificationCert: 'NCVT Electrician + HV Testing Permit',
      },
      {
        roleTitle: 'Oil Filtration & Bushing Crew',
        equipmentAndSkills: 'Vacuum dehydration rig operation, BDV dielectric kits, radiator gasket sealing',
        qualificationCert: 'SCVT/NCVT + Confined/LOTO Safety',
      },
      {
        roleTitle: 'Shift Switchyard Preventive Tech',
        equipmentAndSkills: 'Marshalling box tightening, silica breather blue-bead checks, thermal hotspot scan',
        qualificationCert: 'ITI Electrician + CEA Class-A Utility Exp',
      },
    ],
    pmSetuReadinessNote:
      'Updated HV lab training equips technicians with dissolved gas analysis (DGA) sampling protocols and non-intrusive thermography sweeps.',
    industriesServed: ['Steel & Aluminum Plants', 'Heavy Manufacturing', 'Power Substations', 'EPC Shutdown Contractors'],
    relatedTradeSlugs: ['substation-operator', 'ht-lt-panel-operator', 'lineman', 'electrician'],
    keywords: ['transformer maintenance technician', 'oltc maintenance manpower', 'substation shutdown electrician'],
  },
  {
    slug: 'substation-operator',
    name: 'Substation Operator',
    shortName: 'Substation Operator',
    categorySlug: 'core-electrical-power',
    categoryName: 'Core Electrical & Power',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Electrician / Wireman + CEA Permit',
    certificationTags: ['33kV/132kV Yard Ops', 'PTW & Earthing Switch', 'Shift Log Discipline'],
    monthlyWageRange: [22000, 36000],
    dailyShiftRange: [860, 1400],
    directAnswerSummary:
      'OperateServices provides round-the-clock 33kV/66kV/132kV industrial Substation Operators managing bay isolators, earth-switch interlocks, battery-charger DC banks, and SCADASwitchyard alarms. Every shift operator carries verified CEA high-voltage authorization, CLRA Form-VI coverage, and zero-incident shutdown Permit-to-Work (PTW) execution.',
    capabilityMatrix: [
      {
        roleTitle: 'Switchyard Control Desk Operator',
        equipmentAndSkills: 'Mimic panel annunciation, trip-coil continuity, battery bank specific gravity logs',
        qualificationCert: 'NCVT / Diploma + HV Permit Holder',
      },
      {
        roleTitle: 'Outdoor Bay Isolator Technician',
        equipmentAndSkills: 'CT/PT terminal checks, isolator alignment, SF6 breaker pressure verification',
        qualificationCert: 'NCVT Electrician + LOTO Authorization',
      },
      {
        roleTitle: 'DC Auxiliary & SCADA Attendant',
        equipmentAndSkills: '110V/220V DC charger float boost balancing, telemetry alarm acknowledgement',
        qualificationCert: 'CITS / ITI Electrician',
      },
    ],
    pmSetuReadinessNote:
      'GIS substation and smart-relay curriculum trains incoming substation operators on compact SF6 bays and IEC-61850 fault oscillography.',
    industriesServed: ['Captive Power Plants', 'Integrated Steelworks', 'MIDC/KIADB Estates', 'Hyperscale Data Centers'],
    relatedTradeSlugs: ['ht-lt-panel-operator', 'transformer-maintenance-technician', 'lineman', 'plc-scada-technician'],
    keywords: ['substation operator manpower', '33kv substation technician contract', 'hire hv switchyard operator'],
  },

  // ==========================================================
  // 2. HVAC, COOLING & DATA CENTERS (5 Trades)
  // ==========================================================
  {
    slug: 'rac-technician',
    name: 'ITI RAC Technician',
    shortName: 'ITI RAC Technician',
    categorySlug: 'hvac-cooling-datacenters',
    categoryName: 'HVAC, Cooling & Data Centers',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-423 (2-Year NCVT Mechanic RAC)',
    certificationTags: ['NCVT / SCVT', 'R32 / R410A / R134a Handling', 'VRV / VRF Troubleshooting'],
    monthlyWageRange: [19000, 31500],
    dailyShiftRange: [740, 1240],
    directAnswerSummary:
      'OperateServices supplies NCVT/SCVT Refrigeration & Air Conditioning (RAC) Technicians for VRV/VRF commercial towers, split/package AC fleets, precision AHU coils, and cold-room evaporators. Available on compliant multi-site AMC staffing or ₹0 brokerage direct SME hiring across West Bengal, Maharashtra, Karnataka, and Pan-India hubs.',
    capabilityMatrix: [
      {
        roleTitle: 'VRV / VRF Diagnostics Tech',
        equipmentAndSkills: 'Inverter PCB error decoding, nitrogen pressure test, vacuuming & electronic charging',
        qualificationCert: 'NCVT Mechanic RAC + Brazing Tested',
      },
      {
        roleTitle: 'Commercial Package & AHU Tech',
        equipmentAndSkills: 'Expansion valve tuning, copper brazing, condenser chemical descaling, V-belt drive',
        qualificationCert: 'SCVT RAC + Working-at-Height PTW',
      },
      {
        roleTitle: 'Facility Preventive RAC Technician',
        equipmentAndSkills: 'HEPA/pre-filter sanitization, drain-pan biocide dosing, superheat/subcooling checks',
        qualificationCert: 'NCVT RAC + ASHRAE Checklist Exp',
      },
    ],
    pmSetuReadinessNote:
      'PM-SETU HVAC tracks emphasize low-GWP refrigerants (R290/R32), digital manifold analyzers, and variable-speed inverter diagnostics.',
    industriesServed: ['IT Parks & Corporate Offices', 'Hospitals', 'Pharma Cleanrooms', 'Food & Cold Chains'],
    relatedTradeSlugs: ['hvac-maintenance-technician', 'chiller-plant-operator', 'data-center-cooling-technician', 'cold-storage-technician'],
    keywords: ['hire iti rac technician', 'hvac rac contract staffing', 'vrv vrf technician manpower'],
  },
  {
    slug: 'chiller-plant-operator',
    name: 'Chiller Plant Operator',
    shortName: 'Chiller Plant Operator',
    categorySlug: 'hvac-cooling-datacenters',
    categoryName: 'HVAC, Cooling & Data Centers',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT RAC + Chiller Operations',
    certificationTags: ['Water/Air-Cooled Centrifugal', '24x7 Shift Logbook', 'CLRA Form-VI'],
    monthlyWageRange: [20500, 33000],
    dailyShiftRange: [800, 1280],
    directAnswerSummary:
      'OperateServices deploys 24x7 shift Chiller Plant Operators skilled on Trane, York, Carrier, and Daikin screw and centrifugal chillers, secondary chilled-water pumps, and induced-draft cooling towers. Ideal for Grade-A IT campuses, pharmaceutical reactors, and hyperscale data centers needing uninterrupted thermal stability and full EPF/ESIC compliance.',
    capabilityMatrix: [
      {
        roleTitle: 'Centrifugal / Screw Chiller Op',
        equipmentAndSkills: 'Approach temperature monitoring, VFD compressor staging, surge/purge unit logs',
        qualificationCert: 'NCVT RAC + Chiller Plant Exp',
      },
      {
        roleTitle: 'Cooling Tower & Pump Room Tech',
        equipmentAndSkills: 'Condenser TDS blowdown, auto-dosing biocide check, primary/secondary pump changeover',
        qualificationCert: 'ITI RAC / Fitter + Utility Shift Cert',
      },
      {
        roleTitle: 'Pharma Process Brine Chiller Op',
        equipmentAndSkills: 'Glycol brine concentration, PHE plate pressure drop checks, batch utility logging',
        qualificationCert: 'NCVT + cGMP Utility Documentation',
      },
    ],
    pmSetuReadinessNote:
      'Data center and green-building chiller modules train operators on magnetic-bearing oil-free chillers and kW/TR efficiency optimization.',
    industriesServed: ['IT Parks & SEZs', 'Data Centers', 'API Pharma Plants', 'Multi-Specialty Hospitals'],
    relatedTradeSlugs: ['data-center-cooling-technician', 'bms-operator', 'hvac-maintenance-technician', 'pump-operator'],
    keywords: ['chiller plant operator staffing', 'hvac chiller shift operator', 'hire centrifugal chiller technician'],
  },
  {
    slug: 'data-center-cooling-technician',
    name: 'Data Center Cooling Technician',
    shortName: 'Data Center Cooling Tech',
    categorySlug: 'hvac-cooling-datacenters',
    categoryName: 'HVAC, Cooling & Data Centers',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'NCVT RAC / BMS + Critical Cooling Specialization',
    certificationTags: ['CRAC / CRAH Precision Units', 'Uptime Tier-III SOPs', 'Hot/Cold Aisle Containment'],
    monthlyWageRange: [24000, 42000],
    dailyShiftRange: [950, 1650],
    directAnswerSummary:
      'OperateServices supplies critical-facility Data Center Cooling Technicians for hyperscale server halls across Navi Mumbai (Airoli/Rabale), Whitefield/Mahadevapura Bengaluru, Salt Lake/New Town Kolkata, Noida, and Visakhapatnam. Teams maintain CRAC/CRAH precision air units, adiabatic chillers, chilled-water headers, and zero-downtime PUE logs under strict NDA & CLRA governance.',
    capabilityMatrix: [
      {
        roleTitle: 'CRAC / CRAH Precision Tech',
        equipmentAndSkills: 'EC fan balancing, humidifier cylinder replacement, leak-detection rope checks',
        qualificationCert: 'NCVT RAC + Critical Cooling Cert',
      },
      {
        roleTitle: 'Chilled Header & Valve Technician',
        equipmentAndSkills: '2-way motorized modulating valves, strainer flushing, Tier-III N+1 isolation',
        qualificationCert: 'ITI RAC / Pipe Fitter + LOTO Exp',
      },
      {
        roleTitle: 'Thermal & Airflow Audit Tech',
        equipmentAndSkills: 'Hot/cold aisle ΔT thermal profiling, perforated tile balancing, PUE telemetry',
        qualificationCert: 'CITS / Diploma + BMS Alert Literacy',
      },
    ],
    pmSetuReadinessNote:
      'High-density AI rack cooling readiness covers rear-door heat exchangers (RDHx) and direct-to-chip liquid manifold preventive maintenance.',
    industriesServed: ['Hyperscale Data Centers', 'Colocation Edge Hubs', 'FinTech & Banking NOCs', 'Telecom Switches'],
    relatedTradeSlugs: ['bms-operator', 'chiller-plant-operator', 'ht-lt-panel-operator', 'dg-set-operator'],
    keywords: ['data center cooling technician', 'crac crah technician staffing', 'hyperscale data center hvac manpower'],
  },
  {
    slug: 'bms-operator',
    name: 'BMS Operator',
    shortName: 'BMS Operator',
    categorySlug: 'hvac-cooling-datacenters',
    categoryName: 'HVAC, Cooling & Data Centers',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'NCVT Electrician / Electronics / RAC + BMS',
    certificationTags: ['Honeywell / Siemens / Schneider BMS', 'BACnet / Modbus', '24x7 IBMS Desk'],
    monthlyWageRange: [21000, 35000],
    dailyShiftRange: [820, 1380],
    directAnswerSummary:
      'OperateServices deploys certified Building Management System (BMS) Operators for Grade-A IT parks, data centers, hospitals, and smart factories. Operators monitor Honeywell, Siemens, and Schneider DDC consoles across HVAC schedules, AHU VFD dampers, fire alarm annunciation, STP tank levels, and energy sub-meters with continuous SLA reporting.',
    capabilityMatrix: [
      {
        roleTitle: 'IBMS Command Console Operator',
        equipmentAndSkills: 'Trend logging, setpoint scheduling, chiller sequencing, alarm escalation tickets',
        qualificationCert: 'ITI Electronics / Electrician + BMS Console',
      },
      {
        roleTitle: 'Field DDC & Sensor Technician',
        equipmentAndSkills: '4–20mA actuator calibration, PT-100 duct sensors, differential pressure switches',
        qualificationCert: 'NCVT + BACnet / Modbus Field Wiring',
      },
      {
        roleTitle: 'Energy & Utility Telemetry Op',
        equipmentAndSkills: 'MFM meter RS-485 loops, peak kVA demand alerts, carbon/kWh daily dashboards',
        qualificationCert: 'CITS / Diploma Utility Automation',
      },
    ],
    pmSetuReadinessNote:
      'PM-SETU IoT and building automation curricula train technicians on BACnet/IP field controllers and predictive fault-detection dashboards.',
    industriesServed: ['IT Parks & SEZs', 'Data Centers', 'Hospitals & Pharma', 'Smart Industrial Campuses'],
    relatedTradeSlugs: ['data-center-cooling-technician', 'chiller-plant-operator', 'plc-scada-technician', 'cctv-access-control-technician'],
    keywords: ['bms operator staffing', 'ibms operator contract manpower', 'hire bms technician it park'],
  },
  {
    slug: 'hvac-maintenance-technician',
    name: 'HVAC Maintenance Technician',
    shortName: 'HVAC Maintenance Tech',
    categorySlug: 'hvac-cooling-datacenters',
    categoryName: 'HVAC, Cooling & Data Centers',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT RAC + Industrial Ventilation',
    certificationTags: ['AHU / FCU / Ducting', 'HEPA Validation Exp', 'Cleanroom Ready'],
    monthlyWageRange: [19500, 31000],
    dailyShiftRange: [760, 1220],
    directAnswerSummary:
      'OperateServices provides dedicated HVAC Maintenance Technicians covering AHU, FCU, cleanroom HEPA laminar hoods, chilled-water strainers, and factory exhaust scrubbers. Deploy single-shift or 24x7 rotational crews backed by valid CLRA Form-VI registers, ESIC health cover, or ₹0 brokerage direct SME placement.',
    capabilityMatrix: [
      {
        roleTitle: 'Cleanroom AHU & HEPA Tech',
        equipmentAndSkills: 'Magnehelic ΔP logging, VFD blower pulley alignment, HEPA integrity prep',
        qualificationCert: 'NCVT RAC + Cleanroom Gowning Exp',
      },
      {
        roleTitle: 'Commercial Duct & FCU Tech',
        equipmentAndSkills: 'Motorized fire-damper checks, GI insulated duct sealing, 3-way valve servicing',
        qualificationCert: 'SCVT RAC / Sheet Metal',
      },
      {
        roleTitle: 'Industrial Plant Ventilation Tech',
        equipmentAndSkills: 'ID/FD blower bearing greasing, paint-booth makeup air unit coil cleaning',
        qualificationCert: 'NCVT RAC / Mechanical Fitter',
      },
    ],
    pmSetuReadinessNote:
      'Cleanroom and industrial HVAC readiness spans EC-fan retrofits and ASHRAE air-changes-per-hour airflow verification.',
    industriesServed: ['Pharmaceutical Formulations', 'Semiconductor Labs', 'IT Campuses', 'Automotive Paint Shops'],
    relatedTradeSlugs: ['rac-technician', 'chiller-plant-operator', 'sheet-metal-worker', 'semiconductor-fab-support-technician'],
    keywords: ['hvac maintenance technician', 'ahu cleanroom technician hire', 'hvac amc manpower supply'],
  },

  // ==========================================================
  // 3. MANUFACTURING & HEAVY INDUSTRY (9 Trades)
  // ==========================================================
  {
    slug: 'fitter',
    name: 'ITI Fitter',
    shortName: 'ITI Fitter',
    categorySlug: 'manufacturing-heavy-industry',
    categoryName: 'Manufacturing & Heavy Industry',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-453 (2-Year NCVT Mechanical Fitter)',
    certificationTags: ['NCVT / SCVT', 'ISO Metric Tolerance', 'Blueprint & Dial Gauge'],
    monthlyWageRange: [18500, 31000],
    dailyShiftRange: [720, 1220],
    directAnswerSummary:
      'OperateServices supplies coupon- and blueprint-tested ITI Mechanical & Pipe Fitters for assembly lines, process piping, heavy gearboxes, structural erection, and factory shutdowns. Every fitter clears vernier, micrometer, and isometric fit-up verification and deploys under full CLRA Form-VI, EPF/ESIC, or ₹0 brokerage direct SME hiring.',
    capabilityMatrix: [
      {
        roleTitle: 'Mechanical Assembly Fitter',
        equipmentAndSkills: 'Torque-wrench fastening, hydraulic sub-assembly, bearing shrink-fit, keyway filing',
        qualificationCert: 'NCVT Fitter + Gauge Tested',
      },
      {
        roleTitle: 'Industrial Pipe Fitter',
        equipmentAndSkills: 'Isometric spool fabrication, bevel prep, flange alignment, gasket & hydro-test blind',
        qualificationCert: 'NCVT Fitter + ASME Pipe Fit-Up Exp',
      },
      {
        roleTitle: 'Heavy Structural Erection Fitter',
        equipmentAndSkills: 'Plumb-bob truss leveling, gusset plate bolting, oxy-fuel cutting torch handling',
        qualificationCert: 'SCVT Fitter + Height Safety PTW',
      },
    ],
    pmSetuReadinessNote:
      'PM-SETU precision fitting labs incorporate laser shaft alignment tools, pneumatic torque wrenches, and GD&T blueprint interpretation.',
    industriesServed: ['Steel & Rolling Mills', 'EPC & Heavy Engineering', 'Auto Component OEMs', 'Refineries & Chemicals'],
    relatedTradeSlugs: ['millwright-mechanic', 'welder-tig-mig-arc', 'turner', 'cnc-vmc-machine-operator'],
    keywords: ['iti fitter manpower', 'hire mechanical fitter', 'industrial pipe fitter contractor'],
  },
  {
    slug: 'welder-tig-mig-arc',
    name: 'Welder (TIG / MIG / Arc)',
    shortName: 'ITI Welder (TIG/MIG/6G)',
    categorySlug: 'manufacturing-heavy-industry',
    categoryName: 'Manufacturing & Heavy Industry',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-437 (1-Year NCVT Welder)',
    certificationTags: ['ASME Sec IX Coupon Tested', 'TIG / MIG / SMAW / 6G IBR', 'DPT / X-Ray Ready'],
    monthlyWageRange: [21000, 38000],
    dailyShiftRange: [820, 1480],
    directAnswerSummary:
      'OperateServices deploys workshop coupon-tested ITI Welders certified across GMAW (MIG/CO2), GTAW (TIG Argon SS/Al), SMAW (Arc), and 3G/4G/6G IBR pressure-vessel positions. Backed by zero-rework root-to-cap QA/QC disciplines, FR PPE kits, and full CLRA/EPF/ESIC or ₹0 brokerage direct SME hiring.',
    capabilityMatrix: [
      {
        roleTitle: 'TIG / Argon Pipe & SS Welder',
        equipmentAndSkills: 'SS304/316 & alloy purging, sanitary orbital prep, X-ray & DPT clean weld finish',
        qualificationCert: 'NCVT Welder + 6G/ASME IX Coupon',
      },
      {
        roleTitle: 'MIG / Flux-Cored Production Welder',
        equipmentAndSkills: 'Auto chassis jigs, structural box girders, wire-feed voltage calibration, low spatter',
        qualificationCert: 'SCVT/NCVT Welder + WPS Adherence',
      },
      {
        roleTitle: 'Heavy SMAW / Shutdown Arc Welder',
        equipmentAndSkills: '7018/6010 structural beams, kiln shell repair, hardfacing crusher hammers',
        qualificationCert: 'NCVT + Hot-Work & Confined-Space PTW',
      },
    ],
    pmSetuReadinessNote:
      'Upgraded welding centers train ITI welders on pulsed synergic MIG power sources, virtual weld simulators, and robotic cell tack welding.',
    industriesServed: ['Heavy Fabrication Yards', 'Refineries & Boiler Plants', 'EV Chassis Lines', 'Railways & Defense'],
    relatedTradeSlugs: ['fitter', 'sheet-metal-worker', 'boiler-attendant', 'millwright-mechanic'],
    keywords: ['certified mig tig welder supply', 'hire 6g welder', 'iti welder manpower contractor'],
  },
  {
    slug: 'turner',
    name: 'ITI Turner',
    shortName: 'ITI Turner',
    categorySlug: 'manufacturing-heavy-industry',
    categoryName: 'Manufacturing & Heavy Industry',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-454 (2-Year NCVT Turner)',
    certificationTags: ['NCVT / SCVT', 'Center & Turret Lathe', 'HSS & Carbide Tooling'],
    monthlyWageRange: [19000, 32000],
    dailyShiftRange: [740, 1250],
    directAnswerSummary:
      'OperateServices deploys skilled ITI Turners experienced on heavy center lathes, capstan/turret machines, and roll-turning jobs across Howrah, Peenya, Chakan, Ludhiana, and Coimbatore machine shops. Candidates perform multi-start threading, eccentric turning, bore honing, and micrometer close-tolerance runs under CLRA compliance or ₹0 brokerage direct hiring.',
    capabilityMatrix: [
      {
        roleTitle: 'Heavy Center Lathe Turner',
        equipmentAndSkills: '4-jaw independent chuck truing, taper attachment, ACME/metric multi-start threads',
        qualificationCert: 'NCVT Turner + ±0.02mm Tolerance',
      },
      {
        roleTitle: 'Maintenance Shaft & Bush Turner',
        equipmentAndSkills: 'Bearing journal sleeving, pump impeller wear-ring machining, flange facing',
        qualificationCert: 'SCVT/NCVT Turner',
      },
      {
        roleTitle: 'Production Capstan Lathe Op',
        equipmentAndSkills: 'Collet chuck cycle runs, go/no-go plug gauge verification, SPC first-off logging',
        qualificationCert: 'ITI Turner + Batch QA Discipline',
      },
    ],
    pmSetuReadinessNote:
      'NCVT Turner bridges cleanly into 2-axis CNC Fanuc/Siemens turning centers via PM-SETU dual-mode lathe retrofits.',
    industriesServed: ['Machine Tool Workshops', 'Roll & Pump Manufacturers', 'Foundry Machine Shops', 'Defence Ancillaries'],
    relatedTradeSlugs: ['machinist', 'cnc-vmc-machine-operator', 'tool-and-die-maker', 'fitter'],
    keywords: ['iti turner manpower', 'hire lathe turner india', 'heavy lathe operator staffing'],
  },
  {
    slug: 'machinist',
    name: 'ITI Machinist',
    shortName: 'ITI Machinist',
    categorySlug: 'manufacturing-heavy-industry',
    categoryName: 'Manufacturing & Heavy Industry',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-456 (2-Year NCVT Machinist)',
    certificationTags: ['Milling & Surface Grinding', 'Gear Hobbing & Boring', 'NCVT / CITS'],
    monthlyWageRange: [19500, 33000],
    dailyShiftRange: [760, 1280],
    directAnswerSummary:
      'OperateServices supplies NCVT/SCVT Machinists proficient on horizontal/vertical milling machines, cylindrical & surface grinders, radial drills, slotting, and boring mills. Available for multi-shift OEM contract deployment or zero-brokerage direct machine-shop recruitment across West Bengal, Maharashtra, Karnataka, Tamil Nadu, and Gujarat hubs.',
    capabilityMatrix: [
      {
        roleTitle: 'Universal Milling & Indexing Op',
        equipmentAndSkills: 'Dividing head spur gear cutting, helical keyway slotting, dovetail fixture setups',
        qualificationCert: 'NCVT Machinist',
      },
      {
        roleTitle: 'Precision Cylindrical & Surface Grinder',
        equipmentAndSkills: 'Wheel balancing & dressing, coolant finish Ra 0.4 control, magnetic chuck alignment',
        qualificationCert: 'NCVT Machinist Grinder Exp',
      },
      {
        roleTitle: 'Horizontal Boring Mill Operator',
        equipmentAndSkills: 'Heavy casting housing boring, dial bore gauge calibration, step-drilling',
        qualificationCert: 'CITS / Senior ITI Machinist',
      },
    ],
    pmSetuReadinessNote:
      'Modernized machinist blocks pair manual milling fundamentals with DRO digital readout workholding and CMM inspection literacy.',
    industriesServed: ['Gearbox & Valve OEMs', 'Heavy Castings & Forgings', 'Aerospace Toolrooms', 'Railways'],
    relatedTradeSlugs: ['cnc-vmc-machine-operator', 'tool-and-die-maker', 'turner', 'fitter'],
    keywords: ['iti machinist staffing', 'milling grinding machinist hire', 'machine shop manpower contractor'],
  },
  {
    slug: 'cnc-vmc-machine-operator',
    name: 'CNC / VMC Machine Operator',
    shortName: 'CNC / VMC Operator',
    categorySlug: 'manufacturing-heavy-industry',
    categoryName: 'Manufacturing & Heavy Industry',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'NCVT Machinist / CNC Turning & VMC Programming',
    certificationTags: ['Fanuc / Siemens / Mitsubishi', 'Tool Offset & Wear Entry', 'GD&T Inspection'],
    monthlyWageRange: [21500, 38500],
    dailyShiftRange: [840, 1500],
    directAnswerSummary:
      'OperateServices deploys Fanuc, Siemens, and Mitsubishi controller-fluent CNC & VMC Machine Operators and Setters across Peenya, Chakan, Sanand, Coimbatore, Manesar, and Howrah. Operators handle fixture dial-alignment, G-code block editing, tool-wear offset updates, and 100% air/bore-gauge SPC checks under full CLRA or ₹0 brokerage direct hiring.',
    capabilityMatrix: [
      {
        roleTitle: '3-Axis / 4-Axis VMC Setter-Operator',
        equipmentAndSkills: 'Work offset G54-G59 pickup, insert indexing, tool breakage recovery, Fanuc/Haas',
        qualificationCert: 'NCVT CNC / PM-SETU Smart Mfg',
      },
      {
        roleTitle: 'CNC Turning Center Operator',
        equipmentAndSkills: 'Jaw boring, turret offset tuning, cycle-time optimization, thread-pitch gauging',
        qualificationCert: 'NCVT Turner/Machinist + CNC Cert',
      },
      {
        roleTitle: '5-Axis & HMC Pallet Operator',
        equipmentAndSkills: 'Hydraulic clamping checks, zero-point pallet change, probe cycle verification',
        qualificationCert: 'CITS / Diploma CNC Specialist',
      },
    ],
    pmSetuReadinessNote:
      'PM-SETU Industry 4.0 labs co-developed with Tata Technologies train youth directly on Mastercam simulation, FANUC controls, and CMM probes.',
    industriesServed: ['Auto & EV Powertrain', 'Aerospace Tier-1s', 'Precision Valve/Hydraulic OEMs', 'Medical Devices'],
    relatedTradeSlugs: ['machinist', 'tool-and-die-maker', 'turner', 'mechatronics-technician'],
    keywords: ['cnc vmc operator manpower', 'hire vmc setter operator', 'cnc machine operator staffing'],
  },
  {
    slug: 'tool-and-die-maker',
    name: 'Tool & Die Maker',
    shortName: 'Tool & Die Maker',
    categorySlug: 'manufacturing-heavy-industry',
    categoryName: 'Manufacturing & Heavy Industry',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-458 (NCVT Tool & Die Maker — Dies, Moulds, Jigs & Fixtures)',
    certificationTags: ['Press Tools & Injection Moulds', 'EDM / Wire-Cut Ready', '±0.005mm Precision'],
    monthlyWageRange: [24000, 44000],
    dailyShiftRange: [950, 1720],
    directAnswerSummary:
      'OperateServices supplies precision Tool & Die Makers trained across progressive sheet-metal stamping dies, multi-cavity injection moulds, pressure die-casting dies, and welding jigs. Ideal for automotive Tier-1 stamping plants and polymer mould shops seeking zero-flash tool maintenance under compliant contracts or direct ₹0 brokerage placement.',
    capabilityMatrix: [
      {
        roleTitle: 'Press Tool Maintenance Technician',
        equipmentAndSkills: 'Progressive punch sharpening, strip-clearance shimming, die spotting & spring replacement',
        qualificationCert: 'NCVT Tool & Die Maker (Press Tools)',
      },
      {
        roleTitle: 'Injection & PDC Mould Polisher/Tech',
        equipmentAndSkills: 'Ejector pin fitting, parting-line blue matching, hot-runner manifold troubleshooting',
        qualificationCert: 'NCVT / IGTR / CIPET Mould Track',
      },
      {
        roleTitle: 'Wire-Cut EDM & Jig Fitter',
        equipmentAndSkills: 'Die-sinking electrode setup, dowel pin reaming, CMM checking-fixture calibration',
        qualificationCert: 'NCVT Tool & Die + EDM Exp',
      },
    ],
    pmSetuReadinessNote:
      'Toolroom hubs upgrade ITI graduates with 3D CAD/CAM mould flow verification and micro-EDM precision finishing.',
    industriesServed: ['Auto Stamping & Body-in-White', 'EV Battery Enclosures', 'Appliance Plastic Moulding', 'Switchgear OEMs'],
    relatedTradeSlugs: ['cnc-vmc-machine-operator', 'machinist', 'sheet-metal-worker', 'turner'],
    keywords: ['tool and die maker staffing', 'press tool technician hire', 'mould maintenance manpower'],
  },
  {
    slug: 'sheet-metal-worker',
    name: 'Sheet Metal Worker',
    shortName: 'Sheet Metal Worker',
    categorySlug: 'manufacturing-heavy-industry',
    categoryName: 'Manufacturing & Heavy Industry',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-439 (1-Year NCVT Sheet Metal Worker)',
    certificationTags: ['CNC Turret Punch & Press Brake', 'HVAC GI/SS Ducting', 'Development Layout'],
    monthlyWageRange: [18000, 29500],
    dailyShiftRange: [700, 1150],
    directAnswerSummary:
      'OperateServices provides skilled ITI Sheet Metal Workers for electrical enclosure fabrication, CNC press-brake bending, laser-cut part deburring, and HVAC cleanroom GI/SS duct fabrication. Deploy compliant factory squads with cut-resistant PPE and ESIC cover, or hire locally at ₹0 brokerage.',
    capabilityMatrix: [
      {
        roleTitle: 'CNC Press Brake & Shearing Tech',
        equipmentAndSkills: 'Bend-allowance V-die selection, back-gauge setting, angle protractor inspection',
        qualificationCert: 'NCVT Sheet Metal Worker',
      },
      {
        roleTitle: 'Electrical Panel & Enclosure Fabricator',
        equipmentAndSkills: 'Knockout punching, Pem-stud clinching, spot welding, powder-coat surface prep',
        qualificationCert: 'SCVT/NCVT + Fab Print Reading',
      },
      {
        roleTitle: 'HVAC & Kitchen Hood Duct Tech',
        equipmentAndSkills: 'Pittsburgh lock seaming, elbow pattern development, flange cleavage & airtight mastic',
        qualificationCert: 'NCVT Sheet Metal + Site PTW',
      },
    ],
    pmSetuReadinessNote:
      'PM-SETU metalworking cells include CNC turret-punch nesting basics and fiber-laser sheet bending tolerances.',
    industriesServed: ['Switchgear Panel Builders', 'White Goods & Elevators', 'Pharma HVAC Ducting', 'EV Bus Body Plants'],
    relatedTradeSlugs: ['welder-tig-mig-arc', 'fitter', 'tool-and-die-maker', 'hvac-maintenance-technician'],
    keywords: ['sheet metal worker staffing', 'press brake operator hire', 'hvac ducting fabricator manpower'],
  },
  {
    slug: 'millwright-mechanic',
    name: 'Millwright Mechanic',
    shortName: 'Millwright Mechanic',
    categorySlug: 'manufacturing-heavy-industry',
    categoryName: 'Manufacturing & Heavy Industry',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Maintenance Mechanic / Industrial Millwright',
    certificationTags: ['Laser & Dial Shaft Alignment', 'Conveyor, Kiln & Turbine Erection', 'Shutdown Specialist'],
    monthlyWageRange: [23000, 42000],
    dailyShiftRange: [900, 1650],
    directAnswerSummary:
      'OperateServices supplies veteran Millwright Mechanics for rolling mill stands, cement kilns, turbine gearboxes, high-speed bottling conveyors, and plant turnaround shutdowns. Teams execute sub-millimeter laser/dial shaft alignment, precision leveling, and mechanical seal overhauls under CLRA Form-VI, DISH safety supervision, and Form 35 medical clearance.',
    capabilityMatrix: [
      {
        roleTitle: 'Precision Alignment Millwright',
        equipmentAndSkills: 'Reverse-dial & laser coupling alignment, soft-foot correction, foundation grouting',
        qualificationCert: 'NCVT Fitter + 5+ Yrs Millwright Exp',
      },
      {
        roleTitle: 'Rotating Equipment Overhaul Tech',
        equipmentAndSkills: 'Helical/planetary gearbox stripping, split-case bearing preload, mechanical seals',
        qualificationCert: 'CITS / Senior Millwright Specialist',
      },
      {
        roleTitle: 'Automated Conveyor & Crane Mechanic',
        equipmentAndSkills: 'Overhead EOT crane wheel/brake alignment, chain tensioners, pneumatic diverters',
        qualificationCert: 'NCVT + Height Work & LOTO PTW',
      },
    ],
    pmSetuReadinessNote:
      'Vibration analysis sensors and laser-alignment bench simulations train new millwrights on zero-unplanned-downtime predictive maintenance.',
    industriesServed: ['Steel Rolling Mills', 'Cement & Sponge Iron', 'Power Turbines', 'Packaging & FMCG Lines'],
    relatedTradeSlugs: ['fitter', 'industrial-maintenance-technician', 'welder-tig-mig-arc', 'pump-operator'],
    keywords: ['millwright mechanic supply', 'hire millwright fitter shutdown', 'rotating equipment technician staffing'],
  },
  {
    slug: 'boiler-attendant',
    name: 'Boiler Attendant',
    shortName: 'Boiler Attendant',
    categorySlug: 'manufacturing-heavy-industry',
    categoryName: 'Manufacturing & Heavy Industry',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'IBR Boiler Attendant (First / Second Class Competency)',
    certificationTags: ['IBR Class I / II Certificate', 'Steam Pressure & Blowdown', 'Factories Act Compliant'],
    monthlyWageRange: [21500, 36000],
    dailyShiftRange: [840, 1400],
    directAnswerSummary:
      'OperateServices provides statutory Boiler Attendants holding valid state Chief Inspector of Boilers First Class and Second Class Competency Certificates under the Indian Boilers Act (IBR). Experienced across AFBC, husk/coal-fired, oil/gas, and waste-heat recovery boilers with TDS, PRV, safety-valve, and feed-water DM compliance.',
    capabilityMatrix: [
      {
        roleTitle: 'IBR First Class Boiler Operator',
        equipmentAndSkills: 'High-pressure steam drum level PID control, ID/FD draft balancing, soot blowing',
        qualificationCert: 'IBR 1st Class Boiler Attendant Cert',
      },
      {
        roleTitle: 'IBR Second Class Shift Attendant',
        equipmentAndSkills: 'Gauge-glass blowdown drills, feedwater hardness dosing, fuel-feed screw control',
        qualificationCert: 'IBR 2nd Class Boiler Attendant Cert',
      },
      {
        roleTitle: 'Boiler Auxiliary & Descaling Tech',
        equipmentAndSkills: 'PRV station calibration, condensate recovery trap checks, economizer soot wash',
        qualificationCert: 'ITI Fitter + Boiler Helper Exp',
      },
    ],
    pmSetuReadinessNote:
      'PLC-controlled combustion efficiency and biomass co-firing modules align boiler operators with state PCB emission and safety regulations.',
    industriesServed: ['Food & Beverage Processing', 'Chemicals & Textiles', 'Paper & Sugar Mills', 'Hospitals & Sterilization'],
    relatedTradeSlugs: ['wtp-stp-operator', 'pump-operator', 'welder-tig-mig-arc', 'plc-scada-technician'],
    keywords: ['ibr boiler attendant staffing', 'hire first class boiler operator', 'boiler operator contract manpower'],
  },

  // ==========================================================
  // 4. NEW-AGE / PM-SETU HIGH-GROWTH TRADES (8 Trades)
  // ==========================================================
  {
    slug: 'ev-mechanic',
    name: 'EV Mechanic',
    shortName: 'EV Mechanic',
    categorySlug: 'new-age-pm-setu',
    categoryName: 'New-Age / PM-SETU High-Growth Trades',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'PM-SETU / CTS Mechanic Electric Vehicle',
    certificationTags: ['PM-SETU / NCVT', 'HV 400V-800V Insulated Safety', 'BLDC / PMSM Diagnostics'],
    monthlyWageRange: [22000, 38000],
    dailyShiftRange: [860, 1480],
    directAnswerSummary:
      'OperateServices deploys PM-SETU and Skill India-aligned EV Mechanics specializing in electric 2W/3W/4W/e-bus assembly lines, fleet depot maintenance, motor controllers, and DC fast-charger bay servicing. Technicians train under Class-0 high-voltage PPE isolation, CAN-bus OBD diagnostics, and thermal management protocols with full CLRA or ₹0 brokerage direct hiring.',
    capabilityMatrix: [
      {
        roleTitle: 'EV Powertrain Assembly Technician',
        equipmentAndSkills: 'PMSM/BLDC traction motor fitment, HV orange harness torqueing, inverter mounting',
        qualificationCert: 'PM-SETU Mechanic EV + ESD/HV Cert',
      },
      {
        roleTitle: 'EV CAN-Bus Diagnostics Specialist',
        equipmentAndSkills: 'OBD fault-code scanning, regenerative braking controller, DC-DC converter testing',
        qualificationCert: 'NCVT MMV/Auto Elec + EV Upskill',
      },
      {
        roleTitle: 'EV Fleet & Charging Depot Tech',
        equipmentAndSkills: 'CCS2/Bharat DC-001 charger inspection, preventive contactor & coolant flushes',
        qualificationCert: 'ITI Electrician/MMV + HV Class-0',
      },
    ],
    pmSetuReadinessNote:
      'PM-SETU & Tata Technologies CoE centers train candidates directly on live EV cutaway chassis, HV battery isolation rigs, and telematics diagnostics.',
    industriesServed: ['EV OEM Plants (Bidadi/Chakan/Hosur/Sanand)', 'Last-Mile E-Fleet Depots', 'E-Bus City Operators', 'Charging Networks'],
    relatedTradeSlugs: ['battery-pack-assembly-technician', 'mechatronics-technician', 'plc-scada-technician', 'electrician'],
    keywords: ['ev mechanic staffing', 'hire electric vehicle technician', 'pm setu ev manpower india'],
  },
  {
    slug: 'battery-pack-assembly-technician',
    name: 'Battery Pack Assembly Technician',
    shortName: 'Battery Pack Tech',
    categorySlug: 'new-age-pm-setu',
    categoryName: 'New-Age / PM-SETU High-Growth Trades',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'PM-SETU Li-Ion Cell & BMS Assembly Track',
    certificationTags: ['PM-SETU / ASDC', 'BMS Testing & Spot/Laser Weld', 'Dry-Room ESD Safe'],
    monthlyWageRange: [22500, 39000],
    dailyShiftRange: [880, 1520],
    directAnswerSummary:
      'OperateServices supplies pre-vetted Battery Pack Assembly Technicians for Li-ion Gigafactories, ESS energy-storage integrators, and LFP/NMC module assembly lines. Trained in cell grading (IR/OCV sorting), busbar spot/laser welding checks, BMS harness integration, and helium leak/EOL charge-discharge testing under cleanroom ESD & CLRA compliance.',
    capabilityMatrix: [
      {
        roleTitle: 'Cell Grading & Module Stacking Op',
        equipmentAndSkills: 'Cell internal-resistance OCV binning, thermal TIM pad placement, compression jigs',
        qualificationCert: 'PM-SETU EV / Electronics + ESD Cert',
      },
      {
        roleTitle: 'BMS Wiring & Busbar Bonding Tech',
        equipmentAndSkills: 'Active/passive BMS voltage-tap harnesses, ultrasonic wire bonding & torque checks',
        qualificationCert: 'NCVT Electronics / Electrician',
      },
      {
        roleTitle: 'Pack EOL & IP67 Testing Operator',
        equipmentAndSkills: 'Thermal runaway telemetry check, pack Hi-Pot insulation, IP67 air-leak testing',
        qualificationCert: 'Skill India Battery Tech + HV Safety',
      },
    ],
    pmSetuReadinessNote:
      'Specialized PM-SETU battery labs build day-1 familiarity with cell-sorting machines, thermal chambers, and BMS CAN-analyzer software.',
    industriesServed: ['Li-Ion Gigafactories', 'EV Battery Integrators', 'Telecom/Solar BESS Plants', 'Energy Storage Hubs'],
    relatedTradeSlugs: ['ev-mechanic', 'plc-scada-technician', 'mechatronics-technician', 'semiconductor-fab-support-technician'],
    keywords: ['battery pack assembly technician', 'lithium ion gigafactory manpower', 'hire bms battery technician'],
  },
  {
    slug: 'solar-pv-installation-technician',
    name: 'Solar PV Installation Technician',
    shortName: 'Solar PV Technician',
    categorySlug: 'new-age-pm-setu',
    categoryName: 'New-Age / PM-SETU High-Growth Trades',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'CTS Solar Technician (Electrical) — NCVT/SCVT',
    certificationTags: ['NCVT Solar Tech', 'DC 1500V String & SCADA', 'Surya Ghar & Utility Scale'],
    monthlyWageRange: [18500, 32000],
    dailyShiftRange: [720, 1250],
    directAnswerSummary:
      'OperateServices deploys NCVT-certified Solar PV Installation & O&M Technicians for MW-scale ground-mounted solar parks, industrial factory rooftop arrays, and hybrid inverter microgrids. Crews handle MC4 DC string crimping, central/string inverter commissioning, LA/earthing grids, and SCADA weather-station upkeep under Working-at-Height PTW & CLRA compliance.',
    capabilityMatrix: [
      {
        roleTitle: 'PV Array & MMS Erection Tech',
        equipmentAndSkills: 'Galvanized module mounting torque, monocrystalline bifacial clamping, string routing',
        qualificationCert: 'NCVT Solar Tech + Height Safety PTW',
      },
      {
        roleTitle: 'DC SMB & Inverter Commissioning Tech',
        equipmentAndSkills: '1500V DC Voc/Isc clamp testing, MC4 termination, grid-tie synchro & SPD checks',
        qualificationCert: 'NCVT Electrician / Solar + CEA LOTO',
      },
      {
        roleTitle: 'Utility Solar Park O&M Technician',
        equipmentAndSkills: 'IV-curve tracing, thermal hotspot diagnosis, robotic dry-cleaning & tracker drives',
        qualificationCert: 'SCVT / Skill India Suryamitra Cert',
      },
    ],
    pmSetuReadinessNote:
      'National green-skills tracks integrate utility SCADA telemetry, bifacial tracker actuators, and hybrid BESS DC-coupling workflows.',
    industriesServed: ['Utility Solar EPCs', 'Factory Rooftop Captive Plants', 'Logistics Park Renewables', 'Industrial SEZs'],
    relatedTradeSlugs: ['electrician', 'lineman', 'green-hydrogen-plant-technician', 'substation-operator'],
    keywords: ['solar pv technician staffing', 'hire iti solar technician', 'solar epc manpower contractor'],
  },
  {
    slug: 'semiconductor-fab-support-technician',
    name: 'Semiconductor Fab Support Technician',
    shortName: 'Semiconductor Fab Tech',
    categorySlug: 'new-age-pm-setu',
    categoryName: 'New-Age / PM-SETU High-Growth Trades',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'PM-SETU Cleanroom, OSAT & Fab Facilities Track',
    certificationTags: ['PM-SETU / ISM Ready', 'ISO Class 5/6 Cleanroom Gowning', 'UPW & CDA Utilities'],
    monthlyWageRange: [24000, 44000],
    dailyShiftRange: [940, 1720],
    directAnswerSummary:
      'OperateServices supplies specialized Semiconductor Fab, OSAT, and Electronics Assembly Support Technicians for cleanroom hubs in Sanand, Dholera, Noida, Bengaluru, and Hyderabad. Trained in ultra-pure water (UPW) skids, specialty gas cabinet safety, dry vacuum pumps, FFU laminar maintenance, and zero-particulate ESD cleanroom discipline.',
    capabilityMatrix: [
      {
        roleTitle: 'Cleanroom Utility & Sub-Fab Tech',
        equipmentAndSkills: 'Dry-screw vacuum pumps, local gas abatement scrubbers, chilled process water skids',
        qualificationCert: 'PM-SETU Electronics/Mech + Cleanroom',
      },
      {
        roleTitle: 'UPW / Chemical Dosing Support Tech',
        equipmentAndSkills: 'PVDF clean piping checks, RO-EDI resistivity logs, Hazmat gas bottle verification',
        qualificationCert: 'NCVT Chemical/Instrument + Hazchem',
      },
      {
        roleTitle: 'OSAT / SMT Line Maintenance Tech',
        equipmentAndSkills: 'Pick-and-place feeder calibration, reflow oven thermal profile, ESD wrist-strap audit',
        qualificationCert: 'ITI Electronics Mechanic + IPC ESD',
      },
    ],
    pmSetuReadinessNote:
      'PM-SETU semiconductor alignment equips ITI Electronics & Fitter talent with orbital SS purity awareness, cleanroom Class-1000 protocol, and SCADA alarm discipline.',
    industriesServed: ['Semiconductor ATMP/OSAT Fabs', 'PCB/EMS Electronics', 'Solar Cell Mfg', 'Optics & Defense Micro-Fab'],
    relatedTradeSlugs: ['hvac-maintenance-technician', 'plc-scada-technician', 'battery-pack-assembly-technician', 'wtp-stp-operator'],
    keywords: ['semiconductor fab support technician', 'cleanroom utility technician staffing', 'osat electronics manpower sanand'],
  },
  {
    slug: 'drone-maintenance-technician',
    name: 'Drone Maintenance Technician',
    shortName: 'Drone Maintenance Tech',
    categorySlug: 'new-age-pm-setu',
    categoryName: 'New-Age / PM-SETU High-Growth Trades',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'CTS Drone Technician (NCVT 1-Year / PM-SETU)',
    certificationTags: ['NCVT Drone Technician', 'DGCA RPTO Aligned', 'LiPo / ESC / Gimbal'],
    monthlyWageRange: [21000, 36000],
    dailyShiftRange: [820, 1420],
    directAnswerSummary:
      'OperateServices supplies NCVT/PM-SETU Drone Maintenance Technicians for industrial survey fleets, thermal pipeline/powerline inspection teams, and agricultural drone service hubs. Technicians perform carbon-fiber airframe assembly, ESC/BLDC thrust calibration, flight-controller IMU tuning, RTK GNSS pairing, and field LiPo battery diagnostics.',
    capabilityMatrix: [
      {
        roleTitle: 'Airframe & Propulsion Assembly Tech',
        equipmentAndSkills: 'Carbon boom alignment, BLDC propeller dynamic balancing, ESC PWM calibration',
        qualificationCert: 'NCVT Drone Technician',
      },
      {
        roleTitle: 'Avionics, IMU & Payload Calibration',
        equipmentAndSkills: 'Pixhawk/ArduPilot bench checks, optical/thermal gimbal tuning, RTK telemetry sync',
        qualificationCert: 'PM-SETU / Skill India Drone Track',
      },
      {
        roleTitle: 'Fleet Depot Battery & Field Tech',
        equipmentAndSkills: '6S/12S Smart LiPo internal resistance logging, waterproof nozzle & pump overhaul',
        qualificationCert: 'ITI Electronics / DGCA Safety Exp',
      },
    ],
    pmSetuReadinessNote:
      'Upgraded ITI drone labs train youth on multi-rotor endurance testing, soldering IPC quality joints, and DGCA digital-sky logbook compliance.',
    industriesServed: ['Industrial Asset Inspection', 'Powerline & Solar Mapping', 'Mining & Infra Survey', 'Agri-Tech Service Depots'],
    relatedTradeSlugs: ['ev-mechanic', 'mechatronics-technician', 'plc-scada-technician', 'electrician'],
    keywords: ['drone maintenance technician hire', 'ncvt drone technician staffing', 'uav service technician india'],
  },
  {
    slug: 'plc-scada-technician',
    name: 'PLC & SCADA Technician',
    shortName: 'PLC & SCADA Tech',
    categorySlug: 'new-age-pm-setu',
    categoryName: 'New-Age / PM-SETU High-Growth Trades',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'PM-SETU Industrial Automation / Electronics Mechanic',
    certificationTags: ['Siemens / Allen-Bradley / Delta', 'HMI & VFD Drives', 'Profibus / Ethernet/IP'],
    monthlyWageRange: [23500, 42000],
    dailyShiftRange: [920, 1650],
    directAnswerSummary:
      'OperateServices deploys Automation & PLC/SCADA Technicians trained on Siemens S7, Allen-Bradley, Delta, and Mitsubishi controllers alongside VFD parameter drives and HMI screens. Crews handle proximity/photo-eye sensor calibration, pneumatic solenoid troubleshooting, I/O fault forcing, and ladder-logic diagnostics across continuous automated factories.',
    capabilityMatrix: [
      {
        roleTitle: 'Shift PLC & I/O Fault Technician',
        equipmentAndSkills: 'Ladder monitoring, digital/analog I/O continuity, Profibus/PROFINET node recovery',
        qualificationCert: 'PM-SETU Automation / CITS Electronics',
      },
      {
        roleTitle: 'VFD Drive & Servo Tuning Tech',
        equipmentAndSkills: 'ABB/Danfoss/Delta drive parameterization, encoder feedback, regenerative brake checks',
        qualificationCert: 'NCVT Electrician / Instrument Mech',
      },
      {
        roleTitle: 'Field Instrumentation & SCADA Tech',
        equipmentAndSkills: 'HART 4–20mA pressure/level transmitters, PID loop calibration, HMI alarm screens',
        qualificationCert: 'ITI Instrument Mechanic + SCADA',
      },
    ],
    pmSetuReadinessNote:
      'Industry 4.0 PLC labs powered by Siemens/Tata Technologies equip ITI technicians with TIA Portal simulation and OPC-UA shop-floor telemetry.',
    industriesServed: ['Automotive Assembly Lines', 'FMCG & Bottling Plants', 'Steel Continuous Casters', 'Smart Warehouses'],
    relatedTradeSlugs: ['mechatronics-technician', 'bms-operator', 'cnc-vmc-machine-operator', 'warehouse-automation-technician'],
    keywords: ['plc scada technician staffing', 'hire industrial automation technician', 'vfd plc iti technician'],
  },
  {
    slug: 'mechatronics-technician',
    name: 'Mechatronics Technician',
    shortName: 'Mechatronics Tech',
    categorySlug: 'new-age-pm-setu',
    categoryName: 'New-Age / PM-SETU High-Growth Trades',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'CTS / PM-SETU Technician Mechatronics',
    certificationTags: ['Robotics Cell Maintenance', 'Electro-Pneumatics & Hydraulics', 'Industry 4.0 Ready'],
    monthlyWageRange: [22500, 39500],
    dailyShiftRange: [880, 1550],
    directAnswerSummary:
      'OperateServices supplies multi-disciplinary Mechatronics Technicians bridging mechanical drives, electro-pneumatic FESTO actuators, hydraulic power-packs, and robotic welding/palletizing cells. Built for modern automated plants in Pune, Bengaluru, Sanand, Chennai, and NCR requiring rapid MTTR downtime reduction under full CLRA or ₹0 brokerage direct hiring.',
    capabilityMatrix: [
      {
        roleTitle: 'Electro-Pneumatic & Hydraulic Tech',
        equipmentAndSkills: 'FRL units, 5/2 solenoid manifolds, proportional hydraulic valves, cylinder seal kits',
        qualificationCert: 'NCVT Mechatronics / PM-SETU',
      },
      {
        roleTitle: 'Robotic Cell Line Support Tech',
        equipmentAndSkills: 'End-effector gripper alignment, safety light-curtain resetting, weld tip dressing',
        qualificationCert: 'PM-SETU Robotics / Diploma Mechatronics',
      },
      {
        roleTitle: 'Smart Assembly SPM Technician',
        equipmentAndSkills: 'Linear servo actuators, vision-sensor lighting checks, auto-nutrunner calibration',
        qualificationCert: 'CITS / ITI Mechatronics',
      },
    ],
    pmSetuReadinessNote:
      'PM-SETU smart-factory labs directly train Mechatronics graduates on collaborative cobots, FESTO stations, and servo pick-and-place cells.',
    industriesServed: ['Auto Body-in-White & EV', 'Pharma Packaging', 'Electronics EMS', 'Appliance Mfg'],
    relatedTradeSlugs: ['plc-scada-technician', 'cnc-vmc-machine-operator', 'ev-mechanic', 'warehouse-automation-technician'],
    keywords: ['mechatronics technician staffing', 'hire robotics maintenance technician', 'pm setu mechatronics manpower'],
  },
  {
    slug: 'green-hydrogen-plant-technician',
    name: 'Green Hydrogen Plant Technician',
    shortName: 'Green Hydrogen Tech',
    categorySlug: 'new-age-pm-setu',
    categoryName: 'New-Age / PM-SETU High-Growth Trades',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'PM-SETU / NCVT Green Hydrogen & Electrolyzer Track',
    certificationTags: ['Electrolyzer BOP Utilities', 'High-Pressure Tube Fitting', 'ATEX / OISD Safety'],
    monthlyWageRange: [24500, 45000],
    dailyShiftRange: [960, 1750],
    directAnswerSummary:
      'OperateServices supplies specialized Green Hydrogen & Electrolyzer Balance-of-Plant (BoP) Technicians for coastal hubs in Haldia, Jamnagar, Mundra, Visakhapatnam, Paradip, and Thoothukudi. Personnel are trained on alkaline/PEM rectifier utilities, DI water polishing skids, Swagelok high-pressure tube fitting, nitrogen purging, and ATEX gas-leak monitoring.',
    capabilityMatrix: [
      {
        roleTitle: 'Electrolyzer BoP Utility Operator',
        equipmentAndSkills: 'KOH electrolyte/DI water loops, hydrogen separator scrubbers, rectifier cooling skids',
        qualificationCert: 'PM-SETU Green H2 / Attendant Chem Plant',
      },
      {
        roleTitle: 'High-Pressure Piping & Tube Fitter',
        equipmentAndSkills: 'SS316L double-ferrule compression tubing, helium sniff-test prep, PRV calibration',
        qualificationCert: 'NCVT Pipe Fitter / Instrument + ATEX',
      },
      {
        roleTitle: 'Compressor & Storage Cylinder Tech',
        equipmentAndSkills: 'Diaphragm H2 compressor checks, Type-III/IV cascade filling valve safety logs',
        qualificationCert: 'NCVT + OISD / PESO Gas Safety Exp',
      },
    ],
    pmSetuReadinessNote:
      'Emerging National Green Hydrogen Mission skill modules prepare ITI Chemical, Fitter, and Instrumentation trades for ATEX Zone-1 discipline.',
    industriesServed: ['Green Hydrogen & Ammonia Hubs', 'Refinery Decarbonization', 'Coastal Petrochemical Complexes', 'Clean Mobility Hubs'],
    relatedTradeSlugs: ['solar-pv-installation-technician', 'wtp-stp-operator', 'boiler-attendant', 'plc-scada-technician'],
    keywords: ['green hydrogen technician staffing', 'electrolyzer plant operator india', 'pm setu green hydrogen manpower'],
  },

  // ==========================================================
  // 5. MECHANICAL, PLUMBING & UTILITIES (7 Trades)
  // ==========================================================
  {
    slug: 'plumber',
    name: 'ITI Plumber',
    shortName: 'ITI Plumber',
    categorySlug: 'mechanical-plumbing-utilities',
    categoryName: 'Mechanical, Plumbing & Utilities',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-428 (1-Year NCVT Plumber)',
    certificationTags: ['NCVT / SCVT', 'UPVC / CPVC / HDPE / GI', 'Hydro-Testing Ready'],
    monthlyWageRange: [17500, 28500],
    dailyShiftRange: [690, 1120],
    directAnswerSummary:
      'OperateServices supplies NCVT/SCVT ITI Plumbers for commercial IT campuses, hospitals, industrial process lines, and housing/township utilities. Technicians handle HDPE electrofusion, PPR/CPVC pressurized headers, grease-trap servicing, pressure-reducing valves, and zero-leakage hydro-testing under CLRA compliance or ₹0 brokerage direct hiring.',
    capabilityMatrix: [
      {
        roleTitle: 'Facility Hydro & Utility Plumber',
        equipmentAndSkills: 'Flush-valve & PRV calibration, overhead tank float valves, chilled drain line clearing',
        qualificationCert: 'NCVT Plumber',
      },
      {
        roleTitle: 'Industrial GI / HDPE Process Plumber',
        equipmentAndSkills: 'HDPE butt/electrofusion, GI threading & grooving, industrial compressed-air manifolds',
        qualificationCert: 'SCVT/NCVT + Pressure Test Exp',
      },
      {
        roleTitle: 'Hospital & Clean Utility Plumber',
        equipmentAndSkills: 'RO permeate loop PPR welding, thermostatic mixing valves, backflow preventers',
        qualificationCert: 'ITI Plumber + Sanitary Codes',
      },
    ],
    pmSetuReadinessNote:
      'Modernized plumbing syllabi cover rain-water harvesting recharge shafts, automated grey-water recycling loops, and PPR fusion welding.',
    industriesServed: ['IT Parks & Corporate Campuses', 'Hospitals', 'Manufacturing Utilities', 'Hotels & Commercial Complexes'],
    relatedTradeSlugs: ['pump-operator', 'wtp-stp-operator', 'fire-and-safety-technician', 'fitter'],
    keywords: ['iti plumber staffing', 'hire industrial plumber', 'commercial plumbing contract manpower'],
  },
  {
    slug: 'pump-operator',
    name: 'Pump Operator',
    shortName: 'Pump Operator',
    categorySlug: 'mechanical-plumbing-utilities',
    categoryName: 'Mechanical, Plumbing & Utilities',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Pump Operator-cum-Mechanic',
    certificationTags: ['NCVT / SCVT', 'Hydropneumatic & Centrifugal', '24x7 Shift Readiness'],
    monthlyWageRange: [17500, 28500],
    dailyShiftRange: [690, 1120],
    directAnswerSummary:
      'OperateServices deploys 24x7 Pump Operators for industrial intake water stations, hydropneumatic booster skids, fire-hydrant jockey/diesel pumps, and slurry transfer houses. Trained in priming, mechanical gland packing, pressure-gauge logs, and cavitation protection under valid CLRA Form-VI, EPF, ESIC, or ₹0 brokerage direct SME placement.',
    capabilityMatrix: [
      {
        roleTitle: 'Industrial Water & Booster Operator',
        equipmentAndSkills: 'VFD hydropneumatic pressure tuning, dry-run relay checks, foot-valve cleaning',
        qualificationCert: 'NCVT Pump Operator-cum-Mechanic',
      },
      {
        roleTitle: 'Fire-Pump House Utility Operator',
        equipmentAndSkills: 'Jockey auto cut-in/out test, main electric & diesel fire pump weekly crank logs',
        qualificationCert: 'SCVT/NCVT + Fire House PTW',
      },
      {
        roleTitle: 'Slurry & Process Chemical Pump Op',
        equipmentAndSkills: 'Gland-packing adjustment, AODD diaphragm pump maintenance, strainer switching',
        qualificationCert: 'ITI Fitter / Pump Operator',
      },
    ],
    pmSetuReadinessNote:
      'Smart-water utility modules train pump operators on VFD energy-saving scheduling and ultrasonic flowmeter telemetry.',
    industriesServed: ['Industrial Estates & SEZs', 'Steel & Paper Mills', 'IT Parks & Hospitals', 'Municipal Water Utilities'],
    relatedTradeSlugs: ['wtp-stp-operator', 'plumber', 'fire-and-safety-technician', 'chiller-plant-operator'],
    keywords: ['pump operator staffing', 'hire water pump operator industrial', 'hydropneumatic pump operator'],
  },
  {
    slug: 'wtp-stp-operator',
    name: 'WTP / STP Operator',
    shortName: 'WTP / STP Operator',
    categorySlug: 'mechanical-plumbing-utilities',
    categoryName: 'Mechanical, Plumbing & Utilities',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Laboratory / Chemical / Utility Operator',
    certificationTags: ['MBBR / MBR / RO / ZLD', 'CPCB / WBPCB / MPCB Logs', 'Jar Test & Dosing'],
    monthlyWageRange: [18500, 31000],
    dailyShiftRange: [720, 1220],
    directAnswerSummary:
      'OperateServices provides compliant WTP, ETP, STP, and Zero Liquid Discharge (ZLD) Operators trained across MBBR, MBR, UF, and RO skids. Personnel maintain daily TDS, pH, COD/BOD, MLSS settling, chemical alum/PAC dosing, and State Pollution Control Board (WBPCB/MPCB/KSPCB) discharge logs with full CLRA/EPF/ESIC or ₹0 brokerage hiring.',
    capabilityMatrix: [
      {
        roleTitle: 'RO / DM Water Treatment Operator',
        equipmentAndSkills: 'SMBS/antiscalant dosing, membrane CIP chemical wash, SDI/hardness & TDS testing',
        qualificationCert: 'NCVT / Science Grad + WTP Exp',
      },
      {
        roleTitle: 'STP / ETP Biological Shift Operator',
        equipmentAndSkills: 'SV30 MLSS cone check, Roots blower aeration control, filter-press sludge dewatering',
        qualificationCert: 'SCVT/NCVT + PCB Log Compliance',
      },
      {
        roleTitle: 'Pharma / Chemical ZLD Operator',
        equipmentAndSkills: 'MEE multiple-effect evaporator monitoring, ATFD salt bagging, pH neutralization',
        qualificationCert: 'ITI Attendant Chem Plant / ZLD Exp',
      },
    ],
    pmSetuReadinessNote:
      'Environmental compliance training pairs operators with OCEMS online effluent analyzers and automated PCB portal telemetry.',
    industriesServed: ['Pharma & Chemical MIDCs', 'IT Parks & Hospitals', 'Beverage & Textile Plants', 'Leather & Tannery Hubs (Bantala)'],
    relatedTradeSlugs: ['pump-operator', 'boiler-attendant', 'plumber', 'green-hydrogen-plant-technician'],
    keywords: ['stp operator staffing', 'etp wtp operator contract manpower', 'ro plant technician hire'],
  },
  {
    slug: 'fire-and-safety-technician',
    name: 'Fire & Safety Technician',
    shortName: 'Fire & Safety Tech',
    categorySlug: 'mechanical-plumbing-utilities',
    categoryName: 'Mechanical, Plumbing & Utilities',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS Fireman / Industrial Safety Engineering Technician',
    certificationTags: ['DISH / NCVT Safety', 'PTW, LOTO & SCBA', 'Hydrant & Suppression Systems'],
    monthlyWageRange: [19500, 33000],
    dailyShiftRange: [760, 1280],
    directAnswerSummary:
      'OperateServices deploys certified Industrial Fire & Safety Technicians specifically for factory shop-floor hazard control, hot-work spark watch, confined-space O2/LEL gas testing, sprinkler/hydrant valve upkeep, and Permit-to-Work (PTW) audits under the Factories Act 1948 — strictly industrial HSE engineering, never security guard services.',
    capabilityMatrix: [
      {
        roleTitle: 'Hot-Work & Confined-Space Safety Tech',
        equipmentAndSkills: '4-gas LEL/CO/H2S meter calibration, spark blanket containment, emergency tripod rescue',
        qualificationCert: 'NCVT Health & Safety / DISH Cert',
      },
      {
        roleTitle: 'Hydrant & Suppression System Tech',
        equipmentAndSkills: 'Deluge valve pressure test, ABC/CO2 cylinder hydrostatic audit, FM200 clean-agent check',
        qualificationCert: 'ITI Fire Tech + NFPA Hydrant Exp',
      },
      {
        roleTitle: 'LOTO & Toolbox Talk Coordinator',
        equipmentAndSkills: 'Energy isolation tag registers, harness 6-month pull checks, near-miss hazard logs',
        qualificationCert: 'ADIS / Diploma Industrial Safety',
      },
    ],
    pmSetuReadinessNote:
      'Digital HSE workflows train safety technicians on mobile QR PTW permits, gas-telemetry sensors, and emergency evacuation marshaling.',
    industriesServed: ['Refineries & Chemicals', 'Plant Turnaround Shutdowns', 'Data Centers & High-Rises', 'EV Battery Plants'],
    relatedTradeSlugs: ['pump-operator', 'welder-tig-mig-arc', 'industrial-maintenance-technician', 'green-hydrogen-plant-technician'],
    keywords: ['fire and safety technician staffing', 'industrial safety officer manpower', 'ptw hot work safety watch'],
  },
  {
    slug: 'lift-elevator-maintenance-technician',
    name: 'Lift / Elevator Maintenance Technician',
    shortName: 'Lift / Elevator Tech',
    categorySlug: 'mechanical-plumbing-utilities',
    categoryName: 'Mechanical, Plumbing & Utilities',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Lift & Escalator Mechanic / Electrician',
    certificationTags: ['NCVT Lift Mechanic', 'MRL / Traction / Goods Hoist', 'Rescue & ARD Checks'],
    monthlyWageRange: [20000, 34000],
    dailyShiftRange: [780, 1320],
    directAnswerSummary:
      'OperateServices supplies NCVT-certified Lift & Escalator Maintenance Technicians for corporate IT towers, multi-level logistics hubs, hospitals, and heavy goods hoists. Specialists manage MRL traction drives, ARD auto-rescue batteries, door interlock safety contacts, guide-rail lubrication, and statutory lift-inspector audit readiness.',
    capabilityMatrix: [
      {
        roleTitle: 'Commercial MRL Lift Technician',
        equipmentAndSkills: 'VVVF door operator tuning, ARD rescue testing, safety gear overspeed governor checks',
        qualificationCert: 'NCVT Lift & Escalator Mechanic',
      },
      {
        roleTitle: 'Industrial Goods & Hydraulic Lift Tech',
        equipmentAndSkills: '2T–5T heavy freight car leveling, hydraulic power-unit seals, load-cell calibration',
        qualificationCert: 'ITI Electrician/Fitter + Elevator Exp',
      },
      {
        roleTitle: 'Shift Emergency Lift Rescue Attendant',
        equipmentAndSkills: 'Manual brake-release rescue drill, intercom alarm checks, car-top inspection safety',
        qualificationCert: 'NCVT + Elevator Safety Permit',
      },
    ],
    pmSetuReadinessNote:
      'Upgraded vertical-transport labs train technicians on destination-dispatch elevator controllers and predictive traction-belt wear diagnostics.',
    industriesServed: ['IT Parks & SEZs', 'Hospitals', 'Multi-Level 3PL Fulfilment Hubs', 'Commercial Towers'],
    relatedTradeSlugs: ['electrician', 'bms-operator', 'industrial-maintenance-technician', 'mechatronics-technician'],
    keywords: ['lift maintenance technician hire', 'elevator mechanic staffing', 'goods lift technician industrial'],
  },
  {
    slug: 'diesel-mechanic',
    name: 'Diesel Mechanic',
    shortName: 'Diesel Mechanic',
    categorySlug: 'mechanical-plumbing-utilities',
    categoryName: 'Mechanical, Plumbing & Utilities',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'CTS-430 (1-Year NCVT Mechanic Diesel)',
    certificationTags: ['NCVT / SCVT', 'CRDI & BS-VI Diagnostics', 'DG & HEMM Overhaul'],
    monthlyWageRange: [19000, 32500],
    dailyShiftRange: [740, 1260],
    directAnswerSummary:
      'OperateServices supplies NCVT/SCVT Diesel Mechanics experienced on industrial DG engines, yard earthmovers (JCB/CAT), diesel forklifts, and heavy fleet maintenance bays. Technicians handle CRDI injector diagnostics, turbocharger servicing, cylinder head gasket overhauls, and coolant/oil analysis under CLRA or ₹0 brokerage direct hiring.',
    capabilityMatrix: [
      {
        roleTitle: 'Heavy DG Engine Maintenance Mech',
        equipmentAndSkills: 'Valve tappet clearance, coolant additive balancing, starter/alternator rebuilds',
        qualificationCert: 'NCVT Mechanic Diesel',
      },
      {
        roleTitle: 'HEMM & Diesel Yard Equipment Tech',
        equipmentAndSkills: 'Hydra crane & excavator hydraulic hoses, transmission clutch overhaul, brake bleed',
        qualificationCert: 'NCVT Diesel / Tractor Mechanic',
      },
      {
        roleTitle: 'Fleet Bay CRDI & BS-VI Diagnostic Tech',
        equipmentAndSkills: 'OBD exhaust SCR/DEF dosing fault repair, fuel-rail pressure sensor replacement',
        qualificationCert: 'SCVT/NCVT + BS-VI ECM Scanner Exp',
      },
    ],
    pmSetuReadinessNote:
      'BS-VI / CPCB-IV+ curriculum equips Diesel Mechanics with laptop ECM fault-code scanning and SCR after-treatment calibration.',
    industriesServed: ['Mining & Infra Fleets', 'Port Terminals (Haldia/Mundra)', 'Factory Powerhouses', 'Container Freight Stations'],
    relatedTradeSlugs: ['dg-set-operator', 'forklift-mhe-technician', 'pump-operator', 'industrial-maintenance-technician'],
    keywords: ['iti diesel mechanic staffing', 'hire diesel mechanic generator', 'hemm mechanic contract manpower'],
  },
  {
    slug: 'industrial-maintenance-technician',
    name: 'Industrial Maintenance Technician',
    shortName: 'Plant Maintenance Tech',
    categorySlug: 'mechanical-plumbing-utilities',
    categoryName: 'Mechanical, Plumbing & Utilities',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Fitter / Electrician Dual Multi-Skill',
    certificationTags: ['Electro-Mechanical Multi-Skill', 'TPM / 5S / Kaizen', 'Zero Breakdown SOPs'],
    monthlyWageRange: [20000, 34000],
    dailyShiftRange: [780, 1320],
    directAnswerSummary:
      'OperateServices deploys multi-skilled Industrial Maintenance Technicians blending mechanical fitting, LT electrical troubleshooting, pneumatic valve upkeep, and TPM autonomous checklists. Built for lean MSME factories and continuous 3-shift FMCG/plastics/packaging plants needing one multi-trade shift responder with full CLRA or ₹0 brokerage direct hiring.',
    capabilityMatrix: [
      {
        roleTitle: 'Multi-Skill Shift Utility Technician',
        equipmentAndSkills: 'Single/3-phase contactor resets, V-belt/chain tensioning, pneumatic cylinder swaps',
        qualificationCert: 'NCVT Electrician or Fitter (Dual Exp)',
      },
      {
        roleTitle: 'Preventive PM & Lubrication Tech',
        equipmentAndSkills: 'Scheduled TPM greasing routes, compressor moisture drain, thermography checks',
        qualificationCert: 'SCVT/NCVT + 5S TPM Trained',
      },
      {
        roleTitle: 'Packaging & Utility Plant Responder',
        equipmentAndSkills: 'Air compressor maintenance, heat-sealer thermocouple swaps, conveyor tracking',
        qualificationCert: 'ITI Fitter/Electronics',
      },
    ],
    pmSetuReadinessNote:
      'Multi-skill PM-SETU bootcamps cross-train fitters on electrical multimeter isolation and electricians on basic mechanical coupling swaps.',
    industriesServed: ['FMCG & Food Packaging', 'Plastics & Extrusion', 'MSME Engineering Clusters', 'Textile Mills'],
    relatedTradeSlugs: ['millwright-mechanic', 'fitter', 'electrician', 'plc-scada-technician'],
    keywords: ['industrial maintenance technician', 'multi skilled plant technician hire', 'factory breakdown maintenance staffing'],
  },

  // ==========================================================
  // 6. LOGISTICS & SMART WAREHOUSING (4 Trades)
  // ==========================================================
  {
    slug: 'forklift-mhe-technician',
    name: 'Forklift / MHE Technician',
    shortName: 'Forklift / MHE Tech',
    categorySlug: 'logistics-smart-warehousing',
    categoryName: 'Logistics & Smart Warehousing',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT MMV / Electrician + MHE Specialization',
    certificationTags: ['Godrej / Toyota / Jungheinrich / Crown', 'Electric Reach-Truck & Counterbalance', 'Traction Battery'],
    monthlyWageRange: [20500, 34500],
    dailyShiftRange: [800, 1350],
    directAnswerSummary:
      'OperateServices supplies specialized Forklift & Material Handling Equipment (MHE) Maintenance Technicians for high-bay 3PL fulfillment parks in Dankuni, Uluberia, Bhiwandi, Chakan, Hoskote, and Manesar. Technicians service electric reach-trucks, BOPTs, stackers, Curtis/Zapi traction controllers, mast chains, and deep-cycle traction batteries.',
    capabilityMatrix: [
      {
        roleTitle: 'Electric Reach-Truck & BOPT Tech',
        equipmentAndSkills: 'Curtis/Zapi controller fault codes, hydraulic lift solenoid, polyurethane wheel swaps',
        qualificationCert: 'NCVT Electrician / Electronics + MHE',
      },
      {
        roleTitle: 'Lead-Acid / Li-Ion MHE Battery Tech',
        equipmentAndSkills: 'Specific gravity cell equalization, Anderson charger testing, DM water topping logs',
        qualificationCert: 'ITI Electrician + Battery Safety SOP',
      },
      {
        roleTitle: 'Diesel Counterbalance Mechanic',
        equipmentAndSkills: 'Mast tilt-cylinder seals, torque-converter oil service, fork-heel crack inspections',
        qualificationCert: 'NCVT Diesel / MMV Mechanic',
      },
    ],
    pmSetuReadinessNote:
      'Smart warehousing MHE training emphasizes lithium-iron-phosphate fast-charge forklift telemetry and aisle-guidance wire calibration.',
    industriesServed: ['E-Commerce 3PL Parks', 'Automotive RDCs', 'Cold-Chain Warehouses', 'Container Depots'],
    relatedTradeSlugs: ['warehouse-automation-technician', 'diesel-mechanic', 'cold-storage-technician', 'mechatronics-technician'],
    keywords: ['forklift technician staffing', 'hire mhe maintenance technician', 'reach truck technician warehouse'],
  },
  {
    slug: 'warehouse-automation-technician',
    name: 'Warehouse Automation Technician',
    shortName: 'Warehouse Automation Tech',
    categorySlug: 'logistics-smart-warehousing',
    categoryName: 'Logistics & Smart Warehousing',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'PM-SETU Automation / Electronics / Mechatronics',
    certificationTags: ['AS/RS & Conveyor Sortation', 'Barcode Scanners & RFID', '24x7 Dispatch SLA'],
    monthlyWageRange: [21500, 37500],
    dailyShiftRange: [840, 1460],
    directAnswerSummary:
      'OperateServices deploys Warehouse Automation Technicians supporting cross-belt sorters, telescopic dock conveyors, AS/RS shuttle racking, check-weighers, and fixed-mount optical barcode arrays. Keep high-velocity e-commerce and FMCG sortation centers running across peak BBD/festive spikes under full CLRA or ₹0 brokerage direct hiring.',
    capabilityMatrix: [
      {
        roleTitle: 'Cross-Belt Sorter & Conveyor Tech',
        equipmentAndSkills: 'Motorized roller (MDR) swaps, belt-tracking tensioners, photo-eye sensor alignment',
        qualificationCert: 'NCVT Mechatronics / Fitter',
      },
      {
        roleTitle: 'AS/RS & Dock Leveller Technician',
        equipmentAndSkills: 'Hydraulic dock-leveller seals, high-speed sectional doors, shuttle guide sensors',
        qualificationCert: 'NCVT Electrician / Hydraulics',
      },
      {
        roleTitle: 'RFID, Scanner & Print-Apply Tech',
        equipmentAndSkills: 'Zebra/Cognex barcode alignment, Profinet/Ethernet drop diagnostics, UPS backup',
        qualificationCert: 'PM-SETU Electronics / Automation',
      },
    ],
    pmSetuReadinessNote:
      'Fulfillment automation tracks build hands-on competence with AS/RS proximity arrays, variable-speed conveyor zones, and predictive jam clearing.',
    industriesServed: ['E-Commerce Sortation Centers', 'Express Parcel Hubs', 'FMCG Mother Warehouses', 'Pharma Distribution'],
    relatedTradeSlugs: ['plc-scada-technician', 'forklift-mhe-technician', 'mechatronics-technician', 'cctv-access-control-technician'],
    keywords: ['warehouse automation technician', 'conveyor sorter maintenance staffing', 'asrs technician hire'],
  },
  {
    slug: 'cold-storage-technician',
    name: 'Cold Storage Technician',
    shortName: 'Cold Storage Tech',
    categorySlug: 'logistics-smart-warehousing',
    categoryName: 'Logistics & Smart Warehousing',
    isPMSETUNewAge: false,
    ncvtScvtCode: 'NCVT Mechanic RAC + Ammonia / Freon Cold Chain',
    certificationTags: ['NH3 Ammonia & Freon R404A', 'Blast Freezers (-25°C)', '24x7 Telemetry'],
    monthlyWageRange: [20000, 35000],
    dailyShiftRange: [780, 1380],
    directAnswerSummary:
      'OperateServices supplies certified Cold Storage & Reefer Technicians for pharma 2–8°C cold vaults, -25°C blast freezers, CA fruit chambers, and seafood/dairy processing plants in Dankuni, Haldia, Navi Mumbai, Bengaluru, and Gujarat. Trained on Bitzer/Frick compressors, evaporative condensers, ammonia safety SOPs, and defrost cycles under full CLRA compliance.',
    capabilityMatrix: [
      {
        roleTitle: 'Ammonia / Freon Compressor Tech',
        equipmentAndSkills: 'Oil separator checks, high/low pressure cutout calibration, shaft seal upkeep',
        qualificationCert: 'NCVT RAC + Ammonia Cold-Chain Exp',
      },
      {
        roleTitle: 'Blast Freezer & Evaporator Tech',
        equipmentAndSkills: 'Hot-gas defrost scheduling, fin-coil ice clearance, insulated cold-door gaskets',
        qualificationCert: 'SCVT/NCVT RAC',
      },
      {
        roleTitle: 'Pharma GDP Cold-Vault Technician',
        equipmentAndSkills: 'Continuous data-logger verification, DG backup auto-cutover checks, RH sensors',
        qualificationCert: 'NCVT RAC + Pharma GDP Exp',
      },
    ],
    pmSetuReadinessNote:
      'Agri & pharma cold-chain readiness includes CO2 transcritical racks, solar-thermal ice banks, and GSM temperature excursion alerts.',
    industriesServed: ['Pharma Cold Chains', 'Dairy, Ice Cream & Meat Plants', 'Agro & Marine Exports', 'Quick-Commerce Dark Hubs'],
    relatedTradeSlugs: ['rac-technician', 'chiller-plant-operator', 'forklift-mhe-technician', 'hvac-maintenance-technician'],
    keywords: ['cold storage technician staffing', 'ammonia refrigeration operator hire', 'cold chain technician india'],
  },
  {
    slug: 'cctv-access-control-technician',
    name: 'CCTV & Access Control Telemetry Technician',
    shortName: 'Access Telemetry Tech',
    categorySlug: 'logistics-smart-warehousing',
    categoryName: 'Logistics & Smart Warehousing',
    isPMSETUNewAge: true,
    ncvtScvtCode: 'NCVT Electronics Mechanic / ICTSM',
    certificationTags: ['IP NVR / PoE Fiber', 'Biometric & RFID Boom Barriers', 'Smart Logistics Hardware'],
    monthlyWageRange: [18500, 30500],
    dailyShiftRange: [720, 1200],
    directAnswerSummary:
      'OperateServices deploys Electronics & ICTSM ITI Technicians for industrial IP telemetry, PoE fiber switches, RFID dock boom-barriers, biometric worker attendance terminals, and NVR server racks inside smart warehouses and factories. This is strictly technical low-voltage hardware installation and maintenance—OperateServices does not supply security guards or PSARA personnel.',
    capabilityMatrix: [
      {
        roleTitle: 'Warehouse IP & PoE Network Tech',
        equipmentAndSkills: 'PoE switch splicing, CAT6/OFC rack patching, NVR RAID storage & VMS health checks',
        qualificationCert: 'NCVT Electronics Mechanic / ICTSM',
      },
      {
        roleTitle: 'Biometric & RFID Turnstile Tech',
        equipmentAndSkills: 'Aadhaar-linked attendance readers, FASTag/RFID dock boom-barrier loops, relay wiring',
        qualificationCert: 'SCVT/NCVT + Low-Voltage Systems',
      },
      {
        roleTitle: 'Plant Process Telemetry Camera Tech',
        equipmentAndSkills: 'Hazardous-zone kiln/furnace optical camera housings, PTZ weatherproof enclosures',
        qualificationCert: 'ITI Electronics + Height PTW',
      },
    ],
    pmSetuReadinessNote:
      'Smart-facility electronics curricula emphasize fiber-optic splicing, edge AI camera PoE budgeting, and enterprise IBMS sensor integration.',
    industriesServed: ['Smart 3PL Warehouses', 'Automated Factories', 'IT Parks', 'Port & Container Terminals'],
    relatedTradeSlugs: ['bms-operator', 'warehouse-automation-technician', 'electrician', 'plc-scada-technician'],
    keywords: ['cctv access control technician', 'rfid boom barrier biometric technician', 'smart warehouse telemetry tech'],
  },
];

export const ITI_TRADE_MAP = new Map<string, ITITradeProfile>(
  ITI_TRADES.map((t) => [t.slug, t])
);

export function getITITradeBySlug(slug: string): ITITradeProfile | undefined {
  return ITI_TRADE_MAP.get(slug.toLowerCase());
}

export const ITI_TRADE_CATEGORIES = [
  {
    slug: 'core-electrical-power',
    name: 'Core Electrical & Power',
    description: 'NCVT/SCVT Electricians, CEA Wiremen, HT/LT Panel Operators, DG Operators, Transformer & Substation specialists.',
  },
  {
    slug: 'hvac-cooling-datacenters',
    name: 'HVAC, Cooling & Data Centers',
    description: 'RAC Technicians, Chiller Plant Operators, CRAC/CRAH Data Center Cooling & BMS Operators.',
  },
  {
    slug: 'manufacturing-heavy-industry',
    name: 'Manufacturing & Heavy Industry',
    description: 'ITI Fitters, MIG/TIG/6G Welders, CNC/VMC Operators, Tool & Die Makers, Millwrights & IBR Boiler Attendants.',
  },
  {
    slug: 'new-age-pm-setu',
    name: 'New-Age / PM-SETU High-Growth Trades',
    description: 'EV Mechanics, Battery Pack Techs, Solar PV, Semiconductor Fab Support, Drone, PLC/SCADA, Mechatronics & Green Hydrogen.',
  },
  {
    slug: 'mechanical-plumbing-utilities',
    name: 'Mechanical, Plumbing & Utilities',
    description: 'Industrial Plumbers, Pump Operators, WTP/STP/ZLD Operators, Plant HSE Fire-Safety & Lift/Diesel Mechanics.',
  },
  {
    slug: 'logistics-smart-warehousing',
    name: 'Logistics & Smart Warehousing',
    description: 'Forklift/MHE Technicians, AS/RS Warehouse Automation, Ammonia Cold Storage & RFID/Biometric Hardware Technicians.',
  },
] as const;
