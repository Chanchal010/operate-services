// src/lib/serviceDetails.ts
// ============================================================
// OperateServices Enterprise Service Details Architecture
// Operational Scopes, Training Standards, Tactical Gear,
// SOPs, SLAs, Statutory Compliance Shields & Technical FAQs
// for all 17 OperateServices Services
// ============================================================

export interface ServiceSOP {
  code: string;
  title: string;
  objective: string;
  protocol: string;
}

export interface ServiceSLA {
  tier: string;
  metric: string;
  target: string;
  escalation: string;
}

export interface ServiceCompliance {
  regulation: string;
  standard: string;
  coverage: string;
}

export interface ServiceTraining {
  title: string;
  hours: string;
  certification: string;
  modules: string[];
}

export interface EnterpriseServiceDetail {
  slug: string;
  operationalScope: string[];
  trainingStandards: ServiceTraining;
  gearAndTechnology: string[];
  sops: ServiceSOP[];
  slaMatrix: ServiceSLA[];
  complianceShield: ServiceCompliance[];
  faqs: { question: string; answer: string }[];
}

export const ENTERPRISE_SERVICE_DETAILS: Record<string, EnterpriseServiceDetail> = {
  'mig-tig-arc-welder-supply': {
    slug: 'mig-tig-arc-welder-supply',
    operationalScope: [
      'Coupon-tested 3G, 4G, and 6G IBR / ASME Sec IX TIG (GTAW), MIG/MAG (CO2), and SMAW ARC welders.',
      'Carbon steel, stainless steel (SS 304/316), alloy steel piping, boiler tube joints, and heavy structural steel welding.',
      'Radiography (RT), Ultrasonic Testing (UT), and Dye Penetrant (DP) quality compliance with < 2% rework rate.',
      'Strict hot-work permit isolation, spark containment, flashback arrestor checks, and FR PPE discipline.',
    ],
    trainingStandards: {
      title: 'ASME Sec IX / IBR Trade Test & Hot-Work Safety Protocol',
      hours: 'Multi-Position Coupon Bench Evaluation',
      certification: '3G / 4G / 6G Trade Test Pass + Form 35 Medically Cleared',
      modules: [
        'Root pass GTAW (argon purging) and multi-pass SMAW/MIG structural fill integrity.',
        'Electrode baking oven control (E7018/E6010) and machine polarity calibration.',
        'Flashback arrestor checks, grounding clamp safety, and fire-blanket hot-work isolation.',
      ],
    },
    gearAndTechnology: ['Auto-Darkening Welding Helmets', 'FR Leather Aprons, Sleeves & Gauntlet Gloves', 'Boiler-Suit Uniforms & Safety Shoes', 'Chipping Hammers & Welding Gauges'],
    sops: [
      { code: 'SOP-WLD-01', title: 'Pre-Deployment Test Coupon Screening', objective: 'Eliminate radiographic weld failures at site.', protocol: 'Every welder clears physical 3G/6G pipe or structural test coupons verified by QC engineers prior to gate induction.' },
      { code: 'SOP-WLD-02', title: 'Hot-Work Permit & Gas Free Check', objective: 'Zero fire incidents during refinery/plant welding.', protocol: 'Mandatory gas-test signoff, fire extinguisher staging, and wet tarpaulin spark barriers prior to striking arcs.' },
    ],
    slaMatrix: [
      { tier: 'Weld Quality', metric: 'NDT (RT / DP) Rejection Rate', target: '< 2.0%', escalation: 'Immediate welder re-qualification or 24h free replacement' },
      { tier: 'Mobilization', metric: 'Bench Dispatch SLA (Durgapur/Haldia/Jamnagar)', target: '24–48 Hours', escalation: 'Regional trade hub standby deployment' },
    ],
    complianceShield: [
      { regulation: 'CLRA Act 1970 (Form-VI)', standard: 'Valid Principal Employer Indemnity', coverage: '100% EPF, ESIC, WC Act & Statutory Bonus coverage' },
      { regulation: 'ISO 45001:2018 & Factories Act', standard: 'Hot-Work & Welding OH&S Compliance', coverage: 'Full FR PPE, Form 35 medical clearance & incident insurance' },
    ],
    faqs: [
      { question: 'How are MIG, TIG & 6G welders vetted before joining our factory or shutdown site?', answer: 'OperateServices conducts hands-on 3G/4G/6G pipe and structural coupon tests checked visually and under DP/RT standards before issuing gate induction passes.' },
      { question: 'Does OperateServices handle EPF, ESIC and Workmen Compensation for welders?', answer: 'Yes. All welders are covered under CLRA Form-VI, Day-1 ESIC or Workmen Compensation policies, 13% EPF ECR, and statutory bonus compliance.' },
    ],
  },
  'millwright-fitter-fabricator-supply': {
    slug: 'millwright-fitter-fabricator-supply',
    operationalScope: [
      'Millwright Fitters (MW Fitters) for precision laser & dial-gauge shaft alignment on turbines, pumps, compressors & gearboxes.',
      'Isometric Pipe Fitters and Mechanical Fitters for heat exchangers, high-pressure flanges, valve overhauls & rolling stands.',
      'Heavy Structural Fabricators proficient in GA/fabrication drawing interpretation, plate rolling, truss assembly & tankage.',
    ],
    trainingStandards: {
      title: 'Precision Alignment & Isometric Fitting Evaluation',
      hours: 'Technical Practical & Blueprint Screening',
      certification: 'ITI / NCVT Mechanical + Dial-Gauge / Isometric Proficiency',
      modules: [
        'Reverse dial-indicator & laser coupling alignment tolerances (radial & axial).',
        'Torque wrench flange tightening sequences and mechanical seal fitting.',
        'Structural gusseting, plumb alignment, and LOTO mechanical isolation.',
      ],
    },
    gearAndTechnology: ['Full PPE (Helmets, Safety Glasses, Steel-Toe Boots, Cut-5 Gloves)', 'Precision Measuring Calipers & Feelers (Site/Shared)', 'LOTO Lockout Tags'],
    sops: [
      { code: 'SOP-MWF-01', title: 'LOTO & Zero-Energy Verification', objective: 'Zero accidental equipment start-up during overhaul.', protocol: 'Physical multi-padlock LOTO locking at switchgear before opening pump housings or mill gearboxes.' },
      { code: 'SOP-MWF-02', title: 'Cold & Hot Alignment Sign-Off', objective: 'Vibration-free rotating equipment commissioning.', protocol: 'Recorded dial-indicator runout and soft-foot readings submitted cleanly to plant maintenance engineers.' },
    ],
    slaMatrix: [
      { tier: 'Shift Uptime', metric: 'Daily Skilled Fitter Attendance', target: '≥ 99.0%', escalation: 'Regional reserve fitter backfill within 12 hours' },
      { tier: 'Commissioning', metric: 'Alignment Tolerance Adherence', target: '100% OEM Spec', escalation: 'Senior Millwright Foreman QA audit' },
    ],
    complianceShield: [
      { regulation: 'CLRA Act 1970 & Engineering Wage Schedules', standard: 'Skilled / Highly Skilled Pay Parity', coverage: 'Exact WB Zone A/B, MH Engineering & state VDA compliance' },
      { regulation: 'Workmen Compensation & ESIC Act', standard: 'Day-1 Accident & Medical Indemnity', coverage: 'Zero Principal Employer co-employment risk' },
    ],
    faqs: [
      { question: 'What equipment do your Millwright Fitters handle?', answer: 'Our MW Fitters handle steam turbines, ID/FD blowers, multistage centrifugal pumps, heavy gearboxes, rotary kiln rollers, and continuous steel rolling stands.' },
    ],
  },
  'khalasi-rigger-crew-supply': {
    slug: 'khalasi-rigger-crew-supply',
    operationalScope: [
      'Large-scale Khalasi crews (25 to 150+ workmen) for steel rolling mills, foundries, machinery shifting & plant erection.',
      'Certified Riggers & crane signalmen managing EOT cranes, hydra cranes, 1T–20T chain-pulley blocks & tirfors.',
      'Hydraulic jacking, machinery skidding on steel rollers, structural beam slinging & heavy crate unloading.',
    ],
    trainingStandards: {
      title: 'IS 13367 Crane Signaling & SWL Rigging Safety Training',
      hours: 'Practical Sling Load & Height Safety Induction',
      certification: 'SWL Certified Riggers + Form 35 Medically Fit Khalasi Gangs',
      modules: [
        'Safe Working Load (SWL) sling angle calculation and D-shackle / wire-rope pre-lift inspection.',
        'Standard IS 13367 hand and VHF crane signals for blind heavy lifts.',
        'Full-body safety harness anchoring, pinch-point awareness & hard barricading.',
      ],
    },
    gearAndTechnology: ['Double-Lanyard Full Body Safety Harnesses', 'Impact Helmets, Reflector Jackets & Steel-Toe Boots', 'Tag Lines & Whistles'],
    sops: [
      { code: 'SOP-RIG-01', title: 'Pre-Lift Sling & Path Inspection', objective: 'Zero dropped loads or pinched rigging accidents.', protocol: 'Rigger Foreman inspects shackle pins, wire-rope strands, and barricades radius prior to hook tensioning.' },
    ],
    slaMatrix: [
      { tier: 'Strength', metric: 'Gang Mobilization (25–150 Crew)', target: '24–72 Hours', escalation: 'Direct deployment from Howrah, Durgapur, Haldia & Pan-India clusters' },
      { tier: 'Safety', metric: 'PPE & SWL Compliance Rate', target: '100%', escalation: 'Site Safety Supervisor stop-work authority' },
    ],
    complianceShield: [
      { regulation: 'Factories Act 1948 & BOCW Act', standard: 'Height-Work & Lifting Appliance Compliance', coverage: 'Form 35 medicals, ESIC & Workmen Compensation cover from Shift 1' },
    ],
    faqs: [
      { question: 'Can OperateServices mobilize 50 to 100+ Khalasis and Riggers quickly for a plant expansion or mill change?', answer: 'Yes. Khalasi and Rigger gangs represent our highest-strength deployment force (up to 75+ Khalasis & 25+ Riggers per single site roster) across West Bengal and Pan-India steel belts.' },
    ],
  },
  'plant-shutdown-turnaround-manpower': {
    slug: 'plant-shutdown-turnaround-manpower',
    operationalScope: [
      'Complete 15–45 day Annual Turnaround (TAR) & Emergency Breakdown squads combining Welders, MW Fitters, Pipe Fitters, Riggers, Khalasis, Foremen & Safety Supervisors.',
      '24x7 back-to-back shift coverage for boiler tube maintenance, kiln relining, heat exchanger hydrotesting & turbine overhauls.',
    ],
    trainingStandards: {
      title: 'Turnaround PTW, LOTO & Confined Space Rapid Readiness',
      hours: '48-Hour Shutdown Mobilization Protocol',
      certification: 'ISO 45001 Permit-to-Work & Form 35 Pre-Cleared Teams',
      modules: ['Permit-to-Work (PTW) shift coordination', 'LOTO & vessel confined-space watch', 'OT fatigue management'],
    },
    gearAndTechnology: ['Full Shutdown PPE Packs (Arc/FR/Harness)', 'Biometric Outage Muster Attendance', 'VHF Coordination Radios'],
    sops: [
      { code: 'SOP-TAR-01', title: 'Rapid Gate-Pass & Medical Clearance', objective: 'Zero gate delay on Day 1 of plant shutdown.', protocol: 'Aadhaar KYC, ESIC Pehchan, Form 35 medicals & police records compiled digitally 48h prior to outage start.' },
    ],
    slaMatrix: [
      { tier: 'Outage SLA', metric: 'Multi-Trade Turnaround Readiness', target: '48–72 Hours', escalation: 'Dedicated Engineer Supervisor & Foreman on-site coordination' },
    ],
    complianceShield: [
      { regulation: 'CLRA Form-VI / ISMW / Factories Act', standard: '2.0x Overtime & Short-Term Outage Registration', coverage: 'Complete wage, ESIC/WC, and EPF remittance transparency' },
    ],
    faqs: [
      { question: 'Do you handle 24-hour rotating shifts during refinery, power, or cement plant shutdowns?', answer: 'Yes. We provide complete Day & Night shutdown crews led by Shift Foremen, Diploma/Engineer Supervisors, and dedicated Safety Supervisors.' },
    ],
  },
  'industrial-safety-engineering-supervision': {
    slug: 'industrial-safety-engineering-supervision',
    operationalScope: [
      'B.Tech / BE Engineer Supervisors, Mechanical & Electrical Diploma Supervisors, NEBOSH/IOSH Safety Supervisors, and Shift Foremen.',
      'Daily Toolbox Talks (TBT), Permit-to-Work audits, WPS/PQR weld tracking, BOQ billing reconciliation & client DPR submissions.',
    ],
    trainingStandards: {
      title: 'Engineering Execution & NEBOSH/IOSH Industrial Governance',
      hours: 'Verified Technical Qualification & Safety Audit Check',
      certification: 'B.Tech / Diploma / ADIS / NEBOSH IGC',
      modules: ['Daily Toolbox Talks & Risk Assessments', 'Weld & NDT QA/QC tracking', 'LOTO & Scaffolding safety audits'],
    },
    gearAndTechnology: ['PPE Supervisor Gear', 'Digital DPR & Muster Tablets', 'Gas Detector / Anemometer Monitoring Awareness'],
    sops: [
      { code: 'SOP-HSE-01', title: 'Daily Pre-Shift Toolbox & Permit Audit', objective: 'Zero-accident site governance across multi-trade gangs.', protocol: 'Safety Supervisor & Foreman conduct 10-minute TBT and inspect PPE/permits before shift work begins.' },
    ],
    slaMatrix: [
      { tier: 'Reporting', metric: 'Daily Progress & Attendance DPR', target: 'Before 10:00 AM Daily', escalation: 'Engineer Supervisor escalation to client project head' },
    ],
    complianceShield: [
      { regulation: 'ISO 45001:2018 & Factories Act Sec 40B', standard: 'Qualified Safety Supervision Mandate', coverage: 'Verified statutory payroll + indemnity cover' },
    ],
    faqs: [
      { question: 'Can we bundle Safety Supervisors, Foremen, and Engineer Supervisors with workmen crews?', answer: 'Yes. Standard OperateServices deployments pair workmen crews directly with ratio-matched Foremen, Safety Supervisors, Diploma Supervisors, and Engineer Supervisors under one unified SLA.' },
    ],
  },
  // 9. Housekeeping
  'housekeeping': {
    slug: 'housekeeping',
    operationalScope: [
      'Daily mechanized cleaning and sanitation for corporate offices, IT parks, commercial complexes, and retail malls.',
      'Floor scrubbing, buffing, polishing, and restoration for Italian marble, granite, vitrified tile, and epoxy surfaces.',
      'Restroom hygiene management with scheduled hourly sanitization checklists and touchpoint disinfection.',
      'Solid waste collection, segregation (organic, recyclable, hazardous), and eco-friendly disposal management.'
    ],
    trainingStandards: {
      title: 'Corporate Housekeeping & Environmental Hygiene Specialist',
      hours: '80 Hours Mechanized Housekeeping Training',
      certification: 'Certified Cleaning Professional (CCP) & Chemical Dilution Specialist',
      modules: [
        'Color-coded microfiber cleaning protocols (Red: Toilet, Yellow: Washroom, Blue: General, Green: Pantry).',
        'Chemical dosing and safety data sheet (SDS) compliance using Diversey/Taski professional formulations.',
        'Single-disc floor scrubber, auto-scrubber dryer, and industrial wet/dry vacuum operation.',
        'Hospital-grade surface disinfection and touchpoint cross-contamination prevention.'
      ]
    },
    gearAndTechnology: [
      'Taski single-disc high-speed floor scrubbing and polishing machines',
      'Industrial wet & dry heavy-duty suction vacuum cleaners with HEPA filtration',
      'Professional janitorial caddy carts with color-coded microfiber wringer buckets',
      'Eco-friendly Diversey/Ecolab certified cleaning chemicals (Taski R1 to R9 series)',
      'Complete personal protective equipment (PPE): nitrile gloves, safety goggles, slip-resistant shoes'
    ],
    sops: [
      {
        code: 'SOP-HK-01',
        title: 'Restroom Hourly Disinfection & Checklist Protocol',
        objective: 'Maintain impeccable washroom hygiene, odor-free air, and stocked consumables.',
        protocol: 'Housekeeping associate sanitizes urinals, toilet bowls, sinks, mirrors, and handles every 60 minutes using Taski R1/R6, checks soap/tissue levels, and initials public-facing QR checklist.'
      },
      {
        code: 'SOP-HK-02',
        title: 'Color-Coded Microfiber Cross-Contamination Barrier',
        objective: 'Prevent transmission of bacteria between sanitary zones and office workstations.',
        protocol: 'Red microfiber cloths are strictly restricted to toilet fixtures. Blue cloths are used exclusively for desks and conference tables. Cloths are washed and sanitized in separate laundry cycles daily.'
      }
    ],
    slaMatrix: [
      { tier: 'Restroom Hygiene', metric: 'Restroom Inspection Pass Rate', target: '≥ 98.5% Score', escalation: 'Immediate re-cleaning within 10 minutes of notification' },
      { tier: 'Daily Turnaround', metric: 'Pre-Office Morning Deep Clean Completion', target: 'By 08:30 AM', escalation: 'Night/early-morning crew deployed with supervisor sign-off' },
      { tier: 'Spill Response', metric: 'Emergency Liquid / Coffee Spill Cleanup', target: '< 5 Minutes', escalation: 'Nearest floor associate dispatched via walkie-talkie' }
    ],
    complianceShield: [
      { regulation: 'Solid Waste Management Rules 2016', standard: 'Source Waste Segregation Standards', coverage: '3-bin waste segregation (Biodegradable, Dry/Recyclable, Domestic Hazardous)' },
      { regulation: 'Occupational Safety, Health & Working Conditions Code', standard: 'Chemical Handling & SDS Compliance', coverage: '100% eco-certified biodegradable cleaning chemicals; zero banned toxic acids' },
      { regulation: 'Minimum Wages Act (State Sphere)', standard: 'Skilled / Semi-Skilled Housekeeping Wages', coverage: '100% statutory minimum wage compliance + EPF + ESIC on-time transfer' }
    ],
    faqs: [
      { question: 'What professional cleaning chemicals and consumables does OperateServices use?', answer: 'OperateServices exclusively uses certified international cleaning chemical formulations (primarily Diversey Taski R1 to R9 series and Ecolab products) that are non-corrosive, eco-friendly, and safe for high-end office surfaces.' },
      { question: 'How is cross-contamination prevented between washrooms and workstations?', answer: 'We strictly enforce the 4-color microfiber cloth standard: Red for urinals and commodes, Yellow for sinks and tiles, Blue for general office desks, and Green for cafeterias and pantries.' },
      { question: 'Do you provide mechanized floor scrubbing and polishing machines?', answer: 'Yes. OperateServices equips facility management sites with Taski single-disc scrubbers, auto-scrubber dryers, high-pressure jet cleaners, and industrial HEPA-filter vacuum cleaners.' },
      { question: 'Can OperateServices provide daily consumables like tissue paper, hand wash, and air fresheners?', answer: 'Yes. OperateServices offers bundled facility management packages covering both skilled manpower and complete supply of premium corporate washroom consumables at wholesale rates.' },
      { question: 'How do you monitor housekeeping performance across large office buildings?', answer: 'We use digital QR-code checkpoint scanning in restrooms and public zones, verified daily by on-site facility supervisors who conduct joint audits with client admin teams.' }
    ]
  },

  // 10. Janitorial
  'janitorial': {
    slug: 'janitorial',
    operationalScope: [
      'Dedicated day-porter and ongoing janitorial sanitation for high-footfall commercial spaces.',
      'Continuous pantry hygiene management, cafeteria table wiping, and dishwashing operations.',
      'Immediate trash can clearing, recycling bin emptying, and shredder room waste collection.',
      'Mid-day spot cleaning of elevator cabs, lobby glass doors, conference rooms, and handrails.'
    ],
    trainingStandards: {
      title: 'Day-Porter & Commercial Janitorial Standard',
      hours: '60 Hours Customer-Facing Hygiene Training',
      certification: 'Certified Janitorial Specialist & Food Safety Hygiene Standard',
      modules: [
        'Discreet day-porter cleaning during active office working hours without disturbing staff.',
        'High-touch surface disinfection protocols (door knobs, elevator buttons, touchscreens).',
        'Cafeteria sanitation, food waste disposal, and pest prevention hygiene.',
        'Spill response, slip hazard warning signage placement, and immediate mop drying.'
      ]
    },
    gearAndTechnology: [
      'Silent rubber-wheeled multi-compartment janitorial cleaning trolleys',
      'Dual-bucket microfiber flat-mop systems with foot-pedal wringer',
      'ANSI-compliant bright yellow "Caution: Wet Floor" foldable safety cone signs',
      'Electrostatic surface sanitizer sprayers for rapid meeting room disinfection',
      'Smart sensor trash bin level monitors and automated replenishment kits'
    ],
    sops: [
      {
        code: 'SOP-JAN-01',
        title: 'Conference Room Turnaround Protocol',
        objective: 'Restore meeting rooms to pristine executive condition within 10 minutes of meeting end.',
        protocol: 'Porter clears used cups, wipes table surface with disinfectant, pushes in chairs uniformly, cleans whiteboard, aligns audio-visual cables, and sprays subtle ambient air neutralizer.'
      },
      {
        code: 'SOP-JAN-02',
        title: 'High-Touch Surface Sanitization Circuit',
        objective: 'Break the chain of viral and bacterial transmission across shared corporate spaces.',
        protocol: 'Porter sanitizes all elevator call buttons, access turnstiles, main glass push-bars, and staircase railings every 2 hours using hospital-grade quat disinfectant.'
      }
    ],
    slaMatrix: [
      { tier: 'Conference Room', metric: 'Meeting Room Turnaround Time', target: '< 10 Minutes', escalation: 'Designated floor porter alerted automatically' },
      { tier: 'Cafeteria', metric: 'Lunch Hour Table Clearing & Sanitizing', target: 'Continuous (< 60 Secs / Table)', escalation: 'Double-staffed during peak 12:30–14:30 lunch hours' },
      { tier: 'Waste', metric: 'Bin Overflow Prevention', target: 'Cleared at 75% Capacity', escalation: 'Regular corridor audit by janitorial supervisor' }
    ],
    complianceShield: [
      { regulation: 'FSSAI Food Safety Hygiene Guidelines', standard: 'Cafeteria & Pantry Sanitation Standards', coverage: 'Pantry porters maintain valid medical fitness certificates and wear hairnets/gloves' },
      { regulation: 'Labour Welfare Fund & Minimum Wages', standard: 'Statutory Day-Porter Wage Adherence', coverage: '100% compliant salary disbursement with complete ESI and PF benefits' },
      { regulation: 'OSHA / National Safety Council Norms', standard: 'Slip & Fall Prevention Protocol', coverage: 'Mandatory caution cone deployment during all wet floor cleaning operations' }
    ],
    faqs: [
      { question: 'What is the difference between housekeeping and janitorial services?', answer: 'Housekeeping primarily involves heavy morning/evening deep cleaning, mechanized floor scrubbing, and scheduled deep sanitization. Janitorial day-porters provide continuous during-the-day maintenance, restroom restocking, pantry assistance, and immediate spill response.' },
      { question: 'Do day-porters disrupt normal office work during business hours?', answer: 'No. Our janitorial staff are trained in silent day-cleaning techniques, using quiet rubber-wheeled caddies, low-noise equipment, and respectful customer-service etiquette.' },
      { question: 'Can janitorial staff manage corporate cafeteria and pantry services?', answer: 'Yes. OperateServices supplies trained pantry boys and cafeteria attendants certified in hygiene, equipped with aprons, gloves, and hairnets for food handling and dishwashing.' },
      { question: 'How quickly can a janitor respond to an accidental spill in a workspace?', answer: 'Our dedicated floor porters are stationed on each office zone and respond to liquid spills within 3 to 5 minutes, deploying wet-floor safety cones immediately.' },
      { question: 'Are all janitorial staff police-verified and medically examined?', answer: 'Yes. Every staff member undergoes Aadhaar police antecedent verification and annual medical fitness tests, including checks for communicable illnesses.' }
    ]
  },

  // 11. Pest Control
  'pest-control': {
    slug: 'pest-control',
    operationalScope: [
      'Comprehensive Integrated Pest Management (IPM) for corporate offices, warehouses, food processing facilities, and hospitals.',
      'Odorless gel baiting and residual micro-spraying for cockroach and ant eradication.',
      'Rodent management: bait stations, snap traps, glue boards, and structural entry burrow sealing.',
      'Pre-construction and post-construction anti-termite chemical soil barrier treatment.',
      'Mosquito fogging, larval suppression, fly killer unit maintenance, and bed bug thermal treatments.'
    ],
    trainingStandards: {
      title: 'Integrated Pest Management (IPM) Certified Applicator',
      hours: '100 Hours Chemical Safety & Entomology Training',
      certification: 'Certified Pest Control Applicator (Central Insecticides Board & Registration Committee - CIB&RC)',
      modules: [
        'Insect biology, breeding cycles, harborage identification, and exclusion techniques.',
        'Insecticide formulations, target-specific dosage calculation, and MSDS safety protocols.',
        'Non-chemical pest exclusion, structural sealing, and food plant HACCP guidelines.',
        'Rodent behavioral habits (neophobia) and tamper-resistant bait box installation.'
      ]
    },
    gearAndTechnology: [
      'Thermal fogging machines for outdoor vector control and drainage treatment',
      'Ultra-Low Volume (ULV) cold fogger machines for indoor microbial and mosquito misting',
      'Tamper-resistant lockable rodent bait stations with internal wire bar securing',
      'Bayer/Syngenta CIB&RC approved odorless gel baits and micro-encapsulated suspensions',
      'Respirators with multi-gas chemical vapor filter cartridges (EN 14387 standard)'
    ],
    sops: [
      {
        code: 'SOP-PC-01',
        title: 'Food-Area Non-Toxic Gel Baiting Protocol',
        objective: 'Eradicate cockroach infestations in pantries and server rooms without chemical odor.',
        protocol: 'Technician applies pinhead-sized drops of fipronil/imidacloprid gel bait in hidden hinges, cabinet corners, and electrical junctions at 1-meter intervals; zero spraying near exposed food surfaces.'
      },
      {
        code: 'SOP-PC-02',
        title: 'Warehouse Perimeter Rodent Defense Line',
        objective: 'Zero rodent entry into finished goods storage bays or server cable trays.',
        protocol: 'Technician installs tamper-resistant bait boxes along external perimeter wall every 15 meters, checks bromadiolone bait consumption weekly, logs bait station condition on the digital IPM map, and seals burrows.'
      }
    ],
    slaMatrix: [
      { tier: 'Infestation', metric: 'Active Pest Sighting Callback Service', target: '< 24 Hours', escalation: 'Emergency free re-treatment visit within 24 hours' },
      { tier: 'Odorless', metric: 'Indoor Workspace Chemical Odor', target: 'Zero VOC Odor', escalation: '100% odorless gel and micro-emulsion formulations used' },
      { tier: 'Audit', metric: 'HACCP / ISO Pest Audit Documentation', target: '100% Compliant', escalation: 'Pest trend analysis and SDS records updated monthly' }
    ],
    complianceShield: [
      { regulation: 'Insecticides Act 1968 & Rules 1971', standard: 'CIB&RC Registered Chemical Formulations', coverage: 'All pesticides certified by Central Insecticides Board; zero banned or toxic formulations' },
      { regulation: 'FSSAI Food Hygiene Regulations', standard: 'HACCP Pest Management for Food Premises', coverage: 'Fully documented IPM programs compliant with commercial food audits' },
      { regulation: 'Hazardous Waste Management Rules', standard: 'Safe Chemical Container Disposal', coverage: 'Used pesticide containers crushed, triple-rinsed, and disposed through authorized recyclers' }
    ],
    faqs: [
      { question: 'Are the pest control chemicals safe for corporate offices and IT server rooms?', answer: 'Yes. We exclusively use odorless, non-staining, CIB&RC-registered gel baits (such as Bayer Maxforce) and micro-encapsulated formulations that emit zero volatile organic compounds (VOCs) and require no staff evacuation.' },
      { question: 'How does OperateServices control severe rodent problems in large industrial warehouses?', answer: 'We implement a 3-line IPM rodent defense: (1) Tamper-proof bait stations along the external perimeter, (2) Mechanical multi-catch traps inside dock areas, and (3) Ultrasonic deterrents in server rooms combined with structural proofing of gnaw points.' },
      { question: 'How frequently should commercial pest control treatments be conducted?', answer: 'For standard corporate offices, we recommend monthly service. For food processing units, pharmaceutical plants, and logistics parks, bi-weekly or weekly monitoring is standard to ensure HACCP compliance.' },
      { question: 'Do you offer warranty or guarantees on termite control treatments?', answer: 'Yes. OperateServices provides a comprehensive 5-year written warranty on post-construction anti-termite treatments and a 10-year warranty on pre-construction soil treatment protocols.' },
      { question: 'Will pest control treatments disrupt our normal business operations?', answer: 'No. Treatments in sensitive office zones are scheduled during non-working hours, weekends, or late evenings, leaving the workspace completely ready for next-morning business.' }
    ]
  },

  // 12. Facade Cleaning
  'facade-cleaning': {
    slug: 'facade-cleaning',
    operationalScope: [
      'High-rise commercial building exterior glass curtain wall cleaning and facade restoration.',
      'Alucobond / Aluminum Composite Panel (ACP) pressure washing and chemical oxidation removal.',
      'Rope access spider-man cleaning operations for curved and complex architectural structures.',
      'Building Maintenance Unit (BMU) cradle and motorized gondola facade maintenance.',
      'Signage cleaning, high-level glazing mastic seal inspection, and bird-spike installation.'
    ],
    trainingStandards: {
      title: 'High-Rise Rope Access & Facade Technician Standard',
      hours: '120 Hours Rigorous Height Safety Training',
      certification: 'IRATA (Level 1/2) / ARAI Certified High-Rise Rope Access Specialist',
      modules: [
        'Rigging, dual-rope anchor systems (working line + safety backup line), and knot mechanics.',
        'Emergency rope rescue, partner retrieval, and suspension trauma prevention.',
        'High-pressure water jetting safety, chemical run-off capture, and glass scratch prevention.',
        'Wind speed monitoring, lightning safety, and sudden weather hazard abort protocols.'
      ]
    },
    gearAndTechnology: [
      'EN 1891 certified low-stretch kernmantle 11mm static working ropes (breaking strength > 30 kN)',
      'Petzl I\'D self-braking descender with anti-panic function and ASAP mobile fall arrester',
      'EN 361 certified full-body fall arrest harness with dorsal and sternal attachment points',
      'Ionic water-fed telescopic carbon-fiber reach poles (up to 60 feet height reach)',
      'Non-abrasive microfiber washers, ergonomic brass squeegees, and spot-free deionized pure water resin tanks'
    ],
    sops: [
      {
        code: 'SOP-FC-01',
        title: 'Roof-Top Dual-Anchor Rigging Verification',
        objective: '100% fail-safe anchor integrity before any technician suspends over building edge.',
        protocol: 'Rope access supervisor tests rooftop structural anchor points (minimum 15 kN rated), rigs independent main and backup lines, installs edge protectors, and signs Daily Rigging Clearance Certificate.'
      },
      {
        code: 'SOP-FC-02',
        title: 'Ground Drop-Zone Cordoning & Wind Speed Abort',
        objective: 'Prevent falling object injuries to pedestrians below and avoid swinging accidents.',
        protocol: 'Ground marshals establish a 10-meter barricaded exclusion perimeter with caution tape below the cleaning line. Operations are strictly suspended if rooftop wind speed exceeds 25 km/h (Beaufort scale 4).'
      }
    ],
    slaMatrix: [
      { tier: 'Safety', metric: 'Fall-Arrest Equipment Inspection', target: '100% Pre-Shift Check', escalation: 'Any frayed rope or damaged carabiner retired immediately' },
      { tier: 'Quality', metric: 'Glass Streak & Spot-Free Finish', target: '≥ 99% Visual Standard', escalation: 'Spot-check inspection from interior floor with immediate touch-up' },
      { tier: 'Weather', metric: 'High-Wind / Rain Safety Abort', target: 'Instant Suspension', escalation: 'Technicians recalled to roof within 2 minutes of wind alert' }
    ],
    complianceShield: [
      { regulation: 'Building and Other Construction Workers (BOCW) Act 1996', standard: 'Work at Height Safety Standards', coverage: '100% compliance with statutory work-at-height provisions, medical tests, and insurance' },
      { regulation: 'IRATA International Code of Practice (ICOP)', standard: 'Dual-Rope System Redundancy', coverage: 'Technicians tethered to two independent structural rope anchors at all times' },
      { regulation: 'Workmen Compensation & High-Risk Accidental Insurance', standard: 'Comprehensive High-Altitude Policy', coverage: 'All high-rise technicians insured under specialized ₹25 Lakhs accidental coverage' }
    ],
    faqs: [
      { question: 'What height safety certifications do your facade cleaners possess?', answer: 'All OperateServices high-rise cleaning technicians are IRATA (Industrial Rope Access Trade Association) or equivalent certified, having completed extensive rope access, knot mechanics, and emergency self-rescue training.' },
      { question: 'How is safety ensured for pedestrians and vehicles below the building?', answer: 'We establish an exclusion drop-zone cordoned off with high-visibility barricade tape and deploy dedicated ground marshals wearing hard hats to divert foot and vehicular traffic away from the facade work area.' },
      { question: 'What chemicals are used to clean glass and ACP panels without damaging them?', answer: 'We use pH-neutral, non-abrasive specialized glass cleaners and pure de-ionized water systems that dissolve mineral grime and airborne pollutants without corroding aluminum frames or scratching solar-reflective glass coatings.' },
      { question: 'Can OperateServices clean complex curved or angled architectural building facades?', answer: 'Yes. Our rope access spider-rigging techniques allow technicians to navigate complex architectural overhangs, domes, curtain wall recesses, and structures where conventional cradle systems cannot reach.' },
      { question: 'What insurance coverage does OperateServices maintain for high-rise facade operations?', answer: 'Every high-rise operative is backed by specialized high-altitude Workmen Compensation and Personal Accident Insurance up to ₹25 Lakhs per technician, alongside Comprehensive Third-Party Commercial General Liability.' }
    ]
  },

  // 13. MEP Maintenance
  'mep-maintenance': {
    slug: 'mep-maintenance',
    operationalScope: [
      'Comprehensive Mechanical, Electrical & Plumbing (MEP) operations and maintenance for commercial and industrial buildings.',
      'Operation and preventive maintenance of high-voltage sub-stations, transformers, HT/LT panels, and DG backup sets.',
      'HVAC chiller plant, cooling tower, VRV/VRF system, and AHU air-balancing management.',
      'Plumbing networks, water treatment plants (WTP), sewage treatment plants (STP), and hydro-pneumatic pumping systems.'
    ],
    trainingStandards: {
      title: 'Certified MEP Systems Engineer & Licensed Electrician',
      hours: '160 Hours Technical Systems Training',
      certification: 'ITI / Diploma in Electrical/Mechanical Engineering & State Electrical Supervisor License',
      modules: [
        'HT/LT switchgear operation, breaker maintenance (ACB/VCB), and relay testing.',
        'Lockout/Tagout (LOTO) life safety procedures and arc-flash risk mitigation.',
        'Psychrometric chart interpretation, refrigerant leak detection, and chiller COP optimization.',
        'STP microbial culture balancing, effluent parameter testing (BOD, COD, TSS), and chlorine dosing.'
      ]
    },
    gearAndTechnology: [
      'Fluke true-RMS digital multimeters and clamp meters (CAT-IV 600V rated)',
      'Infrared thermal imaging camera for electrical panel hot-spot detection',
      'Calibrated digital refrigerant manifold gauges and electronic halogen leak detectors',
      '11kV / 33kV certified electrical safety rubber insulating gloves and dielectric boots',
      'Lockout/Tagout (LOTO) safety padlocks, lockout hasps, and circuit breaker lockouts'
    ],
    sops: [
      {
        code: 'SOP-MEP-01',
        title: 'Lockout/Tagout (LOTO) De-energization Protocol',
        objective: 'Zero accidental electrocution or mechanical startup during electrical panel servicing.',
        protocol: 'Technician isolates main breaker, tests with calibrated multimeter to confirm zero potential, attaches personal LOTO padlock and danger tag, keeps key on person, and logs permit in LOTO register.'
      },
      {
        code: 'SOP-MEP-02',
        title: 'DG Set Auto-Mains Failure (AMF) Weekly Load Test',
        objective: 'Guarantee instantaneous backup power during unexpected grid power failure.',
        protocol: 'Technician simulates grid failure via AMF panel on Saturday evening, verifies DG start within 15 seconds, checks phase voltages, oil pressure (minimum 3.5 kg/cm²), and logs fuel consumption.'
      }
    ],
    slaMatrix: [
      { tier: 'Critical', metric: 'Power Outage / HT Breaker Tripping', target: '< 5 Minutes', escalation: 'DG auto-synchronization + Senior Electrical Engineer intervention' },
      { tier: 'HVAC', metric: 'Office Temperature Complaint Resolution', target: '< 30 Minutes', escalation: 'AHU VAV damper calibration and chiller setpoint check' },
      { tier: 'Plumbing', metric: 'Major Water Pipe Burst / Leakage Containment', target: '< 15 Minutes', escalation: 'Isolation valve shutdown + Extraction pump deployment' }
    ],
    complianceShield: [
      { regulation: 'Central Electricity Authority (CEA) Safety Regulations 2010', standard: 'Measures Relating to Safety and Electric Supply', coverage: 'All electricians hold valid state wireman licenses; electrical supervisor on-site' },
      { regulation: 'Pollution Control Board (PCB) Environmental Standards', standard: 'STP / ETP Treated Water Quality Limits', coverage: 'STP effluent parameters maintained strictly within State PCB discharge standards' },
      { regulation: 'Petroleum and Explosives Safety Organization (PESO)', standard: 'Diesel Storage Tank Licensing Compliance', coverage: 'Class-B petroleum storage for DG sets maintained under valid PESO guidelines' }
    ],
    faqs: [
      { question: 'What technical qualifications do your on-site MEP engineers possess?', answer: 'Our MEP teams are led by Degree/Diploma Engineers in Electrical or Mechanical Engineering, supported by ITI-certified technicians holding valid State Electrical Licensing Board Supervisor and Wireman licenses.' },
      { question: 'How do you handle sudden power cuts or DG synchronization failures?', answer: 'OperateServices technicians are stationed directly inside the main substation. In the event of AMF failure, our staff execute manual DG start-up and bus-coupler breaker changeover within 3 to 5 minutes.' },
      { question: 'Do you provide infrared thermographic testing of electrical panels?', answer: 'Yes. We conduct periodic infrared thermography audits across all LT/HT panels and transformer bushings to identify loose terminations and overheating hot-spots before electrical fires occur.' },
      { question: 'Can OperateServices operate and maintain our Sewage Treatment Plant (STP) and WTP?', answer: 'Yes. Our environmental technicians manage biological aeration tanks, test BOD/COD/pH levels daily, maintain sand/carbon filters, and ensure compliance with State Pollution Control Board discharge norms.' },
      { question: 'Do you manage HVAC chiller plants and energy optimization programs?', answer: 'Yes. Our HVAC technicians log hourly Chiller Coefficient of Performance (COP), clean condenser tubes, balance water flow rates, and calibrate AHU dampers to reduce commercial power consumption.' }
    ]
  },

  // 14. Manpower Outsourcing
  'manpower-outsourcing': {
    slug: 'manpower-outsourcing',
    operationalScope: [
      'Comprehensive contractual staffing and labor supply across unskilled, semi-skilled, skilled, and highly skilled categories.',
      'Deployment of warehouse pickers, packers, forklift operators, assembly line workers, and inventory counters.',
      'Administrative staffing: front-desk receptionists, data entry operators, office boys, and mailroom coordinators.',
      'Complete Employer of Record (EOR) management: attendance tracking, payroll, statutory benefits, and legal compliance.'
    ],
    trainingStandards: {
      title: 'Contract Workforce Onboarding & Industrial Safety Induction',
      hours: '40 Hours Skill & Workplace Safety Induction',
      certification: 'National Apprenticeship / Skill Council & Antecedent Verified',
      modules: [
        'Industrial 5S workplace organization, lean manufacturing principles, and productivity benchmarks.',
        'Material handling ergonomics, heavy lifting techniques, and back injury prevention.',
        'Punctuality, shift changeover protocols, and biometric punch-card adherence.',
        'POSH (Prevention of Sexual Harassment) training and workplace code of conduct.'
      ]
    },
    gearAndTechnology: [
      'Biometric fingerprint / face-recognition mobile attendance terminals with GPS geotagging',
      'Industrial PPE kits: ISI-marked safety shoes, protective gloves, earplugs, high-vis vests',
      'Employee self-service mobile app for viewing digital pay slips, PF balances, and leave records',
      'Automated digital payroll calculation engine with statutory minimum wage validation'
    ],
    sops: [
      {
        code: 'SOP-MO-01',
        title: 'Bulk Candidate Screening & Police Antecedent Verification',
        objective: 'Deploy 100% legitimate, crime-free workforce for industrial clients.',
        protocol: 'Candidates undergo Aadhaar verification, physical permanent address verification, previous employer reference checks, and local police station character verification before job offer.'
      },
      {
        code: 'SOP-MO-02',
        title: 'Biometric Daily Muster & Discrepancy Reconciliation',
        objective: 'Zero ghost workers or attendance payroll inflation.',
        protocol: 'Every outsourced employee punches biometric muster upon shift entry and exit. On-site OperateServices coordinator reconciles muster rolls with supervisor shift logs daily at 10:00 AM.'
      }
    ],
    slaMatrix: [
      { tier: 'Mobilization', metric: 'Bulk Labor Detachment (25–100 Workers)', target: 'Within 72 Hours', escalation: 'Regional recruitment talent bench mobilized' },
      { tier: 'Attendance', metric: 'Shift Staffing Fulfillment Rate', target: '≥ 98.0%', escalation: 'Reserve workforce deployed from local branch pool' },
      { tier: 'Payroll', metric: 'Salary Credit into Worker Bank Accounts', target: 'On or Before 7th', escalation: '100% direct bank NEFT transfer with SMS confirmation' }
    ],
    complianceShield: [
      { regulation: 'Contract Labour (Regulation & Abolition) Act 1970', standard: 'Form-VI Labor Contractor License', coverage: 'OperateServices holds valid CLRA licenses matching or exceeding site deployed manpower' },
      { regulation: 'Employees\' Provident Funds & MP Act 1952', standard: '12% EPF + 1% Admin/EDLI Remittance', coverage: '100% workers enrolled on EPFO portal with individual UAN numbers generated' },
      { regulation: 'Employees\' State Insurance Act 1948', standard: '3.25% ESIC Medical Insurance', coverage: 'All workers earning ≤ ₹21,000/mo covered with full family medical benefits' },
      { regulation: 'Payment of Bonus Act 1965', standard: '8.33% Annual Bonus Remittance', coverage: 'Statutory bonus calculated and paid on time or structured monthly per contract' }
    ],
    faqs: [
      { question: 'What categories of outsourced manpower can OperateServices supply?', answer: 'OperateServices supplies all four statutory labor classifications: Unskilled (helpers, loaders), Semi-Skilled (packers, inventory assistants), Skilled (forklift operators, electricians, welders), and Highly-Skilled (specialist technicians, admin managers).' },
      { question: 'How quickly can OperateServices deploy 50+ contract workers for a new warehouse or plant?', answer: 'Through our active regional talent bench across Eastern India and NCR, OperateServices can screen, verify, and mobilize 50 to 100 workers within 72 hours of receiving work orders.' },
      { question: 'Does OperateServices bear 100% statutory employer compliance responsibility?', answer: 'Yes. OperateServices is the primary Employer of Record (EOR). We handle PF, ESIC, professional tax, minimum wages, and bonus disbursements, shielding the client organization from principal employer liability.' },
      { question: 'How is worker salary payment verified by client procurement teams?', answer: 'With every monthly invoice, OperateServices provides a comprehensive Compliance Docket containing: (1) EPFO Electronic Challan (ECR) with TRRN bank receipt, (2) ESIC contribution receipt, and (3) Bank NEFT salary disbursement statements.' },
      { question: 'What happens if a deployed worker underperforms or exhibits behavioral misconduct?', answer: 'OperateServices provides a no-questions-asked 24-hour worker replacement guarantee. Any staff member deemed unsuitable by client management is replaced immediately.' }
    ]
  },

  // 15. Placement Services
  'placement-services': {
    slug: 'placement-services',
    operationalScope: [
      'Permanent executive search, lateral hiring, and specialized technical recruitment for corporates and manufacturing plants.',
      'Comprehensive candidate credential auditing: educational degree validation, employment verification, and criminal checks.',
      'Specialized hiring for plant managers, safety officers, supply chain leads, and facilities directors.',
      'Full recruitment lifecycle: job profiling, multi-channel sourcing, structured technical interviews, and salary negotiation.'
    ],
    trainingStandards: {
      title: 'Executive Recruitment & Behavioral Assessment Standard',
      hours: '80 Hours Structured Interviewing & Talent Search',
      certification: 'Certified Talent Acquisition Professional (CTAP)',
      modules: [
        'Competency-based behavioral interviewing (STAR methodology).',
        'Headhunting passive leadership talent via executive networks.',
        'Market compensation benchmarking and CTC structuring.',
        'Background check fraud detection and fake experience certificate screening.'
      ]
    },
    gearAndTechnology: [
      'Enterprise Applicant Tracking System (ATS) with automated resume parsing',
      'AI-powered background verification (BGV) platform for instant credential validation',
      'Proprietary candidate repository spanning 50,000+ verified professionals in Eastern India & NCR',
      'Digital psychometric and skill assessment testing portals'
    ],
    sops: [
      {
        code: 'SOP-PS-01',
        title: '3-Tier Background Verification (BGV) Verification',
        objective: 'Zero counterfeit resumes, fake credentials, or fraudulent employment claims.',
        protocol: 'OperateServices verifies: (1) 10th/12th/Degree certificates directly with university registrar portals, (2) Last 3 years Form 26AS/PF transfer records, and (3) Senior reporting manager reference calls.'
      },
      {
        code: 'SOP-PS-02',
        title: '90-Day Candidate Replacement Guarantee',
        objective: 'Protect client financial investment against premature candidate attrition.',
        protocol: 'If a placed candidate resigns or is terminated for cause within 90 calendar days of joining, OperateServices sources and presents qualified replacement candidates at zero additional service charge.'
      }
    ],
    slaMatrix: [
      { tier: 'Profile Delivery', metric: 'Qualified Candidate Shortlist Submission', target: '< 5 Business Days', escalation: 'Senior Talent Acquisition Partner dedicated to search' },
      { tier: 'Interview', metric: 'First-Round Candidate Quality Acceptance', target: '≥ 75% Interviewed', escalation: 'Refined job description calibration call with hiring manager' },
      { tier: 'Replacement', metric: 'Free 90-Day Replacement Sourcing', target: '< 14 Days Notice', escalation: 'Immediate re-activation of sourcing pipeline' }
    ],
    complianceShield: [
      { regulation: 'Ministry of Labour & Employment Guidelines', standard: 'Private Placement Agency Regulations', coverage: 'Licensed placement services operating under fair recruitment practices' },
      { regulation: 'Digital Personal Data Protection Act 2023', standard: 'Candidate Consent & Resume Privacy', coverage: 'Candidate data collected and shared strictly with explicit written consent' },
      { regulation: 'Equal Opportunity & Non-Discrimination Policy', standard: 'Ethical Workplace Diversity Norms', coverage: 'Zero discrimination across gender, caste, religion, or age in screening processes' }
    ],
    faqs: [
      { question: 'What executive and technical roles does OperateServices specialize in placing?', answer: 'OperateServices specializes in mid-to-senior leadership roles in manufacturing, logistics, facility management, HSE safety leadership, corporate administration, and industrial plant engineering.' },
      { question: 'What is your placement replacement guarantee period?', answer: 'OperateServices provides a comprehensive 90-day free replacement guarantee. If a placed candidate leaves or is separated within 90 days, we provide a qualified replacement at no extra charge.' },
      { question: 'How does OperateServices conduct background verification on candidates?', answer: 'We conduct a stringent 3-point check: educational certificate verification with universities, EPFO PF deposit history checks to prove authentic employment, and telephonic reference checks with past managers.' },
      { question: 'What is your commercial fee structure for permanent placement services?', answer: 'Our standard commercial success fee ranges from 8.33% to 12.5% of the candidate\'s Annual Gross Cost to Company (CTC), payable only upon successful onboarding of the selected candidate.' },
      { question: 'Can OperateServices manage bulk recruitment drives for new facility rollouts?', answer: 'Yes. OperateServices organizes turnkey campus and open recruitment drives, handling candidate screening, skill assessments, initial interviews, and onboarding logistics for 100+ positions simultaneously.' }
    ]
  },

  // 16. Payroll Management
  'payroll-management': {
    slug: 'payroll-management',
    operationalScope: [
      'End-to-end outsourced payroll processing for contract and corporate personnel.',
      'Monthly gross-to-net salary computation, overtime calculations, and statutory deductions.',
      'Generation of EPFO ECR files, ESIC monthly contribution challans, and Professional Tax filings.',
      'Generation of digitally signed Form-16, annual leave encashment calculations, and full & final (F&F) settlements.'
    ],
    trainingStandards: {
      title: 'Certified Statutory Payroll & Labor Compliance Specialist',
      hours: '100 Hours Advanced Labor Law & Tax Computation',
      certification: 'Certified Payroll Professional (CPP) & Labor Law Compliance Expert',
      modules: [
        'EPFO unified portal rules, UAN seeding, and Section 7A inquiry avoidance.',
        'State-wise minimum wage gazette notifications, VDA updates, and wage structuring.',
        'Income Tax TDS deductions (Section 192), new vs old tax regime calculations.',
        'Full and final settlement statutory timelines (Gratuity, Leave Encashment, Notice Pay).'
      ]
    },
    gearAndTechnology: [
      'Cloud-based enterprise HRMS and payroll computation software with automated tax algorithms',
      'Direct bank API integration for automated bulk NEFT salary disbursements',
      'Employee self-service portal and mobile app for instant pay slip downloads and tax declarations',
      'Automated statutory compliance reconciliation dashboard with discrepancy flagging'
    ],
    sops: [
      {
        code: 'SOP-PAY-01',
        title: 'Monthly Payroll Cut-Off & 3-Tier Audit Protocol',
        objective: '100% calculation accuracy with zero salary credit delays.',
        protocol: 'Attendance data locks on 25th; Junior Payroll Specialist runs gross-to-net calculations on 28th; Senior Compliance Officer audits statutory deduction formulas on 30th; CFO signs off for 1st-day bank transfer.'
      },
      {
        code: 'SOP-PAY-02',
        title: 'Statutory ECR Filing & Bank Challan Clearance',
        objective: 'Timely remittance of PF and ESI contributions on or before the 15th of every month.',
        protocol: 'Payroll team uploads ECR to EPFO and ESIC portals by the 10th of every month, initiates online bank RTGS clearance, archives verifiable TRRN receipts, and distributes compliance packs to clients.'
      }
    ],
    slaMatrix: [
      { tier: 'Disbursement', metric: 'Salary Credit to Employee Bank Accounts', target: 'By 7th of Every Month', escalation: 'Guaranteed liquidity buffer preventing any payroll delay' },
      { tier: 'Accuracy', metric: 'Payroll Calculation Error Rate', target: '< 0.05%', escalation: 'Instant supplemental payroll adjustment within 24 hours' },
      { tier: 'Compliance', metric: 'EPFO & ESIC Challan Deposit', target: 'By 12th (Before 15th)', escalation: 'Zero statutory penalty guarantee' }
    ],
    complianceShield: [
      { regulation: 'Employees\' Provident Funds & Miscellaneous Provisions Act 1952', standard: 'EPF ECR & TRRN Compliance', coverage: '100% statutory employer/employee deposit matching actual deployed attendance' },
      { regulation: 'Employees\' State Insurance Act 1948', standard: 'ESIC Contribution Compliance', coverage: 'Timely payment shielding clients from recovery orders and penal damages' },
      { regulation: 'Payment of Wages Act 1936', standard: 'Statutory Wage Disbursement Timeline', coverage: 'Wages credited into worker bank accounts strictly on or before 7th/10th' },
      { regulation: 'Payment of Gratuity Act 1972', standard: 'Statutory Gratuity Provisioning', coverage: 'Accurate 15-day per year gratuity provisioning and prompt settlement upon separation' }
    ],
    faqs: [
      { question: 'How does OperateServices ensure 100% error-free payroll processing?', answer: 'We employ a robust 3-tier audit protocol: attendance cross-verification, automated rule-based calculation, and a final manual review by a Senior Statutory Compliance Officer before salary disbursement.' },
      { question: 'How do you handle revisions in State Minimum Wages and VDA notifications?', answer: 'Our legal compliance desk monitors State Labour Department gazettes daily. When a Variable Dearness Allowance (VDA) or minimum wage notification is published, our payroll engine updates wage structures immediately.' },
      { question: 'What proof of statutory compliance is provided to client audit teams?', answer: 'With every monthly invoice, we provide an authenticated compliance docket including the EPFO ECR with bank TRRN receipt, ESIC payment receipt, and bank transaction confirmation sheets.' },
      { question: 'Can employees view and download their monthly pay slips online?', answer: 'Yes. Every employee receives access to the OperateServices Employee Self-Service mobile app and portal to download password-protected monthly pay slips, view PF balances, and track leave.' },
      { question: 'What is your timeline for processing Full & Final (F&F) settlements?', answer: 'OperateServices processes complete Full & Final settlements—including earned leave encashment, pending wages, and statutory gratuity calculations—within 30 days of employee separation.' }
    ]
  },

  // 17. Horticulture
  'horticulture': {
    slug: 'horticulture',
    operationalScope: [
      'Comprehensive landscape design, development, and ongoing grounds keeping for corporate parks, hospitals, and campuses.',
      'Lawn mowing, edging, aeration, organic fertilization, and seasonal top-dressing.',
      'Indoor plant supply, bi-weekly rotation, foliage polishing, and hydro-culture maintenance.',
      'Tree pruning, hedge trimming, weed suppression, and computerized drip/sprinkler irrigation maintenance.'
    ],
    trainingStandards: {
      title: 'Certified Commercial Horticulturist & Grounds Keeper',
      hours: '80 Hours Agronomy & Landscape Training',
      certification: 'Certified Landscape Professional & Organic Soil Management Specialist',
      modules: [
        'Soil pH testing, N-P-K mineral balancing, and organic vermicompost enrichment.',
        'Native species propagation, drought-tolerant xeriscaping, and seasonal flowerbed planning.',
        'Mechanized lawnmower, motorized brush-cutter, and high-reach hedge trimmer safe operation.',
        'Eco-friendly botanical pest control, neem oil formulation, and biological weed suppression.'
      ]
    },
    gearAndTechnology: [
      'Heavy-duty self-propelled commercial rotary lawnmowers with grass mulching bags',
      'Motorized high-torque brush-cutters and pole-mounted articulating hedge trimmers',
      'Automated timer-controlled drip irrigation systems with soil moisture sensors',
      'Organic vermicompost, bone-meal fertilizers, and cold-pressed neem-based bio-pesticides',
      'Complete operator PPE: eye protection visors, vibration-dampening gloves, steel-toe boots'
    ],
    sops: [
      {
        code: 'SOP-HORT-01',
        title: 'Weekly Lawn Aeration, Mowing & Edging',
        objective: 'Maintain lush, deep-green, carpet-like turf across corporate grounds.',
        protocol: 'Gardener mows grass to 2.5-inch height in alternating directional patterns, edges borders along pavement lines, rakes clippings into organic compost bins, and irrigates within 30 minutes.'
      },
      {
        code: 'SOP-HORT-02',
        title: 'Indoor Executive Plant Health & Rotation Protocol',
        objective: 'Ensure office plants maintain vibrant foliage without leaf yellowing or dust buildup.',
        protocol: 'Horticulturist inspects indoor plants twice weekly, checks soil moisture with probe, wipes leaves with organic foliar shine, and rotates indoor pots to the rooftop nursery every 21 days for sunlight recharge.'
      }
    ],
    slaMatrix: [
      { tier: 'Lawn Health', metric: 'Turf Greenery & Weed-Free Index', target: '≥ 95% Coverage', escalation: 'Aeration and organic nitrogen top-dressing applied within 48 hours' },
      { tier: 'Indoor Plants', metric: 'Unhealthy Indoor Plant Replacement', target: '< 24 Hours', escalation: 'Fresh nursery-acclimatized pot delivered immediately' },
      { tier: 'Irrigation', metric: 'Sprinkler / Drip Line Leak Repair', target: '< 4 Hours', escalation: 'Irrigation technician dispatched to prevent water wastage' }
    ],
    complianceShield: [
      { regulation: 'Green Building Rating System (IGBC / LEED)', standard: 'Water-Efficient Landscaping Standards', coverage: 'Landscapes designed with native flora and drip systems maximizing LEED water credits' },
      { regulation: 'Municipal Solid Waste Management Rules', standard: '100% On-Site Organic Composting', coverage: 'Garden green waste mulched and converted to organic compost on campus' },
      { regulation: 'Minimum Wages Act (Agricultural / Horticulture)', standard: 'Statutory Wage & Welfare Adherence', coverage: 'Full statutory wage compliance with EPF and ESIC coverage for all gardeners' }
    ],
    faqs: [
      { question: 'Does OperateServices handle both outdoor campus landscaping and indoor office plants?', answer: 'Yes. OperateServices provides end-to-end green solutions: outdoor lawn development, manicured hedges, tree arboriculture, and curated indoor potted plants with scheduled nursery rotation.' },
      { question: 'How do you keep indoor potted plants healthy in air-conditioned offices?', answer: 'We maintain dedicated acclimatization nurseries. Indoor plants are inspected twice weekly, wiped for dust, treated with organic nutrients, and rotated back to the nursery every 2 to 3 weeks for sunlight recovery.' },
      { question: 'Can OperateServices design water-efficient xeriscaping to earn IGBC or LEED green credits?', answer: 'Yes. Our landscape architects design eco-friendly green spaces using drought-tolerant native plants, organic mulching, and smart drip irrigation systems that reduce water consumption by up to 40%.' },
      { question: 'What mechanized equipment does OperateServices provide for grounds maintenance?', answer: 'We provide commercial motorized lawnmowers, hedge trimmers, brush-cutters, soil tillers, high-reach pole pruners, and leaf blowers to maintain expansive campuses efficiently.' },
      { question: 'Do you use chemical pesticides or organic fertilizers?', answer: 'OperateServices prioritizes environmental sustainability. We use organic vermicompost, bone meal, and natural neem-based bio-pesticides that are 100% safe for pets, birds, and corporate employees.' }
    ]
  },
  // 18. Warehouse Manpower Supply
  'warehouse-manpower-supply': {
    slug: 'warehouse-manpower-supply',
    operationalScope: [
      'High-volume container unloading, destuffing, palletization, and staging across multi-dock warehouse facilities.',
      'RF-gun handheld barcode scanning, pick-and-pack fulfillment, order consolidation, and dispatch carton sealing.',
      'Licensed Material Handling Equipment (MHE) operation: counterbalanced forklifts, reach trucks, and battery electric stackers.',
      'Inventory cycle counting, SKU bin allocation, damages segregation, and returns processing (RTV/RTO).',
      'Dynamic shift roster management with mandatory 1/6th reliever formula ensuring 24/7 continuous operations without overtime fatigue.',
      'Daily gatepass reconciliation, weighbridge slips matching, and zero-loss dispatch audit trails.'
    ],
    trainingStandards: {
      title: 'National Logistics Skills Council (LSC) & Safety Protocol',
      hours: '40 Hours Pre-Deployment & MHE Certification',
      certification: 'Certified Logistics Associate (CLA) & MHE Operator',
      modules: [
        'Ergonomic Lifting & Back Injury Prevention',
        'WMS Barcode Scanning & RF Gun Protocols',
        'Hazardous Chemical & Spill Containment',
        'Fire Evacuation & Emergency Dock Shut-off'
      ]
    },
    gearAndTechnology: [
      'High-visibility fluorescent reflective vests (Class 2/3 compliant)',
      'Steel-toe puncture-resistant puncture-proof safety shoes (IS 15298)',
      'Cut-resistant nitrile work gloves for carton handling and box cutter operation',
      'Safety bump caps and industrial protective eye goggles'
    ],
    sops: [
      {
        code: 'SOP-LOG-01',
        title: 'Inbound Container Destuffing & Pallet Integrity Verification',
        objective: 'Safely unload 20ft/40ft containers within SLA without product damages.',
        protocol: 'Unloading team inspects container seal, photographs door seals, verifies container floor integrity, destuffs cartons in interlocking tier patterns onto Euro/ISO wooden pallets, stretch-wraps with 23-micron film, and logs pallet barcode into WMS before staging.'
      },
      {
        code: 'SOP-LOG-02',
        title: 'RF-Scan Order Picking & Damage-Zero Packing Flow',
        objective: 'Achieve 99.85%+ pick accuracy with zero mis-shipments.',
        protocol: 'Picker receives pick-list on RF gun, follows optimal serpentine bin travel route, scans bin barcode then item barcode, places items into color-coded tote, passes tote to packing station where packer conducts secondary barcode verification, inserts bubble cushion, and seals with tamper-evident tape.'
      }
    ],
    slaMatrix: [
      { tier: 'Inbound Turnaround', metric: '40ft High-Cube Unloading Time', target: '< 120 Minutes', escalation: 'Additional 4-man helper squad mobilized to dock immediately' },
      { tier: 'Pick Accuracy', metric: 'Order Dispatch Accuracy', target: '≥ 99.85%', escalation: 'Secondary verification station activated for offending SKU line' },
      { tier: 'Shift Attendance', metric: 'Rostered Manpower Fill Rate', target: '≥ 98.5%', escalation: 'Staged bench relievers deployed from local corridor reserve' }
    ],
    complianceShield: [
      { regulation: 'Contract Labour (Regulation & Abolition) Act 1970', standard: 'Form V Certificate & Principal Employer Shield', coverage: 'OperateServices holds valid central & state labour licenses with zero co-employment exposure' },
      { regulation: 'Employees Provident Fund & MP Act 1952', standard: '100% Statutory ECR Deposit by 15th', coverage: 'EPF challans and employee-wise UAN contribution sheets provided monthly' },
      { regulation: 'Employees State Insurance (ESIC) Act 1948', standard: 'Day-1 Biometric Pehchan Medical Cover', coverage: 'Complete medical cover and accidental insurance protecting workers and principal employer' }
    ],
    faqs: [
      { question: 'Does OperateServices supply licensed forklift and reach truck operators?', answer: 'Yes. All OperateServices MHE (Material Handling Equipment) operators possess valid transport authority licenses, heavy equipment endorsements, and undergo practical maneuvering assessments before deployment at customer sites.' },
      { question: 'How quickly can OperateServices scale up manpower during festive surge seasons?', answer: 'We maintain regional talent benches in key logistics corridors (Dankuni, Uluberia, Bhiwandi, Bilaspur). For Diwali, Big Billion Days, and seasonal spikes, we can scale operations from 50 to 500+ workers within 48 to 72 hours.' },
      { question: 'How do you prevent shrinkage and material pilferage in high-value warehouses?', answer: 'We integrate strict supervisory controls with logistics manpower: numbered dock manifests, RFID/barcode scanning checkpoints, bay supervisor tallies, and dual-signoff dispatch reconciliations.' },
      { question: 'Who is responsible for workplace injuries or accidents during material handling?', answer: 'OperateServices is the direct employer of record. All workers are covered under ESIC and comprehensive Group Personal Accident Insurance from Day 1, indemnifying the client from all workmen compensation claims.' },
      { question: 'What is the 1/6th reliever formula and why is it mandatory?', answer: 'Under Indian Labour Laws, every worker deployed in continuous 24/7 or 6-day operations is legally entitled to one paid day of rest per week. OperateServices incorporates a 1/6th (16.67%) trained reliever ratio into all commercial rate cards to guarantee 100% station attendance without illegal overtime.' }
    ]
  },
  // 19. Industrial Factory Workers
  'industrial-factory-workers': {
    slug: 'industrial-factory-workers',
    operationalScope: [
      'Certified machine operations for CNC routers, edge banding machines, panel saws, shearing presses, and lathe machines.',
      'Conveyor assembly line production, component sub-assembly, quality checking, and finished goods crating.',
      'Industrial helper operations: sheet metal loading, raw material conveying, furnace charging, and swarf clearing.',
      'Preventive machinery cleaning, lubrication, oil top-ups, and 5S workplace housekeeping.',
      'Strict adherence to industrial health and safety protocols including Lockout/Tagout (LOTO) and personal protective equipment.',
      'Production logging, batch tracking, job card sign-offs, and shift handover reports.'
    ],
    trainingStandards: {
      title: 'Directorate of Industrial Safety & Health (DISH) Certified Standard',
      hours: '48 Hours Industrial Safety & Machine Handling',
      certification: 'Certified Production Associate (CPA)',
      modules: [
        'Industrial Machinery Hazards & Emergency Trip Wires',
        'Lockout / Tagout (LOTO) Procedures',
        'Shopfloor 5S Discipline & Waste Minimization',
        'First Aid, Chemical Burns & Fire Safety'
      ]
    },
    gearAndTechnology: [
      'Heavy-duty leather palm gloves, heat-resistant welding aprons, and Kevlar cut-resistant arm sleeves',
      'High-impact polycarbonate safety glasses with side shields (ANSI Z87.1)',
      'Industrial hard hats with chin straps (IS 2925) and ear muffs (SNR 28dB)',
      'Steel-toe heat and oil-resistant industrial work boots'
    ],
    sops: [
      {
        code: 'SOP-MFG-01',
        title: 'Machine Pre-Start Inspection & Emergency Stop Calibration',
        objective: 'Verify machine safety interlocks and emergency stops are functioning before energizing motors.',
        protocol: 'Operator conducts physical check of safety curtains, checks lubricating oil levels, tests red mushroom emergency-stop button, verifies dust extraction ducts are clear, and logs machine readiness in daily shopfloor logbook before initiating production run.'
      },
      {
        code: 'SOP-MFG-02',
        title: 'Shopfloor Shift Handover & Production Tally Protocol',
        objective: 'Ensure zero-defect continuation and transparent piece-rate / batch output recording.',
        protocol: 'Outgoing machine operator completes current batch cycle, cleans scrap and wood dust/swarf from bed, tallies finished parts against job card, briefs incoming operator on tooling wear or temperature irregularities, and both sign the shift logbook.'
      }
    ],
    slaMatrix: [
      { tier: 'Line Uptime', metric: 'Operator-Induced Line Downtime', target: '< 0.1%', escalation: 'Relief technician mobilized immediately; retraining mandated' },
      { tier: 'Quality Defect', metric: 'Parts Rejected Due to Operator Error', target: '< 0.25%', escalation: 'Machine calibration audit conducted with client plant manager' },
      { tier: 'Station Attendance', metric: 'Shift Roster Punctuality & Fill', target: '≥ 99.0%', escalation: 'On-site floor marshall deploys staged standby operator' }
    ],
    complianceShield: [
      { regulation: 'The Factories Act 1948', standard: 'Certified Work Hours & Safety Committees', coverage: 'Strict adherence to 48-hour weekly caps, double overtime under Sec 59, and mandatory safety gear' },
      { regulation: 'Form 35 Medical Fitness Certificate', standard: 'Pre-Employment Medical & Vision Examination', coverage: 'Every worker certified fit by a registered factory certifying surgeon before floor entry' },
      { regulation: 'Contract Labour (CLRA) Act 1970', standard: 'Principal Employer Indemnification', coverage: 'Complete statutory PF, ESIC, and minimum wage documentation furnished before billing' }
    ],
    faqs: [
      { question: 'What technical machine operators does OperateServices supply?', answer: 'OperateServices supplies experienced operators for CNC routers, multi-boring units, edge banding machinery, cold presses, beam saws, lathe machines, milling equipment, and industrial packaging conveyors.' },
      { question: 'How does OperateServices handle statutory compliance for factory contract workers?', answer: 'We maintain 100% digital records of attendance, wage registers (Form B/C), EPF and ESIC challans. We submit a comprehensive Monthly Compliance Dossier to your HR before billing so your company is 100% audit-proof.' },
      { question: 'Are workers medically certified before being posted in manufacturing environments?', answer: 'Yes. In accordance with the Factories Act, all deployed industrial workers undergo vision screening, audiometric testing, and general physical fitness examinations with certified medical documentation.' },
      { question: 'How does OperateServices ensure productivity on assembly lines?', answer: 'We deploy dedicated On-Site Floor Marshalls who monitor hourly production counts, manage line balance, coordinate with plant engineers, and manage worker rotations to eliminate fatigue.' },
      { question: 'Can OperateServices provide complete on-site floor supervision?', answer: 'Yes. For facilities deploying 20+ workers, OperateServices embeds dedicated shift supervisors and floor marshalls at zero extra cost to handle muster rolls, grievance redressal, and safety enforcement.' }
    ]
  },

  // 20. Loading & Unloading Labour (Hamali / Mutia)
  'loading-unloading-labour': {
    slug: 'loading-unloading-labour',
    operationalScope: [
      '20ft and 40ft container stuffing, destuffing, dock bay leveling, and palletization.',
      'Bulk truck & railway rake loading/unloading (Hamali / Mutia mazdoor gangs) across warehouses and godowns.',
      'Cold storage insulated sub-zero loading, crate sorting, and reefer truck turnarounds.',
      'Manual and hydraulic pallet-jack horizontal material movement across warehouse staging bays.',
      'Bagged commodity stacking (rice, pulses, cement, fertilizer, polymers) in interlocking safety patterns.',
      'Scrap clearing, damaged carton repacking, and dock housekeeping support.'
    ],
    trainingStandards: {
      title: 'Manual Material Handling & Ergonomic Safety Certification',
      hours: '24 Hours Dock Safety & Anti-Shrinkage Drill',
      certification: 'OperateServices Certified Logistics Loader (CLL)',
      modules: [
        'Safe ergonomic lifting techniques preventing spinal & crush injuries',
        'Container door unsealing, wheel-chocking, and forklift blind-spot protocols',
        'SKU stacking stability, fragile cargo handling, and zero-pilferage dress code',
        'Fire hydrant clearance & dock emergency assembly procedures'
      ]
    },
    gearAndTechnology: [
      'IS 15298 Steel-toe, anti-skid warehouse safety boots',
      'Lumbar back-support belts, padded shoulder pads, and high-grip cut-resistant gloves',
      'Class-2 high-visibility fluorescent vests with pocketless uniform design',
      'Heavy-duty hydraulic hand pallet trucks (2.5T) and hand sack trolleys'
    ],
    sops: [
      {
        code: 'SOP-HAM-01',
        title: 'Container Arrival Chocking & Seal Audit',
        objective: 'Ensure zero rollaway accidents and dispute-free damage logging prior to unloading.',
        protocol: 'Gang mukaddam verifies container bolt seal serial against manifest, places rubber wheel chocks, locks dock leveler lip, photographs freight condition, and opens bays under supervisor clearance.'
      },
      {
        code: 'SOP-HAM-02',
        title: 'Bay Turnaround Count & Tally Sheet Reconciliation',
        objective: 'Maintain 100% carton/sack count parity between transport lorry challan and warehouse bin receipt.',
        protocol: 'Loaders segregate damaged vs intact units on staging pallets; supervisor signs tally sheet jointly with driver and client dock executive prior to release.'
      }
    ],
    slaMatrix: [
      { tier: 'Critical', metric: '20ft / 40ft Container Destuffing SLA', target: '≤ 90 Mins / ≤ 150 Mins', escalation: 'Deploy standby 4-man reserve loading gang to expedite dock release' },
      { tier: 'High', metric: 'Daily Shift Gang Fill Rate', target: '≥ 99.0%', escalation: 'Corridor reserve relievers mobilized from Dankuni / Howrah hub' },
      { tier: 'Standard', metric: 'Handling Damage Incidence Rate', target: '< 0.1%', escalation: 'Root-cause supervisor briefing and carton slinging retraining' }
    ],
    complianceShield: [
      { regulation: 'Contract Labour (R&A) Act 1970', standard: 'CLRA Form-V Principal Employer Insulation', coverage: 'OperateServices acts as legal contractor-on-record eliminating piece-rate middleman exposure' },
      { regulation: 'ESIC & EPFO Compliance', standard: 'Day-1 Accident Cover + 13% EPF Deposit', coverage: 'Immediate cashless medical protection against lifting or dock accidents' },
      { regulation: 'WB Minimum Wages Act', standard: 'Zone A (₹10,558) / Zone B (₹9,760) Baseline', coverage: '100% NEFT bank salary disbursement ensuring zero cash contractor disputes' }
    ],
    faqs: [
      { question: 'Can OperateServices provide Hamali / loading gangs on tonnage contracts vs fixed monthly headcount?', answer: 'Yes. We support both fixed shift rosters (for consistent warehouse throughput) and rate-per-tonne / rate-per-container SLAs backed by statutory PF/ESIC worker rolls.' },
      { question: 'How fast can you deploy extra loaders during festive or harvest surges in West Bengal?', answer: 'Backed by staging benches across Dankuni, Dhulagarh, Burrabazar, Haldia, and Siliguri, OperateServices scales from 10 to 150+ loaders within 24–48 hours.' }
    ]
  },

  // 21. Industrial Electrician Contractors
  'industrial-electrician-contractors': {
    slug: 'industrial-electrician-contractors',
    operationalScope: [
      '24x7 shift operation and preventive maintenance of HT (11kV/33kV) & LT switchgear, VCB, ACB, and PCC/MCC panels.',
      'Diesel Generator (DG Set) shift operation, AMF synchronizing, diesel dip logging, and battery health checks.',
      '3-phase industrial wiring, starter/VFD troubleshooting, earthing resistance testing, and motor continuity checks.',
      'Transformer oil BDV monitoring, silica gel replacement, and APFC capacitor bank power-factor upkeep.',
      'Commercial floor distribution board maintenance, emergency UPS changeover, and LED high-bay upkeep.'
    ],
    trainingStandards: {
      title: 'WB Electrical Licensing & CEA Safety Protocol',
      hours: '36 Hours HT/LT Isolation & LOTO Certification',
      certification: 'Licensed Wireman Permit (WBELB) / ITI Electrical',
      modules: [
        'Lockout / Tagout (LOTO) Isolation & Permit-to-Work (PTW) Execution',
        'IR Thermography Hotspot Analysis & Transformer Maintenance',
        'Electric Shock Resuscitation, CPR & Class-C Fire Extinguishing',
        '3-Phase Induction Motor, Star-Delta Starter & VFD Diagnostics'
      ]
    },
    gearAndTechnology: [
      'True-RMS Digital Clamp Meters, Multimeters & Phase Sequence Indicators',
      '11kV Rated Insulated Safety Gloves, Arc-Flash Face Shields & Dielectric Boots',
      'Authorized Personal LOTO Padlocks, Voltage Detectors & Insulated Screwdriver Sets',
      'Access to Earth Resistance Testers & 1000V/5000V Insulation Meggers'
    ],
    sops: [
      {
        code: 'SOP-ELC-01',
        title: 'Energized Panel Lockout/Tagout (LOTO) Procedure',
        objective: 'Zero arc-flash or electrocution incidents during maintenance shutdowns.',
        protocol: 'Electrician confirms isolation command from Plant Engineer, trips breaker, racks out breaker/withdraws fuses, tests zero voltage with live tester, attaches personal padlock & Danger Tag before touching busbars.'
      },
      {
        code: 'SOP-ELC-02',
        title: 'Hourly HT/LT Load, Power Factor & DG Readiness Check',
        objective: 'Maintain power factor ≥ 0.98 avoiding WBSEDCL/CESC penalty surcharges.',
        protocol: 'Shift electrician logs incoming kV, load amps per phase, transformer winding temp, capacitor step health, and DG battery trickle charge every 2 hours.'
      }
    ],
    slaMatrix: [
      { tier: 'Critical', metric: 'Breaker Trip / Power Outage Response', target: '< 10 Minutes', escalation: 'Site Engineer & Licensed Electrical Supervisor immediate callout' },
      { tier: 'High', metric: 'Monthly Power Factor Target', target: '≥ 0.98 Lagging', escalation: 'APFC relay & capacitor stage rectification within 4 hours' },
      { tier: 'Standard', metric: 'Preventive Panel Cleaning & Torque Audit', target: '100% Monthly', escalation: 'Thermal imaging report audited by Technical Lead' }
    ],
    complianceShield: [
      { regulation: 'Central Electricity Authority (CEA) Regs', standard: 'Rule 3 / Licensed Workmen Mandate', coverage: 'Verified Wireman Permit and ITI trade credentials kept on site dossier' },
      { regulation: 'WB Minimum Wages (Skilled)', standard: 'Zone A (₹12,777) / Zone B (₹11,807)', coverage: 'Full 13% EPF, ESIC, and statutory overtime compliance' }
    ],
    faqs: [
      { question: 'Do OperateServices electricians carry valid West Bengal Wireman Permits?', answer: 'Yes. All technicians assigned to 3-phase industrial panels, transformers, and commercial HT/LT rooms carry verified ITI credentials and state Electrical Licensing Board Wireman/Supervisor permits.' },
      { question: 'Can OperateServices provide round-the-clock DG set operators alongside plant electricians?', answer: 'Yes. We maintain 3-shift continuous 24x7 technical rosters ensuring one reliever technician for every 6 shift positions.' }
    ]
  },

  // 22. Commercial Plumbing Contractors
  'commercial-plumbing-contractors': {
    slug: 'commercial-plumbing-contractors',
    operationalScope: [
      'Preventive and breakdown maintenance of MS, GI, CPVC, UPVC & HDPE utility and chilled-water pipelines.',
      '24x7 shift operation of Sewage Treatment Plants (STP), Effluent Treatment Plants (ETP), and Water Treatment Plants (WTP).',
      'Booster pumps, hydro-pneumatic systems, RO skids, and wet-riser fire-hydrant line pressure maintenance.',
      'Commercial restroom flush-valves, sensor taps, grease traps, and rainwater harvesting drain clearance.',
      'Raw/treated water TDS, pH, residual chlorine, and daily WBPCB parameter logbook maintenance.'
    ],
    trainingStandards: {
      title: 'Industrial Pipe Fitting & STP/ETP Safety Training',
      hours: '24 Hours Confined-Space & Utility Compliance',
      certification: 'Certified Utility Plumber / ITI Pipe Fitter',
      modules: [
        'STP MBBR/SBR Aeration, Sludge Dewatering & Dosing Calculations',
        'Confined-Space Sump Entry Gas Testing & Retrieval Safety',
        'CPVC Solvent Welding, Flange Bolting & Pressure Valve Sealing',
        'Hydro-pneumatic Variable Speed Pump Troubleshooting'
      ]
    },
    gearAndTechnology: [
      'Motorized rotary drain-cleaning auger snakes & hydro-jetter wands',
      'Heavy-duty pipe wrenches, die threading stocks, and CPVC fusion tools',
      'Digital pH/TDS meters, chlorine test kits & gland-packing pullers',
      'Waterproof gumboots, rubber utility gloves & tripods for sump access'
    ],
    sops: [
      {
        code: 'SOP-PLM-01',
        title: 'STP / ETP Daily Parameter & Chemical Dosing Log',
        objective: 'Ensure 100% treated water compliance for West Bengal Pollution Control Board audits.',
        protocol: 'Operator records raw sewage inflow, aeration blower amps, MLSS settleability, polymer dosing rate, and final discharge pH/TSS twice per shift.'
      }
    ],
    slaMatrix: [
      { tier: 'Critical', metric: 'Burst Pipeline / Main Pump Fault Isolation', target: '< 15 Minutes', escalation: 'Emergency valve shutoff and standby utility crew dispatch' },
      { tier: 'High', metric: 'STP Treated Effluent Clarity & Odor Control', target: '100% WBPCB Spec', escalation: 'Blower calibration & bio-culture dosage shock treatment' }
    ],
    complianceShield: [
      { regulation: 'WB Pollution Control Board & Factories Act', standard: 'Logbook & Confined-Space SOPs', coverage: 'Zero untreated overflow penalties; verified PPE for sump work' },
      { regulation: 'Statutory Labour Compliance', standard: 'Skilled Zone A/B Wages + EPF/ESIC', coverage: 'Full monthly ECR & ESIC transparency with Client Indemnity' }
    ],
    faqs: [
      { question: 'Can OperateServices staff operate factory ETPs/STPs on 3-shift contracts?', answer: 'Yes. We supply trained ETP/STP operators and industrial pipe fitters for tanneries (Bantala), chemical plants (Haldia), food parks (Sankrail), and IT towers (Sector V).' }
    ]
  },

  // 23. HVAC & AC Maintenance Staffing
  'hvac-ac-maintenance-staffing': {
    slug: 'hvac-ac-maintenance-staffing',
    operationalScope: [
      '24x7 operation of water-cooled and air-cooled screw/centrifugal chillers and cooling towers.',
      'Cold storage & pharma cleanroom refrigeration compressor, evaporator coil, and glycol loop maintenance.',
      'Preventive AMC of VRV/VRF central systems, ductable units, cassette ACs, and precision server-room PAC units.',
      'AHU filter sanitization, cooling tower descaling, chemical dosing, and belt alignment.',
      'BMS temperature logging, leak detection via nitrogen testing, brazing, and vacuum refrigerant charging.'
    ],
    trainingStandards: {
      title: 'Commercial HVACR & Cold-Chain Technician Standard',
      hours: '36 Hours Refrigeration & BMS Operations',
      certification: 'ITI RAC / Certified HVAC Shift Technician',
      modules: [
        'Screw Chiller Approach Temp & Oil Differential Diagnostics',
        'Cold Room Defrost Cycling & Ammonia/R404A Leak Safety',
        'Copper Pipe Brazing, Vacuum Pulling & Gauge Calibration',
        'Server Room Precision AC Humidity & Redundancy Balancing'
      ]
    },
    gearAndTechnology: [
      'Digital dual-pressure manifold gauges & high-CFM vacuum pumps',
      'Electronic halogen/refrigerant leak detectors & infrared thermometers',
      'Oxy-acetylene brazing rigs, tube benders & fin combs',
      'Insulated freezer gloves, cryo-goggles & clamp ammeters'
    ],
    sops: [
      {
        code: 'SOP-HVC-01',
        title: 'Two-Hourly Chiller / Cold-Chamber Telemetry Log',
        objective: 'Catch refrigerant drops or compressor high-head trips before stock or server heat damage occurs.',
        protocol: 'Technician logs suction/discharge pressures, evaporator temp, chilled water delta-T, condenser water approach, and compressor run amps continuously.'
      }
    ],
    slaMatrix: [
      { tier: 'Critical', metric: 'Cold Room / Server PAC Temperature Drift Response', target: '< 10 Minutes', escalation: 'Standby chiller changeover & emergency HVAC engineer mobilization' },
      { tier: 'High', metric: 'AHU Filter Cleaning & Coil Hygiene Adherence', target: '100% On Schedule', escalation: 'Facility Manager audit and automated maintenance alert' }
    ],
    complianceShield: [
      { regulation: 'FSSAI / WHO GDP Cold Chain Norms', standard: 'Zero-Gap Thermal Logbooks', coverage: 'Continuous shift coverage with 1/6th trained relief technicians' },
      { regulation: 'Skilled Technical Wage Mandate', standard: 'WB Zone A (₹12,777+) / EPF / ESIC', coverage: '100% statutory compliance on monthly payroll register' }
    ],
    faqs: [
      { question: 'Do you supply HVAC technicians for cold storages in Hooghly, Dhulagarh, and Siliguri?', answer: 'Yes. We provide dedicated 24x7 cold storage refrigeration operators and commercial VRF/chiller technicians across Greater Kolkata, Hooghly, Haldia, Durgapur, and North Bengal.' }
    ]
  },

  // 24. Carpentry, Painting & Civil Labour
  'carpentry-painting-civil-labour': {
    slug: 'carpentry-painting-civil-labour',
    operationalScope: [
      'Export-grade ISPM-15 wooden packing crate, heavy machinery skids, and pallet fabrication carpenters.',
      'Industrial epoxy self-leveling flooring, PU warehouse aisle marking, and anti-corrosion factory shed painting.',
      'Commercial office carpentry: modular workstations, hinges, hydraulic closers, glass door hardware & gypsum partitions.',
      'Industrial masonry, floor expansion joint filling, roof waterproofing, and tile/plaster civil repairs.',
      'Seasonal facility pre-monsoon drainage cleaning and civil upkeep workforces.'
    ],
    trainingStandards: {
      title: 'DISH Safe Scaffolding & Artisan Trade Induction',
      hours: '20 Hours Height Safety & Tool Safety',
      certification: 'Trade-Tested Industrial Artisan + PPE Certified',
      modules: [
        'Safe operation of high-speed circular saws, nailers & grinders',
        'Work-at-height full-body harness anchoring above 6 ft',
        'Epoxy resin mixing ratios & ventilated fume-mask discipline',
        'Heavy crate slinging points & wood moisture verification'
      ]
    },
    gearAndTechnology: [
      'Industrial pneumatic nail guns, mitre saws, planners & cordless drivers',
      'Airless epoxy sprayers, spiked rollers & concrete scarifying support',
      'IS-certified full-body height harnesses, hardhats & organic vapor masks',
      'Masonry chisels, diamond tile cutters & laser alignment levels'
    ],
    sops: [
      {
        code: 'SOP-CIV-01',
        title: 'Work-at-Height & Spray Coat Permit Inspection',
        objective: 'Guarantee zero falls or toxic fume inhalation during factory shed painting.',
        protocol: 'Supervisor checks scaffold outriggers/brakes, lifeline harness hook-in points, air ventilation blowers, and fire extinguishers prior to shift start.'
      }
    ],
    slaMatrix: [
      { tier: 'Critical', metric: 'Export Crate / Urgent Civil Repair SLA', target: 'Same-Day / 24 Hrs', escalation: 'Additional artisan helper deployed from urban reserve desk' },
      { tier: 'High', metric: 'Work-at-Height Safety Audit Score', target: '100% Pass Rate', escalation: 'Immediate work stoppage until harness compliance verified' }
    ],
    complianceShield: [
      { regulation: 'Building & Other Construction Workers / Factories Act', standard: 'Safety PPE & ESIC Cover', coverage: 'Complete workmen injury coverage from Hour 1 on-site' },
      { regulation: 'WB Minimum Wages Act', standard: 'Skilled Artisan vs Unskilled Helper Tiers', coverage: 'Audited EPF/ESIC & bank payment compliance' }
    ],
    faqs: [
      { question: 'Can OperateServices deploy seasonal epoxy painters or crate carpenters on 1-to-3 month project contracts?', answer: 'Yes. We support both year-round AMC maintenance artisans and short-term industrial shutdown/expansion crews under full CLRA payroll compliance.' }
    ]
  },

  // 25. Office Support, Peon & Pantry Staff
  'office-support-peon-pantry-staff': {
    slug: 'office-support-peon-pantry-staff',
    operationalScope: [
      'Trained corporate office boys, executive peons, document distribution runners, and banking messengers.',
      'Pantry boys and tea/coffee stewards managing vending machines, executive boardroom hospitality & crockery hygiene.',
      'Restroom sanitation attendants conducting 30-minute audit sweeps, soap/tissue refills & odor control.',
      'Scrap removal, cardboard baling support, confidential shredding helpers & waste segregation workers.',
      'Mailroom courier logging, stationery room inventory management & conference room AV/chair resetting.'
    ],
    trainingStandards: {
      title: 'Corporate Etiquette, Grooming & Pantry Hygiene Standard',
      hours: '24 Hours Soft-Skills & FSSAI Hygiene',
      certification: 'OperateServices Certified Corporate Support Steward',
      modules: [
        'Executive greeting, quiet corridor movement & boardroom serving etiquette',
        'Food-safe utensil sanitization, hairnet/glove & beverage temperature care',
        'Data & document confidentiality (NDA awareness in offices)',
        'Emergency office fire exit & waste sorting discipline'
      ]
    },
    gearAndTechnology: [
      'Smartly tailored corporate waistcoats/shirts, name badges & anti-slip shoes',
      'Food-grade disposable pantry gloves, aprons & color-coded bar cloths',
      'Digital/QR washroom audit sheets & microfiber replenishment carts',
      'Courier & dispatch tracking registers'
    ],
    sops: [
      {
        code: 'SOP-OFS-01',
        title: 'Boardroom & Executive Pantry Pre-Meeting Check',
        objective: 'Guarantee spotless meeting readiness 15 minutes prior to scheduled executive sessions.',
        protocol: 'Steward sanitizes conference table, aligns notebooks/pens, stocks chilled water bottles, tests beverage flask warmth, and stands ready near corridor zone.'
      }
    ],
    slaMatrix: [
      { tier: 'High', metric: 'Unplanned Absence Backup Replacement', target: '< 90 Minutes', escalation: 'City-hub mobile reliever dispatched from Salt Lake / CBD reserve' },
      { tier: 'Standard', metric: 'Grooming & Confidentiality Compliance', target: '100% Audit Score', escalation: 'Weekly Facility Coordinator surprise site check' }
    ],
    complianceShield: [
      { regulation: 'Police Character Verification', standard: '100% Pre-Deployment Clearance', coverage: 'Mandatory background & permanent address checks for key-holding office staff' },
      { regulation: 'WB Shops & Establishments Wages', standard: 'Zone A (₹10,558+) Full EPF/ESIC', coverage: 'Zero cash salary handling; monthly ECR & Form-B slips provided' }
    ],
    faqs: [
      { question: 'Are your office boys and pantry staff police verified before working in sensitive corporate offices?', answer: 'Yes. Every peon, pantry steward, and office runner undergoes mandatory Aadhaar KYC, police antecedent verification, and permanent home address validation prior to placement.' }
    ]
  },

  // 26. Commercial Shifting & Relocation Labour
  'commercial-shifting-relocation-labour': {
    slug: 'commercial-shifting-relocation-labour',
    operationalScope: [
      'Corporate office relocation: modular furniture dismantling, chair/desk wrapping & weekend tower-to-tower moving.',
      'IT infrastructure & server rack shifting helpers trained in anti-static cushioning, monitor crating & cable tagging.',
      'Heavy industrial machinery shifting: CNC routers, power presses, lathes & chillers moved via skates, jacks & slings.',
      'Warehouse selective pallet rack dismantling, bay nut-bolting shifting, and store inventory re-racking.',
      'After-hours Friday-night to Sunday-night bulk commercial relocations avoiding weekday business interruption.'
    ],
    trainingStandards: {
      title: 'Rigging Safety & Fragile IT Asset Handling Protocol',
      hours: '24 Hours Heavy Rigging & Packing Drill',
      certification: 'OperateServices Certified Relocation & Rigging Crew',
      modules: [
        'Low-center-of-gravity jacking, toe-lift skates & crowbar balancing',
        'Anti-static ESD bubble wrapping for IT racks & TFT displays',
        'Modular partition & acoustic panel hardware labeling',
        'Building freight-lift floor protection & corridor corner buffering'
      ]
    },
    gearAndTechnology: [
      'Heavy-duty machinery skates/rollers (10T–30T capacity) & hydraulic toe jacks',
      'Floor-safe PU-wheel platform dollies, pallet jacks & ratchet cargo belts',
      'ESD bubble rolls, edge protectors, corrugated sheets & stretch wrap tools',
      'Impact drivers, Allen key sets, laser tagging labels & steel-toe safety boots'
    ],
    sops: [
      {
        code: 'SOP-SHF-01',
        title: 'Pre-Move Asset Tagging & Origin-Destination Map',
        objective: 'Ensure every desk, server, and machine lands at the exact CAD zone without lost hardware.',
        protocol: 'Lead supervisor tags each unit with Floor-Wing-Seat barcode stickers, logs condition photos, bags screws/bolts into labeled zip pouches taped to frame, and reconciles inventory at destination.'
      }
    ],
    slaMatrix: [
      { tier: 'Critical', metric: 'Weekend IT Floor Cutover Deadline', target: '100% On-Time Monday 08:00 AM', escalation: 'Deploy double crew strength overnight Sunday to guarantee uptime' },
      { tier: 'High', metric: 'Damage-Free Transit Rate', target: '≥ 99.9%', escalation: 'Foam crating upgrades & dedicated corridor wall protection' }
    ],
    complianceShield: [
      { regulation: 'CLRA & ESIC Injury Coverage', standard: 'Full Trauma & Workmen Compensation Shield', coverage: 'Mandatory safety boots, heavy-lifting belts & ESIC active from Shift 1' },
      { regulation: 'Corporate NDA Compliance', standard: 'Supervised Closed-Container Handling', coverage: 'Zero unauthorized handling of confidential IT racks or financial filing cabinets' }
    ],
    faqs: [
      { question: 'Can OperateServices supply 30–80 trained moving & shifting helpers over a weekend in Salt Lake Sector V or New Town?', answer: 'Yes. We specialize in weekend/overnight corporate office shifting across Sector V, New Town, and Kolkata CBD, as well as plant machinery and warehouse rack shifting across Dankuni and Howrah.' }
    ]
  }
};

export function getEnterpriseServiceDetails(slug: string): EnterpriseServiceDetail | undefined {
  return ENTERPRISE_SERVICE_DETAILS[slug];
}
