export interface ACSIndustry {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  longDescription: string;
  icon: string;
  heroImage: string;
  relevantServices: string[]; // service slugs
  keyChallenges: string[];
  acsSolutions: string[];
  complianceRequirements: string[];
  caseStudy: {
    title: string;
    clientType: string;
    challenge: string;
    solution: string;
    result: string;
  };
  keywords: string[];
}

export const ACS_INDUSTRIES: ACSIndustry[] = [
  {
    slug: 'steel-rolling-mills',
    name: 'Integrated Steel Plants, Sponge Iron & Rolling Mills',
    shortName: 'Steel & Rolling Mills',
    tagline: '6G/MIG Welders, MW Fitters, Fabricators, Riggers & High-Heat Khalasi Gangs.',
    description:
      'Specialized furnace relining, rolling stand maintenance, continuous casting, and structural fabrication manpower for integrated steel and sponge iron plants.',
    longDescription:
      'Integrated steel plants, DRI sponge iron kilns, and automated rolling mills across Durgapur, Rourkela, Jamshedpur, Angul, and Raigarh require physically resilient, trade-tested mechanical teams. OperateServices supplies certified IBR/MIG/ARC welders, millwright fitters for rolling stand gearboxes, structural fabricators, SWL-certified riggers, and 50–100+ Khalasi crews with Form 35 medicals and full CLRA/ESIC compliance.',
    icon: '⚒️',
    heroImage: '/images/welding_sparks_industrial_1794749052787.webp',
    relevantServices: [
      'mig-tig-arc-welder-supply',
      'millwright-fitter-fabricator-supply',
      'khalasi-rigger-crew-supply',
      'plant-shutdown-turnaround-manpower',
      'industrial-safety-engineering-supervision',
      'industrial-factory-workers',
    ],
    keyChallenges: [
      'High-heat exposure around DRI kilns, induction furnaces, and bloom casters causing mid-shift attrition',
      'Tight annual turnaround (TAR) maintenance windows demanding zero delay on rolling mill bearing and gearbox alignment',
      'Radiography and dye-penetrant rejection risks when uncertified welders execute high-pressure piping joints',
      'Form 35 medical fitness and mandatory Aluminized/FR PPE enforcement across hot rolling zones',
    ],
    acsSolutions: [
      'Trade-tested 3G/4G/6G MIG, TIG, and ARC welders with <2% NDT rework track record',
      'Bundled Millwright Fitter, Erection Foreman, and 75-strong Khalasi & Rigger deployment squads',
      'Mandatory Form 35 medical screening, FR aprons, steel-toe heat boots & DISH safety supervision',
      '1/6th trained reliever pool maintaining continuous 24x7 three-shift furnace and rolling coverage',
    ],
    complianceRequirements: [
      'Factories Act 1948 (Hazardous Process & Hot Work Sections)',
      'Contract Labour (Regulation & Abolition) Act Form-VI State/Central License',
      'Factories Act OH&S & PTW Permit-to-Work (PTW) & Lockout/Tagout (LOTO) Adherence',
      '100% EPF, ESIC Pehchan & Bank Wage Disbursement by 7th of Month',
    ],
    caseStudy: {
      title: '232-Personnel Turnkey Deployment for Heavy Steel & Fabrication Works',
      clientType: 'Integrated Steel & Structural Fabrication Plant (Eastern India)',
      challenge:
        'Client faced acute bottleneck during simultaneous structural fabrication and rotary kiln/rolling shutdown works.',
      solution:
        'OperateServices deployed 226 workmen + 6 staff: 30 Welders, 4 MW Fitters, 15 Fitters, 3 Fabricators, 25 Riggers, 75 Khalasis, 5 Foremen, 11 Supervisors (Engineer/Diploma/Safety), 2 Electricians & 50 Helpers.',
      result: 'Completed fabrication and turnaround schedule 48 hours ahead of target with zero LTI incidents.',
    },
    keywords: [
      'steel plant manpower contractor India',
      'rolling mill khalasi rigger supplier Durgapur Rourkela',
      'sponge iron plant maintenance fitter contractor',
      'shutdown welding contractor steel industry',
    ],
  },
  {
    slug: 'thermal-captive-power',
    name: 'Thermal Power Plants & Captive Co-Generation Units',
    shortName: 'Thermal & Captive Power',
    tagline: 'IBR Pipe Welders, Turbine Millwright Fitters & Boiler Overhaul Crews.',
    description:
      'High-pressure boiler tube maintenance, steam turbine overhaul, ESP repair, and Coal Handling Plant (CHP) skilled manpower.',
    longDescription:
      'Subcritical and supercritical thermal generating stations as well as captive industrial power plants require precision trades during planned Annual Overhauls (AOH) and emergency boiler tube leakages. OperateServices mobilizes IBR-grade TIG/ARC welders, steam turbine MW fitters, HT industrial electricians, scaffolding riggers, and NEBOSH/DISH safety officers within 48 hours.',
    icon: '⚡',
    heroImage: '/images/hero_aerotek_workers_1794754110578.webp',
    relevantServices: [
      'mig-tig-arc-welder-supply',
      'millwright-fitter-fabricator-supply',
      'plant-shutdown-turnaround-manpower',
      'industrial-electrician-contractors',
      'industrial-safety-engineering-supervision',
      'mep-maintenance',
    ],
    keyChallenges: [
      'Confined-space safety and high-pressure steam line integrity during boiler water-wall tube replacements',
      'Sub-0.02mm shaft alignment tolerances during turbine bearing & ID/FD fan overhauls',
      'Strict Central CLRA, BOCW, and PSU/NTPC statutory compliance audits prior to gate-pass issuance',
      '24x7 back-to-back outage execution requiring rapid shift handovers and HT electrical LOTO',
    ],
    acsSolutions: [
      'Coupon-tested 6G IBR TIG+ARC welders specialized in carbon & alloy steel boiler tubes',
      'Dedicated Turbine & Pump Millwright Fitters experienced with dial-gauge & laser shaft alignment',
      'Pre-cleared digital KYC, police verification & Form 35 dossiers for immediate plant gate-pass clearance',
      'Licensed HT/LT industrial electricians and NEBOSH/DISH Safety Supervisors embedded per shift',
    ],
    complianceRequirements: [
      'Indian Boiler Regulations (IBR) Welder Qualification & ASME Sec IX Standards',
      'Central Labour Commissioner (RLC) CLRA License for Power Utilities',
      'CEA Electrical Safety Regulations & LOTO Energization Controls',
      '100% EPF, ESIC & Workmen Compensation Coverage from Shift 1',
    ],
    caseStudy: {
      title: '18-Day Boiler & CHP Annual Overhaul Mobilization',
      clientType: 'Captive 120 MW Thermal Power Station (Singrauli-Sonbhadra / Korba Corridor)',
      challenge:
        'Unscheduled tube leakage combined with CHP conveyor gear failure demanded 110 skilled technicians in 72 hours.',
      solution:
        'Mobilized 6G IBR welders, MW fitters, riggers, Khalasis, and 3 Diploma/Safety Supervisors under unified outage DPR monitoring.',
      result: 'Boiler hydrotest cleared on first inspection with 99.4% radiography pass rate.',
    },
    keywords: [
      'IBR boiler welder supply India',
      'power plant AOH shutdown manpower contractor',
      'turbine millwright fitter contractor',
      'thermal power station CHP maintenance crew',
    ],
  },
  {
    slug: 'refinery-petrochemical',
    name: 'Oil Refineries, Petrochemicals & Tank Terminals',
    shortName: 'Refinery & Petrochemical',
    tagline: 'SS/Alloy Pipe Welders, Exchanger Fitters & Hydrocarbon Shutdown Squads.',
    description:
      'Turnaround manpower for petrochemical complexes, Haldia/Paradip/Jamnagar refineries, storage tankages, and process piping.',
    longDescription:
      'Hydrocarbon refineries and chemical tank farms enforce the strictest OISD safety, Hot-Work Permit, and radiographic NDT standards in India. OperateServices provides coupon-tested SS 304/316/Duplex TIG+ARC pipe welders, pipe fitters capable of isometric drawing spooling, blind-flange turnaround crews, and HSE Safety Supervisors for refinery outages.',
    icon: '🛢️',
    heroImage: '/images/welding_sparks_industrial_1794749052787.webp',
    relevantServices: [
      'mig-tig-arc-welder-supply',
      'millwright-fitter-fabricator-supply',
      'plant-shutdown-turnaround-manpower',
      'khalasi-rigger-crew-supply',
      'industrial-safety-engineering-supervision',
      'high-rise-cleaning',
    ],
    keyChallenges: [
      'Zero-tolerance hydrocarbon OISD safety rules, spark containment, and H2S/confined-space watch',
      'Zero rework pressure during short refinery Turnaround & Inspection (T&I) windows',
      'Exotic stainless steel and chromium-molybdenum alloy welding requiring pure argon root purge',
      'Complex gate-pass vetting and biometric compliance audits at PSU & private refineries',
    ],
    acsSolutions: [
      'Exotic metal & SS TIG+ARC 6G pipe welders + Isometric Pipe Fitters pre-tested in workshop coupons',
      'Heavy Rigger & Khalasi gangs for heat-exchanger bundle pulling and catalyst handling',
      'Factories Act 1948 & OISD-aligned Safety Supervisors holding accredited DISH/NEBOSH credentials',
      'FR coveralls, gas monitors, and full statutory payroll dossiers submitted 48 hours pre-entry',
    ],
    complianceRequirements: [
      'OISD Hydrocarbon Safety & Hot-Work Permit Guidelines',
      'CLRA Act Form-VI Central/State Labour Licensing & BOCW Registration',
      'Form 35 Medicals (Audiometry, Vision & Spirometry Clearance)',
      'ASME B31.3 Process Piping Quality Adherence',
    ],
    caseStudy: {
      title: 'Zero-LTI Heat Exchanger & Tankage Piping Turnaround',
      clientType: 'Coastal Petrochemical & Tank Terminal Hub (Haldia / Paradip Belt)',
      challenge:
        'Scheduled T&I required 85 pipe welders, isometric fitters, and heavy riggers without a single radiography failure delay.',
      solution:
        'Deployed pre-qualified 6G SS/CS welders supervised by QA/QC Diploma Engineers and dedicated NEBOSH Safety Stewards.',
      result: 'Delivered 100% mechanical completion 36 hours ahead of flare-up schedule.',
    },
    keywords: [
      'refinery shutdown manpower contractor India',
      'SS 6G TIG pipe welder supply Haldia Jamnagar',
      'petrochemical isometric pipe fitter agency',
      'tank farm fabrication contractor India',
    ],
  },
  {
    slug: 'cement-kilns',
    name: 'Cement Plants, Clinker Kilns & Grinding Units',
    shortName: 'Cement & Kilns',
    tagline: 'Rotary Kiln Alignment MW Fitters, Hardfacing Welders & Ball Mill Gangs.',
    description:
      'Specialized manpower for clinker kiln maintenance, vertical roller mill (VRM) overhauls, ESP casing welding, and baghouse rigging.',
    longDescription:
      'Modern cement clinkerization units and grinding plants experience extreme abrasive wear across rotary kilns, preheater cyclones, VRM rollers, and clinker coolers. OperateServices provides wear-plate & hardfacing MIG/ARC welders, Kiln Millwright Fitters, Structural Fabricators, and high-headcount Khalasi crews across Chhattisgarh, Rajasthan, MP, and Odisha cement clusters.',
    icon: '🏭',
    heroImage: '/images/industry_construction_shipyard_1794754109302.webp',
    relevantServices: [
      'millwright-fitter-fabricator-supply',
      'mig-tig-arc-welder-supply',
      'khalasi-rigger-crew-supply',
      'plant-shutdown-turnaround-manpower',
      'loading-unloading-labour',
    ],
    keyChallenges: [
      'Kiln shutdown heat, heavy refractory & steel shell rigging, and dust suppression compliance',
      'Precision tyre, trunnion roller, and girth gear alignment by veteran Millwright Fitters',
      'Crusher & VRM liner hardfacing requiring sustained high-deposition flux-cored / MIG welding',
      'Managing dual-skilled maintenance gangs alongside 24x7 cement packing-plant dispatch loaders',
    ],
    acsSolutions: [
      'Specialized Kiln/VRM Millwright Fitters and hardfacing MIG/FCAW structural welders',
      'Heavy chain-pulley, tirfor & crane rigging Khalasi teams for ducting & silo erection',
      'Separate contract packing/loading Hamali squads ensuring uninterrupted rail/truck rake loading',
      'On-site Foreman & Safety Officer oversight with respiratory PPE enforcement',
    ],
    complianceRequirements: [
      'Factories Act Dusty Operation Respiratory & Medical Checkups (Form 35)',
      'CLRA Act Form-VI & State Minimum Wage Zone Compliance',
      'IS 13367 Crane & Heavy Rigging Standards for Preheater Tower Work',
      '100% EPF, ESIC & GST ITC Statutory Documentation',
    ],
    caseStudy: {
      title: 'Annual Kiln & Preheater Cyclone Shutdown Support',
      clientType: 'Multi-Million Tonne Integrated Cement Plant (Raipur-Baloda Bazar Belt)',
      challenge:
        'Rapid 14-day kiln stoppage required simultaneous girth-gear inspection, duct patching, and cyclone plate erection.',
      solution:
        'Mobilized 95 personnel including 18 hardfacing welders, 6 MW fitters, 25 fitters/fabricators, and 46 Khalasis/riggers.',
      result: 'Kiln light-up achieved on target date with zero confined-space or height-work incidents.',
    },
    keywords: [
      'cement plant kiln shutdown manpower',
      'VRM hardfacing welder contractor',
      'cement millwright fitter supply India',
      'cement plant packing loader contractor',
    ],
  },
  {
    slug: 'aluminium-non-ferrous',
    name: 'Aluminium Smelters, Potlines & Non-Ferrous Plants',
    shortName: 'Aluminium & Non-Ferrous',
    tagline: 'TIG Aluminium/Copper Welders, Potline Fitters & Cast-House Crews.',
    description:
      'AC-TIG aluminium busbar/plate welders, potline fabrication hands, crane maintenance fitters, and heavy smelter helpers.',
    longDescription:
      'Primary aluminium smelters, alumina refineries, and copper/zinc plants operate under high magnetic fields, molten metal hazards, and specialized non-ferrous welding specs. OperateServices deploys AC-TIG aluminium welders, structural fabricators, smelter maintenance fitters, and EOT crane riggers across Jharsuguda, Angul, Korba, Renukoot, and Singrauli.',
    icon: '🔩',
    heroImage: '/images/spec_manufacturing_cnc_1794756224138.webp',
    relevantServices: [
      'mig-tig-arc-welder-supply',
      'millwright-fitter-fabricator-supply',
      'khalasi-rigger-crew-supply',
      'industrial-factory-workers',
      'industrial-safety-engineering-supervision',
    ],
    keyChallenges: [
      'Scarcity of certified AC-TIG & MIG aluminium/copper busbar and rectifier welders',
      'Potline magnetic-field safety compliance requiring non-magnetic tools and disciplined LOTO',
      'High-heat cast-house & anode baking furnace maintenance fatigue management',
      'Rigorous principal employer social and statutory compliance audits by PSU/Tier-1 producers',
    ],
    acsSolutions: [
      'Certified AC-TIG aluminium and heavy-section structural MIG/SMAW welders',
      'Experienced cast-house, anode-rodding & conveyor mechanical fitters and riggers',
      'Trained plant helper rosters with scheduled hydration and heat-stress rotation protocols',
      'Complete CLRA, Central/State Labour, EPF & ESIC monthly challan dossier delivery',
    ],
    complianceRequirements: [
      'Smelter Heat-Stress & Molten Metal PPE Safety Protocols',
      'Central/State CLRA Act Form-VI Contractor Licensing',
      'Form 35 Medicals including Cardiovascular & Vision Checks',
      'Factories Act Overtime & Weekly-Off Reliever Audit',
    ],
    caseStudy: {
      title: 'Potline Fabrication & Anode Handling Workforce Deployment',
      clientType: 'Primary Aluminium Smelter & CPP Complex (Angul-Jharsuguda Belt)',
      challenge:
        'Chronic shortage of qualified fabrication crews and EOT crane riggers slowed cast-house expansion.',
      solution:
        'Deployed 120 trade-tested fabricators, TIG/ARC welders, fitters, riggers, and smelter helpers with dedicated Safety Officers.',
      result: 'Cut fabricator shortfall to 0% and improved shift attendance to 98.6% over 12 months.',
    },
    keywords: [
      'aluminium smelter manpower contractor Jharsuguda Angul',
      'TIG aluminium welder staffing India',
      'potline maintenance fitter contractor',
      'non ferrous plant khalasi helper supply',
    ],
  },
  {
    slug: 'chemical-fertilizers',
    name: 'Process Chemicals, Fertilizers & Dyestuff Plants',
    shortName: 'Chemicals & Fertilizers',
    tagline: 'SS/Duplex Pipe Welders, Reactor Fitters & Hazmat-Trained Operators.',
    description:
      'Process piping TIG welders, agitator & reactor MW fitters, batch plant helpers, and chemical ETP/utility operators.',
    longDescription:
      'Bulk chemical complexes, urea/ammonia fertilizer plants, and specialty agro-chemical units in Dahej, Ankleshwar, Haldia, Durgapur, and Panipat rely on leak-free corrosion-resistant piping and disciplined process helpers. OperateServices provides SS 316L/Duplex TIG welders, mechanical seal & pump MW fitters, ETP operators, and hazmat-inducted shopfloor teams.',
    icon: '⚗️',
    heroImage: '/images/partnership_engineering_1794749054885.webp',
    relevantServices: [
      'mig-tig-arc-welder-supply',
      'millwright-fitter-fabricator-supply',
      'plant-shutdown-turnaround-manpower',
      'mep-maintenance',
      'industrial-factory-workers',
    ],
    keyChallenges: [
      'Toxic gas & corrosive chemical containment requiring spotless SS/Duplex TIG root welds',
      'Mechanical seal, reactor agitator, and vacuum pump maintenance precision',
      'Strict MSIHC (Manufacture, Storage & Import of Hazardous Chemicals) induction',
      'Multi-shift drum filling, bagging, and solvent handling with zero safety incidents',
    ],
    acsSolutions: [
      'Pure-argon SS 304/316/Duplex pipe TIG welders + Chemical Reactor Millwright Fitters',
      'DISH & Factories Act OH&S inducted Safety Supervisors monitoring confined-space & drum handling',
      '24x7 Utility & MEP Operators (Boiler, ETP, Chiller, Nitrogen PSA & Air Compressor)',
      'Acid-splash PPE kits, SCBA drill familiarity & Form 35 medicals for all staff',
    ],
    complianceRequirements: [
      'Factories Act Section 41 Hazardous Process & MSIHC Rules Compliance',
      'GPCB / WBPCB Effluent & Utility Safety Documentation Support',
      'CLRA Act Form-VI Licensing & Hazardous Allowance Wage Alignment',
      '100% ESIC, EPF & Group Personal Accident Protection',
    ],
    caseStudy: {
      title: 'Zero-Leak SS Piping & Reactor Maintenance Contract',
      clientType: 'Specialty Agro-Chemical & Resin Facility (Dahej / Haldia Corridor)',
      challenge:
        'Frequent mechanical-seal failures and delayed piping modification schedules impacted batch reactor uptime.',
      solution:
        'Stationed permanent team of 4 SS TIG welders, 6 MW/pipe fitters, 18 process helpers & 2 Safety Supervisors.',
      result: 'Reduced unplanned reactor downtime by 44% across FY2025.',
    },
    keywords: [
      'chemical plant manpower contractor Dahej Ankleshwar',
      'SS 316 TIG welder supply Haldia',
      'fertilizer plant shutdown fitter contractor',
      'chemical reactor helper utility operator agency',
    ],
  },
  {
    slug: 'heavy-engineering-epc',
    name: 'Heavy Engineering, Fabrication Yards & EPC Projects',
    shortName: 'Heavy Engineering & EPC',
    tagline: 'Structural Fabricators, Flux-Cored Welders, Heavy Riggers & Foremen.',
    description:
      'Turnkey erection gangs, bridge/girder fabrication teams, EOT crane riggers, and EPC project supervision across India.',
    longDescription:
      'Heavy fabrication workshops, railway bridge girder yards, industrial PEB contractors, and turnkey EPC builders require synchronized teams capable of reading structural blueprints, cutting, fit-up, multi-pass SAW/MIG welding, and crane erection. OperateServices supplies vetted Fabricators, Plate Fitters, MIG/ARC Welders, Riggers, Khalasis, and Erection Foremen nationwide.',
    icon: '🏗️',
    heroImage: '/images/industry_construction_shipyard_1794754109302.webp',
    relevantServices: [
      'millwright-fitter-fabricator-supply',
      'mig-tig-arc-welder-supply',
      'khalasi-rigger-crew-supply',
      'industrial-safety-engineering-supervision',
      'manpower-outsourcing',
    ],
    keyChallenges: [
      'Coordinating fabrication fit-up tolerances and welding sequences across 100+ shopfloor trades',
      'Heavy gantry & crawler crane erection requiring SWL-certified Riggers and experienced Foremen',
      'Meeting strict RDSO, AWS D1.1, and EPC client QA/QC radiography/UT inspection gates',
      'Inter-state labour mobilization, ISMW Act registration, and timely fortnightly/monthly wages',
    ],
    acsSolutions: [
      'End-to-end Erection Gangs: Blueprint Fabricators, Gas Cutters, Welders, Riggers & Foremen',
      'Diploma & Engineer Supervisors driving daily fabrication tonnage & inch-dia DPRs',
      'Inter-State Migrant Workmen (ISMW) & BOCW compliance handled transparently by OperateServices',
      'Rapid scale-up from 20 to 250+ skilled hands within 7 days of PO award',
    ],
    complianceRequirements: [
      'Building and Other Construction Workers (BOCW) Act 1996 Compliance',
      'ISMW Act 1979 & State/Central CLRA Form-VI Registration',
      'AWS D1.1 / IS 2062 Structural Fabrication Safety & NDT Standards',
      'Workmen Compensation & Group Insurance Coverage from Day 1',
    ],
    caseStudy: {
      title: 'Heavy Bridge Girder & Industrial Shed Erection Deployment',
      clientType: 'National Infrastructure & PEB EPC Contractor (Eastern & Western Corridors)',
      challenge:
        'Delayed structural erection schedules across multiple project packages due to fragmented local sub-contractors.',
      solution:
        'Consolidated 165 tradesmen under OperateServices single CLRA contract with 5 Erection Foremen and 3 Engineer Supervisors.',
      result: 'Increased weekly fabricated & erected steel tonnage by 38% while passing 100% client audits.',
    },
    keywords: [
      'heavy structural fabricator manpower India',
      'EPC erection gang khalasi rigger contractor',
      'PEB steel fabrication welder agency',
      'structural fitter foreman supply India',
    ],
  },
  {
    slug: 'foundries-forgings',
    name: 'Foundries, Forging Shops & Alloy Castings',
    shortName: 'Foundries & Forgings',
    tagline: 'Fettling Helpers, Furnace Crews, Gouging Welders & Die Fitters.',
    description:
      'Strenuous foundry floor manpower for induction furnaces, moulding lines, shot-blasting, grinding/fettling & casting inspection.',
    longDescription:
      'Foundries across Howrah (Baltikuri/Jalan), Coimbatore, Kolhapur, Rajkot, and Belagavi face chronic shopfloor shortages due to demanding furnace, fettling, and moulding environments. OperateServices provides hardy foundry helpers, arc-air gouging & casting-repair welders, press/hammer fitters, and EOT crane riggers under 100% compliant payroll.',
    icon: '🔥',
    heroImage: '/images/welding_sparks_industrial_1794749052787.webp',
    relevantServices: [
      'industrial-factory-workers',
      'mig-tig-arc-welder-supply',
      'millwright-fitter-fabricator-supply',
      'khalasi-rigger-crew-supply',
      'manpower-outsourcing',
    ],
    keyChallenges: [
      'High absenteeism in dusty fettling, knockout, and induction furnace charging bays',
      'Lack of specialized arc-air gouging & casting defect repair welders for grey/ductile iron',
      'Heat-stress and silica dust exposure requiring Form 35 lung-function & PPE compliance',
      'EPFO & ESIC principal-employer liability risks from unorganized sardar/thekedar labour',
    ],
    acsSolutions: [
      'Committed local & regional foundry worker pools pre-acclimatized to furnace/moulding floors',
      'Casting repair TIG/SMAW welders, grinder-men, crane Khalasis & hydraulic press fitters',
      'Full replacement of informal thekedar systems with bank-paid CLRA, EPF & ESIC rosters',
      'Mandatory metatarsal safety shoes, aluminized suits & respirator mask kit provisioning',
    ],
    complianceRequirements: [
      'Factories Act 1948 Hazardous Silicosis/Heat Operation Medicals (Form 35)',
      'CLRA Act Registration, ESIC & EPF Electronic Challan-cum-Return (ECR)',
      'Zero Child/Unverified Labour KYC Verification',
      'State Minimum Wages Act Skilled/Semi-Skilled/Unskilled Tiers',
    ],
    caseStudy: {
      title: 'Zero-Attrition Foundry Workforce Transition in Howrah-Dankuni',
      clientType: 'Export Automotive & Railway Ductile Iron Foundry (Howrah NH-16)',
      challenge:
        'Informal local contractors triggered buyer social-audit non-conformities and 28% Monday shift absences.',
      solution:
        'Transitioned 92 helpers, fettlers, furnace hands, and repair welders onto OperateServices statutory payroll with 1/6th relievers.',
      result: 'Passed German OEM buyer social audit with 99% shift fill-rate.',
    },
    keywords: [
      'foundry labour contractor Howrah Coimbatore Kolhapur',
      'fettling grinder helper supply',
      'casting repair welder staffing',
      'forging shop manpower outsourcing India',
    ],
  },
  {
    slug: 'warehouses',
    name: 'Warehouses, 3PL Logistics & Fulfilment Hubs',
    shortName: 'Warehousing & 3PL',
    tagline: 'Hamali Loaders, Forklift/BOPT Operators, RF Pickers & Dispatch Crews.',
    description:
      'High-volume warehousing manpower for 3PL hubs, FMCG depots, e-commerce sortation centers, and Grade-A container yards.',
    longDescription:
      'At India’s Grade-A logistics corridors—Dankuni, Uluberia, Bhiwandi, Chakan, Hoskote, and Bilaspur-Tauru—missed dispatch SLAs mean severe OTIF penalties. OperateServices supplies vetted Hamali loaders/unloaders, certified forklift/reach-truck operators, RF barcode pickers/packers, and inventory coordinators managed via biometric muster rolls and 1/6th weekly-off relievers.',
    icon: '📦',
    heroImage: '/images/partnership_warehouse_1794749053094.webp',
    relevantServices: [
      'loading-unloading-labour',
      'forklift-mhe-operators',
      'data-entry-back-office',
      'manpower-outsourcing',
      'housekeeping',
    ],
    keyChallenges: [
      'Sudden festival & end-of-month inbound/outbound volume spikes requiring 24-hour gang scaling',
      'Slow turn-around times (TAT) and pallet rack damage from uncertified MHE operators',
      'Dispatch errors, missed RF scans, and disorganized cross-dock staging areas',
      'EPFO/ESIC exposure for variable gang contractors on 3PL principal employer sites',
    ],
    acsSolutions: [
      'Experienced Hamali dock gangs & automated sortation loaders aligned per dock door',
      'Licensed Counterbalance Forklift, Reach Truck (VNA), & Stacker Operators',
      'WMS / SAP / RF Hand-Held Terminal (HHT) pickers, packers & inward GRN clerks',
      'Flexi-surge contract pools scaling up +40% during peak season under one GST invoice',
    ],
    complianceRequirements: [
      'MHE Operator Safe Speed, Reverse-Horn & Pedestrian Zone Protocols',
      'CLRA Form-VI Contract Labour Licensing & ESIC Coverage',
      'Zone A/B Statutory Wage + Night-Shift Allowance Compliance',
      'Police-Verified & Aadhaar-KYC Clearances for High-Value Inventory Access',
    ],
    caseStudy: {
      title: '24x7 Automated 3PL Dispatch & MHE Operator Turnaround',
      clientType: 'National 3PL Fulfilment Park (Dankuni NH-19 & Bhiwandi Hub)',
      challenge:
        'Chronic container detention penalties caused by unreliable manual loaders and forklift operator shortages.',
      solution:
        'Deployed 85 dock loaders, 14 licensed forklift/reach-truck operators, and 22 WMS pickers across 3 shifts.',
      result: 'Cut truck turnaround time (TAT) by 34% and achieved 99.6% OTIF dispatch accuracy.',
    },
    keywords: [
      'warehouse hamali contractor India',
      '3PL loading unloading labour Dankuni Bhiwandi',
      'forklift reach truck operator agency',
      'e-commerce fulfillment picker packer staffing',
    ],
  },
  {
    slug: 'ports-shipyards',
    name: 'Ports, Shipyards & Marine Heavy Terminals',
    shortName: 'Ports & Shipyards',
    tagline: 'Marine Fabricators, Hull Welders, Port Riggers & Cargo Khalasi Gangs.',
    description:
      'Skilled hull structural welders, shipfitters, heavy gantry riggers, marine electricians, and port terminal maintenance teams.',
    longDescription:
      'Dry-docks, coastal shipyards, barge builders, and bulk cargo ports along Haldia, Kolkata Dock System, Paradip, Hazira, Vizag, and Mumbai require specialized structural & pipe fabrication hands certified for marine-grade steel and heavy quay-side crane lifts. OperateServices supplies marine hull welders, shipfitters, port riggers, and cargo Khalasi crews.',
    icon: '⚓',
    heroImage: '/images/industry_construction_shipyard_1794754109302.webp',
    relevantServices: [
      'mig-tig-arc-welder-supply',
      'millwright-fitter-fabricator-supply',
      'khalasi-rigger-crew-supply',
      'loading-unloading-labour',
      'industrial-electrician-contractors',
    ],
    keyChallenges: [
      'Confined double-bottom hull spaces demanding strict gas-testing, ventilation, and hot-work watch',
      'ABS/IRS/LR marine-class welding inspection requirements for hull & deck plates',
      'High-tonnage heavy ship-machinery alignment and marine shaft/propeller rigging',
      'Harsh saline corrosion acceleration requiring fast turnaround structural plate replacement',
    ],
    acsSolutions: [
      'ABS/IRS weld-standard trained Flux-Cored (FCAW), MIG, and 6G pipe welders + Marine Shipfitters',
      'Heavy-lift Riggers & Khalasis experienced with tandem crane picks and hydraulic jacks',
      'Bulk cargo bag/container lashing, shifting, and dockside maintenance workers',
      'Port pass, Aadhaar verification & Dock Workers Safety Act aligned training',
    ],
    complianceRequirements: [
      'Dock Workers (Safety, Health and Welfare) Regulations',
      'Confined Space Ventilation, LOTO & Gas-Free Certificate Hot Work Rules',
      'Port Trust / Maritime Board Entry Pass & CLRA Licensing',
      '100% ESIC, EPF & Marine Personal Accident Insurance',
    ],
    caseStudy: {
      title: 'Barge & Dredger Dry-Dock Structural Hull Renewal',
      clientType: 'Coastal Marine Shipyard & Port Repair Contractor (Haldia / Paradip)',
      challenge:
        'Dry-dock berth charges required 24-hour hull plate cropping and butt welding completion inside 21 days.',
      solution:
        'Provided 36 FCAW/MIG marine welders, 14 plate fitters, 18 riggers/Khalasis, and 2 safety supervisors across day/night tides.',
      result: 'Passed ultrasonic hull weld tests with <1.5% repair rate and undocked 2 days early.',
    },
    keywords: [
      'shipyard welder fabricator contractor India',
      'port khalasi rigger manpower Haldia Paradip Vizag',
      'marine pipe fitter contract staffing',
      'dry dock repair manpower supplier',
    ],
  },
  {
    slug: 'automotive-ev',
    name: 'Automotive OEMs, Tier-1 Ancillaries & EV Plants',
    shortName: 'Automotive & EV',
    tagline: 'ITI Machinists, Press Operators, Quality Checkers & Robotics Welders.',
    description:
      'Precision assembly line operators, CO2/spot welding technicians, VMC/CNC hands, and QC inspectors for auto OEMs and EV makers.',
    longDescription:
      'Automotive assembly plants, battery-pack factories, and Tier-1 sheet-metal/forging ancillaries across Pune-Chakan, Sanand, Sriperumbudur-Oragadam, Manesar, and Jamshedpur require NAPS/ITI-qualified technicians trained in 5S, Kaizen, Poka-Yoke, and zero-defect assembly. OperateServices delivers pre-assessed production teams with guaranteed shift adherence.',
    icon: '🚗',
    heroImage: '/images/industry_aviation_automotive_1794754112580.webp',
    relevantServices: [
      'industrial-factory-workers',
      'mig-tig-arc-welder-supply',
      'forklift-mhe-operators',
      'manpower-outsourcing',
      'payroll-management',
    ],
    keyChallenges: [
      'Line stoppages due to sudden attrition of trained assembly, MIG spot-welding & CNC hands',
      'Strict IATF 16949 & documented plant QA/QC process traceability and ESD/EV high-voltage handling discipline',
      'Balancing seasonal OEM ramp-ups with NAPS/NATS apprentice & statutory contract compliance',
      'Need for zero-defect visual & vernier-caliper quality inspection on Tier-1 components',
    ],
    acsSolutions: [
      'ITI (Fitter, Turner, Welder, Electrician) & Diploma technicians inducted in 5S & line takt-time',
      'Automated cell MIG/CO2 tack welders, CNC/VMC machine tenders & press-shop operators',
      'Dedicated PDI (Pre-Delivery Inspection) & incoming QC checkers fluent in digital gauges',
      'Complete third-party payroll & Flexi-Staffing covering NAPS/CLRA/EPF/ESIC',
    ],
    complianceRequirements: [
      'Factories Act & State Minimum Wages (Semi-Skilled / Skilled / Highly Skilled)',
      'ESD / High-Voltage EV Battery Handling Induction Controls',
      'IATF 16949 Vendor Competency & Training Matrix Documentation',
      '100% Bank-Paid Statutory Payroll & Social Audit Compliance',
    ],
    caseStudy: {
      title: '140-Operator Tier-1 Chassis Assembly & Press Line Scale-Up',
      clientType: 'Tier-1 Auto Ancillary Plant (Chakan / Jamshedpur Belt)',
      challenge:
        'New EV sub-frame model launch demanded rapid hiring and retention of 140 MIG operators and press helpers.',
      solution:
        'Recruited, trade-tested, and onboarded full ITI/semi-skilled cohorts on OperateServices third-party CLRA payroll.',
      result: 'Sustained 99.3% daily line fill-rate and passed OEM Tier-1 audit with zero manpower non-conformances.',
    },
    keywords: [
      'automotive plant contract manpower India',
      'CNC VMC operator staffing Chakan Sriperumbudur',
      'CO2 MIG welder auto ancillary contractor',
      'EV assembly line ITI technician agency',
    ],
  },
  {
    slug: 'corporate',
    name: 'Corporate IT/ITES Campuses & Cleanroom Offices',
    shortName: 'Corporate & IT/ITES',
    tagline: 'Soft IFM, HVAC/MEP Technicians, Pantry Support & Data-Entry Staff.',
    description:
      'Integrated facility management (IFM), Grade-A mechanized housekeeping, DG/HVAC MEP maintenance, and corporate office support.',
    longDescription:
      'Grade-A corporate headquarters, Sector V IT/ITES parks, Fintech hubs, and cleanroom R&D centers rely on seamless facility engineering and polished workplace hospitality without administrative friction. OperateServices consolidates mechanized housekeeping, BMS/HVAC & DG technicians, office boys/pantry stewards, and back-office executives under transparent IFM SLAs.',
    icon: '🏢',
    heroImage: '/images/hero_career_opportunities_1794756223530.webp',
    relevantServices: [
      'integrated-facility-management',
      'housekeeping',
      'mep-maintenance',
      'office-peon-pantry',
      'data-entry-back-office',
      'corporate-horticulture',
    ],
    keyChallenges: [
      'Protecting marble, acoustic panels, and high-value finishes from harsh cleaning chemicals',
      'Zero-downtime server-room UPS, chiller, and DG set synchronization during power dips',
      'Vendor fragmentation between housekeeping, electrical MEP, gardening, and pantry teams',
      'Strict enterprise ESG, green-chemical compliance, and monthly EPF/ESIC audit clearance',
    ],
    acsSolutions: [
      'Ride-on scrubber mechanized housekeeping using biodegradable Green-Seal chemicals',
      '24x7 Multi-Skilled MEP Technicians (HVAC, Chiller, LT/HT Panel, Plumbing & BMS)',
      'Etiquette-trained corporate pantry stewards, mailroom & office support executives',
      'Single-invoice Integrated Facility Management (IFM) reducing client vendor overhead by 22%',
    ],
    complianceRequirements: [
      'Standardized IFM SOPs & Green Waste Segregation',
      'Central/State CLRA Registration & IT-Park Zone-A Statutory Wages',
      'CEA Electrical Safety Licensing for LT/HT Substation Technicians',
      '100% Aadhaar KYC, Police Verification & Bank Payroll Evidence',
    ],
    caseStudy: {
      title: '4.5 Lakh Sq.Ft. Grade-A IT Park Single-Vendor IFM Consolidation',
      clientType: 'Multi-Tenant IT/ITES Technology Campus (Salt Lake Sector V, Kolkata)',
      challenge:
        'Four fragmented vendors caused SLA disputes between chiller technicians, housekeepers, and office support.',
      solution:
        'Unified 115 housekeeping, MEP, horticulture, and pantry staff under OperateServices single digital IFM SLA.',
      result: 'Cut HVAC reactive downtime by 48% and consolidated vendor billing onto 1 compliant monthly invoice.',
    },
    keywords: [
      'IT park IFM facility management Kolkata Bengaluru',
      'corporate housekeeping HVAC technician contractor',
      'office peon pantry back office staffing',
      'integrated facility management services India',
    ],
  },
  {
    slug: 'hospitals',
    name: 'Hospitals, Pharmaceuticals & Life Sciences',
    shortName: 'Hospitals & Pharma',
    tagline: 'NABH Sterile Sanitization, Cleanroom Helpers & Utility MEP Staff.',
    description:
      'Infection-control housekeeping, CSSD/OT ward support, HVAC cleanroom technicians, and WHO-GMP pharma floor workers.',
    longDescription:
      'Multi-specialty hospitals, diagnostic chains, and WHO-GMP / USFDA pharmaceutical manufacturing units require clinical-grade hygiene and uninterrupted medical-gas/HVAC utilities. OperateServices deploys NABH-trained sanitization crews, hospital ward & GDA support, cleanroom pharma packaging helpers, and 24x7 AHU/Chiller MEP technicians.',
    icon: '🏥',
    heroImage: '/images/industry_healthcare_lifesciences_1794754117210.webp',
    relevantServices: [
      'hospital-ward-attendants',
      'housekeeping',
      'janitorial',
      'mep-maintenance',
      'industrial-factory-workers',
    ],
    keyChallenges: [
      'Preventing Healthcare-Associated Infections (HAIs) across ICUs, NICUs, and Operation Theatres',
      'WHO-GMP & USFDA cleanroom gowning and particulate hygiene compliance in pharma lines',
      'Color-coded Bio-Medical Waste (BMW) segregation per Pollution Control Board rules',
      '24x7 medical vacuum/oxygen manifold & sterile AHU HVAC differential-pressure monitoring',
    ],
    acsSolutions: [
      'Hepatitis-B vaccinated, NABH-protocol housekeeping & OT/ICU sanitization teams',
      'Trained General Duty Assistants (GDAs), patient stretchers & CSSD sterile runners',
      'WHO-GMP cleanroom packaging, blister-line, and secondary cartoning pharma helpers',
      'Dedicated HVAC AHU, RO water-plant & medical-gas MEP shift technicians',
    ],
    complianceRequirements: [
      'NABH Accreditation & Bio-Medical Waste Management Rules (Red/Yellow/Blue/Black)',
      'WHO-GMP Cleanroom Gowning & Hygiene Standards',
      'Periodic Medical Checkups & Hepatitis-B / Tetanus Immunization Logs',
      '100% EPF, ESIC, Zone Wages & CLRA Compliance',
    ],
    caseStudy: {
      title: 'NABH Audit-Ready Sanitation & AHU Utility Deployment',
      clientType: '400-Bed Multi-Specialty Hospital & Oncology Block (Eastern India)',
      challenge:
        'High housekeeping churn jeopardized ICU sterilization scores and NABH re-accreditation timelines.',
      solution:
        'Deployed 95 immunization-logged ward attendants, ICU cleaners, and 12 HVAC/medical-gas technicians.',
      result: 'Achieved zero HAI non-conformities and 100% NABH facility sanitation score.',
    },
    keywords: [
      'NABH hospital housekeeping contractor',
      'ward boy GDA attendant agency India',
      'pharma cleanroom manufacturing manpower',
      'hospital HVAC MEP maintenance contractor',
    ],
  },
  {
    slug: 'cold-storage',
    name: 'Cold Storages, Reefer Chains & Food Processing',
    shortName: 'Cold Chain & Food',
    tagline: 'Sub-Zero Chamber Loaders, Ammonia Utility Operators & Hygenic Packers.',
    description:
      'Specialized -20°C cold chamber labour, reach-truck operators, food-grade FSSAI packaging teams, and refrigeration technicians.',
    longDescription:
      'Deep-freeze chambers (-18°C to -25°C), agro cold storages in Hooghly/Bardhaman, and automated FSSAI food/dairy plants face high worker turnover if rotational thermal-wear and utility safety protocols are ignored. OperateServices deploys acclimatized chamber Hamalis, VNA reach-truck drivers, ammonia refrigeration helpers, and food-grade line packers.',
    icon: '❄️',
    heroImage: '/images/spec_logistics_warehouse_1794756223524.webp',
    relevantServices: [
      'loading-unloading-labour',
      'forklift-mhe-operators',
      'mep-maintenance',
      'industrial-factory-workers',
      'pest-control',
    ],
    keyChallenges: [
      'Extreme sub-zero chamber stress leading to rapid turnover without thermal rotation schedules',
      'FSSAI / ISO 22000 personal hygiene, allergen segregation, and pest-exclusion mandates',
      'Ammonia compressor, blast-freezer & DG backup uptime during seasonal harvest peaks',
      'VNA reach-truck maneuvering in dense high-bay frozen rack aisles',
    ],
    acsSolutions: [
      '45-min rotational thermal-gear sub-zero chamber crews in EN 342 freezer jackets & boots',
      'Certified High-Bay Reach Truck & Electric BOPT Operators preventing rack collisions',
      'FSSAI-inducted sorting, vacuum-sealing & grading workers with medical hygiene cards',
      '24x7 HVAC / Chiller / Ammonia compressor utility operators protecting cold-chain integrity',
    ],
    complianceRequirements: [
      'FSSAI Hygiene & Food Handler Medical Certification',
      'Factories Act Cold-Environment Thermal PPE & Rotation Rules',
      'ISO 22000 / HACCP Sanitation & Pest-Control Logs',
      'ESIC, EPF & Seasonal Contract Payroll Compliance',
    ],
    caseStudy: {
      title: 'Zero-Spoilage Peak Harvest & Reefer Loading Deployment',
      clientType: '20,000-MT Multi-Chamber Cold Storage & Frozen Agro Unit (Hooghly-Dankuni)',
      challenge:
        'Peak harvest season choked inbound dock turnarounds while sub-zero loader turnover delayed reefer dispatch.',
      solution:
        'Stationed 60 freezer-clad Hamalis, 8 VNA reach-truck operators, and 6 refrigeration MEP utility hands.',
      result: 'Eliminated harvest dock backlogs and maintained -20°C temperature SLA with 99.5% uptime.',
    },
    keywords: [
      'cold storage loading unloading contractor',
      'freezer chamber manpower agency West Bengal',
      'food processing factory labour contractor',
      'reach truck operator cold chain India',
    ],
  },
  {
    slug: 'railways',
    name: 'Railways, Metro Fabrication & Rolling Stock',
    shortName: 'Railways & Rolling Stock',
    tagline: 'RDSO-Aligned Bogie Welders, Coach Fitters, Track Gangs & Maintenance Crews.',
    description:
      'Fabrication and assembly manpower for rail coach/wagon workshops, metro viaduct fabrication yards, and station MEP.',
    longDescription:
      'Coach manufacturing works, freight wagon fabricators (Titagarh, Hindmotor, Burnpur, Jamalpur), and Metro Rail depots depend on precision MIG/MAG welders, bogie fitters, electrical harness technicians, and heavy riggers. OperateServices delivers RDSO-experienced fabrication trades alongside mechanized station cleaning and MEP maintenance teams.',
    icon: '🚆',
    heroImage: '/images/hero_workforce_team_1794749051365.webp',
    relevantServices: [
      'mig-tig-arc-welder-supply',
      'millwright-fitter-fabricator-supply',
      'khalasi-rigger-crew-supply',
      'janitorial',
      'mep-maintenance',
    ],
    keyChallenges: [
      'Strict RDSO / EN 15085 welding & non-destructive testing tolerances on Corten steel & stainless coaches',
      'Heavy bogie assembly, spring suspension, and pneumatic brake-pipe fitting precision',
      'High-volume metro depot maintenance & mechanized platform cleaning SLAs',
      'GeM & Railway PSU tender statutory compliance including Central CLRA licensing & wage slips',
    ],
    acsSolutions: [
      'Multi-pass MIG/FCAW/ARC welders tested on Corten steel & bogie side-frame joints',
      'Railway Wagon & Coach Mechanical Fitters, Air-Brake Fitters, and Interior Carpenters',
      'EOT Crane Riggers & Khalasi gangs for wheel-set & bogie positioning',
      'Turnkey Central Labour Commissioner (RLC) compliant GeM & PSU payroll administration',
    ],
    complianceRequirements: [
      'Central Labour Commissioner (CLC) CLRA Form-VI Compliance',
      'RDSO / EN 15085 Fabrication Quality & Welding Recordkeeping',
      'Mandatory Form 35 Medicals & Biometric Muster Verification',
      '100% Bank Wage Transfer, EPF & ESIC ECR Evidence',
    ],
    caseStudy: {
      title: 'Freight Wagon Bogie Fabrication & Mechanical Fit-Up Support',
      clientType: 'Rolling Stock & Wagon Manufacturing Works (Kolkata-Asansol Belt)',
      challenge:
        'Surge in Indian Railways wagon delivery schedules required 95 additional MIG welders and bogie fitters within 15 days.',
      solution:
        'Executed intensive coupon trade-testing and onboarded 102 certified welders, fitters, and Khalasis.',
      result: 'Enabled client to achieve record monthly wagon rake rollout without NDT bottlenecks.',
    },
    keywords: [
      'railway wagon welder fabricator supply',
      'coach factory mechanical fitter contractor',
      'metro project erection manpower India',
      'EN 15085 corten steel welder staffing',
    ],
  },
  {
    slug: 'msme-karkhanas',
    name: 'MSME Engineering Karkhanas & General Factories',
    shortName: 'MSME & Karkhanas',
    tagline: 'General Helpers, ITI Fitters/Welders, Lathe Operators & Complied Payroll.',
    description:
      'Audit-proof factory helpers, ITI fitters, MIG/ARC welders, machine tenders, and third-party CLRA payroll for MSMEs.',
    longDescription:
      'Across Howrah’s Baltikuri, Dasnagar, and Liluah engineering foundries, Barjora’s rolling mills, Peenya’s CNC shops, and Bhosari’s workshops, MSME owners need steady floor hands without drowning in EPFO, ESIC, and Factory Inspector compliance. OperateServices provides reliable helpers, machine operators, fitters, and welders on one GST-ITC compliant invoice.',
    icon: '⚙️',
    heroImage: '/images/spec_manufacturing_cnc_1794756224138.webp',
    relevantServices: [
      'industrial-factory-workers',
      'mig-tig-arc-welder-supply',
      'millwright-fitter-fabricator-supply',
      'loading-unloading-labour',
      'payroll-management',
    ],
    keyChallenges: [
      'Monday morning & post-festival helper absenteeism halting sheet-metal & casting runs',
      'EPFO Section 7A & Factory Inspector penalties triggered by unregistered sardar contractors',
      'Finding versatile MIG/ARC welders, lathe hands & HT electricians in peri-urban belts',
      'Admin burden of monthly PF, ESIC, Bonus, LWF & Form-V compliance for small HR teams',
    ],
    acsSolutions: [
      'Pre-vetted local pool of factory helpers, CNC/lathe helpers, ITI fitters & welders',
      '100% third-party CLRA payroll covering EPF, ESIC, Bonus & State Labour Welfare Fund',
      '1/6th trained reliever pool keeping shopfloor machines staffed 6 to 7 days a week',
      'Monthly statutory compliance binder delivered with every GST tax invoice',
    ],
    complianceRequirements: [
      'The Factories Act 1948 & Form 35 Medical Certification',
      'CLRA Act Form-V / Form-VI Principal Employer Indemnification',
      '100% GST Input Tax Credit (ITC) Eligible Consolidated Billing',
      'State Minimum Wages (Zone A Municipal vs Zone B Industrial Blocks)',
    ],
    caseStudy: {
      title: 'Zero-Penalty Third-Party Payroll for Howrah Engineering MSME',
      clientType: 'Export Sheet-Metal & Fastener Karkhana (Baltikuri, Howrah)',
      challenge:
        'EPFO compliance notices and 25% helper attrition threatened recurring European buyer audits.',
      solution:
        'Migrated 68 helpers, crane riggers, and welders onto OperateServices statutory payroll with dedicated shift foreman.',
      result: 'Achieved 99.1% shift attendance and 100% buyer social-audit clearance inside 60 days.',
    },
    keywords: [
      'karkhana helper supply agency West Bengal',
      'MSME factory labour contractor Howrah Peenya Bhosari',
      'third party payroll manpower for small factory',
      'ITI welder CNC operator contract staffing',
    ],
  },
  {
    slug: 'construction',
    name: 'Industrial Civil Construction & Infrastructure Works',
    shortName: 'Industrial Construction',
    tagline: 'Structural Steel Erectors, Civil Carpenters, Painters & BOCW Crews.',
    description:
      'Industrial plant civil expansion manpower, bar-benders, shuttering carpenters, structural riggers, and industrial coating painters.',
    longDescription:
      'Greenfield factory builds, steel plant expansions, warehouse slabbing, and industrial civil infra demand compliant civil/MEP execution crews rather than unvetted daily-wage aggregators. OperateServices deploys industrial masons, epoxy/epoxy-floor painters, scaffolding riggers, structural erectors, and BOCW-compliant helpers.',
    icon: '🏛️',
    heroImage: '/images/industry_construction_shipyard_1794754109302.webp',
    relevantServices: [
      'carpentry-painting-civil-labour',
      'khalasi-rigger-crew-supply',
      'millwright-fitter-fabricator-supply',
      'industrial-safety-engineering-supervision',
      'industrial-electrician-contractors',
    ],
    keyChallenges: [
      'Principal employer liabilities arising from unregistered BOCW & inter-state labour',
      'Work-at-height fall hazards during PEB roofing, scaffolding, and facade blasting/painting',
      'Rework delays on industrial epoxy flooring, refractory brickwork, and structural alignment',
      'Integrating civil expansion gangs inside live operating factories safely',
    ],
    acsSolutions: [
      'Trade-tested civil carpenters, bar-benders, industrial painters & waterproofing hands',
      'Full-body safety-harness certified scaffolding riggers & erection Khalasi teams',
      'Dedicated DISH/NEBOSH Safety Supervisors enforcing Permit-to-Work inside running plants',
      'Complete BOCW Cess compliance documentation, ESIC & Workmen Compensation cover',
    ],
    complianceRequirements: [
      'Building & Other Construction Workers (BOCW) Act 1996 & Cess Rules',
      'Inter-State Migrant Workmen (ISMW) Act & CLRA Form-VI Compliance',
      'Work-at-Height Double-Lanyard PPE & Scaffolding Tagging Protocol',
      'Mandatory Medical Fitness & Workmen Compensation Policy',
    ],
    caseStudy: {
      title: 'Brownfield Plant Civil & PEB Expansion Safety Turnkey',
      clientType: 'Tier-1 Industrial EPC Expansion Contractor (Durgapur / Haldia Belt)',
      challenge:
        'Live factory safety rules blocked client’s local subcontractors from resuming elevated structural & civil works.',
      solution:
        'Replaced crew with 74 BOCW-compliant erectors, painters, civil masons, and 2 Safety Supervisors under OperateServices PTW matrix.',
      result: 'Resumed site work within 48 hours and logged 120,000+ safe man-hours.',
    },
    keywords: [
      'industrial construction manpower contractor India',
      'civil carpenter painter manpower agency',
      'PEB scaffolding rigger erector supplier',
      'BOCW compliant construction labour staffing',
    ],
  },
  {
    slug: 'industrial-zones',
    name: 'SEZs, Industrial Parks & Multi-Tenant Growth Centers',
    shortName: 'Industrial Parks & SEZs',
    tagline: 'Multi-Trade Industrial Staffing, Utility MEP, Grounds & Third-Party Payroll.',
    description:
      'Dedicated cluster manpower hubs serving WBIDC/MIDC/GIDC/KIADB/SIPCOT estates with shared compliance and multi-trade pools.',
    longDescription:
      'Multi-tenant Special Economic Zones (Falta, Haldia, Chakan, Sanand, Sri City, Peenya, Bommasandra) need responsive local partners who understand industrial estate minimum wages, pollution-control utility operations, and shared facility upkeep. OperateServices operates cluster-level trade pools supporting park authorities and anchor manufacturing tenants.',
    icon: '🧭',
    heroImage: '/images/hero_workforce_team_1794749051365.webp',
    relevantServices: [
      'industrial-factory-workers',
      'mig-tig-arc-welder-supply',
      'mep-maintenance',
      'housekeeping',
      'commercial-gardening',
      'payroll-management',
    ],
    keyChallenges: [
      'Coordinating skilled trade sharing and relief pools across multiple shifts inside sprawling estates',
      'Zone-A vs Zone-B statutory minimum wage differences across state industrial corporations',
      'Maintaining estate-wide utilities, STP/ETP stations, substations & industrial landscaping',
      'High compliance scrutiny during SEZ customs, pollution, and labour department inspections',
    ],
    acsSolutions: [
      'Local cluster talent benches supplying Welders, Fitters, Electricians, Loaders & Helpers in 48h',
      'Estate-wide MEP & STP/WTP Utility Technicians plus mechanized housekeeping & green-belt teams',
      'Zero-friction Flexi-Staffing & CLRA Payroll Transfer for tenant manufacturing plants',
      'Quarterly compliance audit binders covering CLRA, EPF, ESIC, LWF & Form 35 medicals',
    ],
    complianceRequirements: [
      'SEZ Authority / State Industrial Development Corp (WBIDC/MIDC/GIDC/KIADB) Norms',
      'CLRA Act Form-VI Registration & State Shops/Factories Act Schedules',
      'CETP / ETP Utility Operation Safety & Electrical CEA Norms',
      '100% Statutory Minimum Wages & Electronic ECR Traceability',
    ],
    caseStudy: {
      title: 'Multi-Tenant SEZ Shared Skilled Trades & Utility Support',
      clientType: 'Anchor Manufacturing Cluster (Falta SEZ / Bantala / Uluberia Park)',
      challenge:
        'Four neighboring OEMs faced overlapping shortages of electricians, welders, helpers, and ETP operators.',
      solution:
        'Established a cluster bench of 180 pre-verified multi-trade staff backed by pooled 1/6th relievers and mobile foremen.',
      result: 'Cut emergency breakdown staffing lead time from 10 days to under 24 hours across tenants.',
    },
    keywords: [
      'SEZ industrial manpower supplier India',
      'WBIDC MIDC GIDC factory staffing agency',
      'industrial park MEP utility contractor',
      'cluster contract labour compliance partner',
    ],
  },
];

export function getIndustryBySlug(slug: string): ACSIndustry | undefined {
  return ACS_INDUSTRIES.find((i) => i.slug === slug);
}
