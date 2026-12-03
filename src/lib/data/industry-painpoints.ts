// ============================================================
// OperateServices — Industry Risk Profiles & Compliance Standards
// Pure B2B Industrial, Fabrication, Shutdown & IFM Manpower Focus
// ============================================================

export interface IndustryRiskProfile {
  slug: string;
  name: string;
  wbRiskContext: string;
  statutoryRegulations: string[];
  criticalLiabilities: string[];
  acsSOPModules: string[];
  kpisGuaranteed: Array<{
    metric: string;
    target: string;
    description: string;
  }>;
  procurementChecklist: string[];
}

interface CoreRiskInput {
  slug: string;
  name: string;
  wbRiskContext: string;
  statutoryRegulations: string[];
  criticalLiabilities: string[];
  acsSOPModules: string[];
  primaryKpiMetric: string;
  primaryKpiTarget: string;
  primaryKpiDesc: string;
  procurementChecklist: string[];
}

function buildProfile(input: CoreRiskInput): IndustryRiskProfile {
  return {
    slug: input.slug,
    name: input.name,
    wbRiskContext: input.wbRiskContext,
    statutoryRegulations: input.statutoryRegulations,
    criticalLiabilities: input.criticalLiabilities,
    acsSOPModules: input.acsSOPModules,
    kpisGuaranteed: [
      {
        metric: input.primaryKpiMetric,
        target: input.primaryKpiTarget,
        description: input.primaryKpiDesc,
      },
      {
        metric: 'EPF & ESIC ECR Submission',
        target: '100% On-Time',
        description: 'Monthly bank wage slips, TRRN/ECR challans, and ESIC receipts uploaded prior to invoice settlement.',
      },
      {
        metric: 'Shift Replacement SLA',
        target: '< 4 Hours',
        description: 'Regional 1/6th reliever pool prevents unscheduled downtime due to operator or workman absence.',
      },
    ],
    procurementChecklist: input.procurementChecklist,
  };
}

export const INDUSTRY_PAINPOINTS: Record<string, IndustryRiskProfile> = {
  'steel-rolling-mills': buildProfile({
    slug: 'steel-rolling-mills',
    name: 'Integrated Steel Plants, Sponge Iron & Rolling Mills',
    wbRiskContext:
      'Durgapur, Asansol, Burnpur, Jamuria, Rourkela, and Angul steel mills face severe thermal heat-stress, high radiography rejection risk on untrained welds, and tight shutdown windows across DRI kilns and rolling stands.',
    statutoryRegulations: [
      'The Factories Act, 1948 (Hazardous Heat & Molten Metal Sections)',
      'Contract Labour (Regulation & Abolition) Act, 1970 (Form-VI)',
      'ASME Sec IX / IBR Welder Qualification & IS 13367 Rigging Rules',
      'State Minimum Wages Gazette (Semi-Skilled / Skilled / Highly Skilled)',
    ],
    criticalLiabilities: [
      'Principal Employer exposure for un-certified welders or failed rotary kiln alignment during turnaround',
      'Stop-work safety notices if hot-work crews lack Form 35 medicals and aluminized FR PPE',
      'EPFO Section 7A liability arising from informal sardar or non-compliant local gang contractors',
    ],
    acsSOPModules: [
      'Mandatory coupon test bench qualification (3G/4G/6G) prior to furnace & rolling stand deployment',
      'Daily Toolbox Talks (TBT), Hot-Work Permits & LOTO checks led by DISH Safety Supervisors',
      'Pre-shift Form 35 medical screening, heat-hydration breaks & FR PPE compliance checks',
      '1/6th trained reliever bench guaranteeing 24x7 furnace & rolling mill shift continuity',
    ],
    primaryKpiMetric: 'Weld NDT Pass Rate',
    primaryKpiTarget: '>= 98.0%',
    primaryKpiDesc: 'First-pass radiography and dye-penetrant acceptance across certified structural & pipe welders.',
    procurementChecklist: [
      'Valid CLRA Form-VI State/Central Labour License covering exact worker strength',
      'Certified 3G/4G/6G Welder Qualification Records (WQR) & SWL Rigger certificates',
      'Active Workmen Compensation & Group Personal Accident insurance endorsements',
    ],
  }),
  'thermal-captive-power': buildProfile({
    slug: 'thermal-captive-power',
    name: 'Thermal Power Plants & Captive Co-Generation Units',
    wbRiskContext:
      'Power stations in Kolaghat, Bakreswar, Farakka, Mejia, Talcher, Korba, and Singrauli demand urgent 48–72 hour mobilization of IBR 6G welders and steam-turbine MW fitters to curb crippling daily generation losses.',
    statutoryRegulations: [
      'Indian Boiler Regulations (IBR) & Central Electricity Authority (CEA) Safety Rules',
      'Central Labour Commissioner (CLC) CLRA Form-VI Licensing',
      'Factories Act Form 35 Medicals (Height, Confined Space & Audiometry)',
      'Factories Act OH&S & PTW Permit-to-Work (PTW) & Positive Isolation LOTO Standards',
    ],
    criticalLiabilities: [
      'Costly boiler re-hydrotest failures triggered by root-pass porosity or unskilled tube fit-up',
      'Electrical arc-flash & confined-space exposure on high-pressure boiler & CHP conveyors',
      'Gate-pass clearance bottlenecks halting shutdowns due to incomplete Aadhaar/police/ESIC files',
    ],
    acsSOPModules: [
      'Digital pre-mobilization gate-pass packet (KYC + Police + ESIC Pehchan + Form 35) ready 48h prior',
      'ASME Sec IX / IBR coupon qualification verification by Diploma QA/QC Supervisors',
      'LOTO padlocks, harness double-anchoring & confined-space standby logging on every shift',
    ],
    primaryKpiMetric: 'Outage Mobilization SLA',
    primaryKpiTarget: '48–72 Hours',
    primaryKpiDesc: 'Turnkey multi-trade boiler overhaul & turbine maintenance crew readiness.',
    procurementChecklist: [
      'RLC / Central Labour Department CLRA registration for PSU/IPP utility zones',
      'Sample IBR 6G welder test coupons & Diploma/Safety Supervisor CV dossiers',
      '60-day payroll float reserve verification for utility billing cycles',
    ],
  }),
  'refinery-petrochemical': buildProfile({
    slug: 'refinery-petrochemical',
    name: 'Oil Refineries, Petrochemicals & Tank Terminals',
    wbRiskContext:
      'Hydrocarbon corridors at Haldia, Paradip, Jamnagar, Hazira, and Dahej enforce strict OISD hydrocarbon safety protocols, zero-spark hot-work discipline, and SS/Duplex alloy pipe welding traceability.',
    statutoryRegulations: [
      'OISD Hydrocarbon Safety Standards & ASME B31.3 Process Piping Guidelines',
      'CLRA Act Form-VI & BOCW Act Registration for Refinery Turnarounds',
      'Factories Act Hazardous Chemical & Confined-Space Gas Monitoring',
      'Zero-Child-Labour & Verified ESIC/EPF Statutory Mandate',
    ],
    criticalLiabilities: [
      'Fire/explosion risk during unauthorized hot-work or improper hydrocarbon flange blinding',
      'Project extension penalties caused by high SS/alloy TIG weld repair rates',
      'Strict OISD contractor audit debarment if Safety Officers lack DISH/NEBOSH credentials',
    ],
    acsSOPModules: [
      'OISD-aligned Hot-Work spark blankets, gas-test logs & flashback-arrestor inspections',
      'Dedicated Argon-purge root pass QA checks by Diploma Welding Supervisors',
      '100% digital Pehchan & Form 35 compliance prior to refinery gate entry',
    ],
    primaryKpiMetric: 'LTI & Safety Incident Rate',
    primaryKpiTarget: 'Zero LTI',
    primaryKpiDesc: 'Full Adherence to OISD PTW, confined-space, and height-work controls across outages.',
    procurementChecklist: [
      'DISH / NEBOSH / IOSH accredited Safety Supervisor credentials',
      'SS 304/316 & Alloy Steel TIG welder coupon pass certificates',
      'Proof of FR coveralls & statutory ESIC/WC claim coverage',
    ],
  }),
  'cement-kilns': buildProfile({
    slug: 'cement-kilns',
    name: 'Cement Plants, Clinker Kilns & Grinding Units',
    wbRiskContext:
      'Cement belts across Durgapur, Madhukunda, Purulia, Raipur, Bilaspur, and Chandrapur experience severe abrasive wear, rotary kiln alignment challenges, and intense dust loading requiring dual maintenance & packing teams.',
    statutoryRegulations: [
      'Factories Act 1948 Dust & Respiratory PPE Enforcement',
      'CLRA Act Form-VI Licensing & Scheduled Wage Classification',
      'IS 13367 Heavy Crane & Kiln Shell Rigging Protocol',
      'EPF, ESIC & Workmen Compensation Full Coverage',
    ],
    criticalLiabilities: [
      'Kiln shell & tyre/trunnion misalignment causing unscheduled clinker line stoppages',
      'Respiratory & height-work hazards inside 90m preheater cyclone towers',
      'Rack/truck demurrage penalties when packing-plant Hamali gangs run short-handed',
    ],
    acsSOPModules: [
      'Dedicated Rotary Kiln & VRM Millwright Fitters paired with hardfacing MIG/FCAW welders',
      'Preheater tower harness tie-off & falling-object barricading led by Rigging Foremen',
      'Separate ring-fenced Dispatch Hamali crews scaled for continuous rake loading',
    ],
    primaryKpiMetric: 'Turnaround Schedule Adherence',
    primaryKpiTarget: '99.2%',
    primaryKpiDesc: 'On-time mechanical light-up completion for scheduled clinker & VRM outages.',
    procurementChecklist: [
      'Kiln Millwright Fitter experience records & hardfacing welder credentials',
      'Respiratory PPE provisioning (FFP2/FFP3 masks, heat shoes & harnesses)',
      'Separate Hamali & Technical maintenance rate-card bifurcation',
    ],
  }),
  'aluminium-non-ferrous': buildProfile({
    slug: 'aluminium-non-ferrous',
    name: 'Aluminium Smelters, Potlines & Non-Ferrous Plants',
    wbRiskContext:
      'Primary smelters in Angul, Jharsuguda, Korba, and Singrauli require specialized AC-TIG aluminium welders, magnetic-zone safe non-ferrous tools, and heat-acclimatized potline/cast-house crews.',
    statutoryRegulations: [
      'Factories Act Potline Heat-Stress & Magnetic-Zone Compliance',
      'Central/State CLRA Form-VI Contract Labour Licensing',
      'Form 35 Medical Surveillance (Pulmonary & Cardiovascular Checks)',
      'Statutory Minimum Wages & Electronic EPF/ESIC Reconciliation',
    ],
    criticalLiabilities: [
      'Magnetic interference injuries or electrical faults from improper tools in potrooms',
      'Production delays from extreme shortage of qualified AC-TIG aluminium welders',
      'Audit non-compliance penalties across large 100+ cast-house helper rosters',
    ],
    acsSOPModules: [
      'Tested AC-TIG Aluminium & Copper Busbar Welders deployed with insulated PPE',
      'Scheduled shift hydration & heat-zone rotation tracking under Foreman oversight',
      '100% digital biometric attendance linked directly to client payroll reconciliation',
    ],
    primaryKpiMetric: 'Shift Fill-Rate Guarantee',
    primaryKpiTarget: '99.0%',
    primaryKpiDesc: 'Continuous 24x7 cast-house & potline helper/rigger staffing backed by reliever bench.',
    procurementChecklist: [
      'AC-TIG aluminium test weld records & busbar fabrication experience',
      'Non-magnetic tool awareness & smelter PPE compliance kit list',
      'CLRA, EPF TRRN & ESIC compliance track record with PSU/Tier-1 smelters',
    ],
  }),
  'chemical-fertilizers': buildProfile({
    slug: 'chemical-fertilizers',
    name: 'Process Chemicals, Fertilizers & Dyestuff Plants',
    wbRiskContext:
      'Chemical estates in Haldia, Durgapur, Ankleshwar, Dahej, and Vapi demand zero-leakage SS/Duplex piping TIG welders, agitator mechanical-seal MW fitters, and MSIHC hazardous process compliance.',
    statutoryRegulations: [
      'Factories Act Section 41 (Hazardous Processes) & MSIHC Rules',
      'ASME B31.3 Alloy & SS Piping Standards',
      'GPCB / State PCB Utility & ETP Operating Protocols',
      'CLRA Licensing, Hazardous Allowance & Form 35 Periodic Medicals',
    ],
    criticalLiabilities: [
      'Chemical flange or reactor seal leakages causing toxic exposure and plant shutdowns',
      'Pollution board notices triggered by untrained ETP/STP utility shift hands',
      'Principal Employer exposure if drum-handling crews lack acid-proof PPE & ESIC',
    ],
    acsSOPModules: [
      'Pure-argon SS/Duplex TIG pipe welders + reactor seal Millwright Fitters',
      'Splash-proof chemical suits, eye-wash drill verification & SCBA familiarity',
      'Licensed Boiler, Chiller & ETP MEP utility technicians on 3-shift rotation',
    ],
    primaryKpiMetric: 'Reactor & Utility Uptime',
    primaryKpiTarget: '99.4%',
    primaryKpiDesc: 'Reduced mechanical-seal & ETP downtime via permanent resident fitter/MEP teams.',
    procurementChecklist: [
      'ASME SS 316L TIG pipe qualification & reactor agitator maintenance history',
      'MSIHC chemical safety induction logs & DISH safety officer certs',
      'Form 35 annual blood/spirometry/liver monitoring records',
    ],
  }),
  'heavy-engineering-epc': buildProfile({
    slug: 'heavy-engineering-epc',
    name: 'Heavy Engineering, Fabrication Yards & EPC Projects',
    wbRiskContext:
      'EPC erection yards and structural workshops across Kolkata, Durgapur, Jamshedpur, Raipur, and Hazira depend on blueprint Fabricators, multi-pass SAW/MIG welders, and heavy Riggers to hit steel tonnage KPIs.',
    statutoryRegulations: [
      'BOCW Act 1996, ISMW Act 1979 & CLRA Form-VI Compliance',
      'AWS D1.1 / IS 2062 Structural Fabrication & NDT Standards',
      'IS 13367 Heavy Lift Crane & Chain-Pulley Safety Rules',
      'Group Personal Accident & Workmen Compensation Insurance',
    ],
    criticalLiabilities: [
      'Fabrication dimensional errors & weld distortion delaying client stage-billing milestones',
      'Structural collapse or crane slinging failures due to uncertified Riggers',
      'Labour-union blockades or statutory penalties during inter-state erection deployments',
    ],
    acsSOPModules: [
      'Synchronized Erection Gangs: Blueprint Fabricators, Fitters, Welders, Riggers & Foremen',
      'Pre-lift SWL rigging audits & double-lanyard height-work harness verification',
      'Daily structural tonnage & inch-dia DPR dashboards shared with Project Managers',
    ],
    primaryKpiMetric: 'On-Time Structural Milestones',
    primaryKpiTarget: '98.5%',
    primaryKpiDesc: 'Productivity-tracked erection & fabrication output backed by Engineer Supervisors.',
    procurementChecklist: [
      'ISMW & BOCW registration for multi-state erection gangs',
      'Blueprint-reading Fabricator & AWS/IS welder trade-test videos/logs',
      'SWL Rigger certifications & Foreman experience credentials',
    ],
  }),
  'foundries-forgings': buildProfile({
    slug: 'foundries-forgings',
    name: 'Foundries, Forging Shops & Alloy Castings',
    wbRiskContext:
      'Howrah (Baltikuri/Jalan), Coimbatore, Kolhapur, Rajkot, and Belagavi foundries grapple with 25–30% floor turnover in dusty fettling bays and urgent buyer social-audit compliance failures under informal sardars.',
    statutoryRegulations: [
      'Factories Act 1948 Hazardous Silica/Heat Surveillance (Form 35)',
      'CLRA Act Form-V / Form-VI & Statutory EPF/ESIC Compliance',
      'State Minimum Wages Act & Equal Remuneration Documentation',
      'CLRA & QA/QC & Export OEM Buyer Social Accountability (SA 8000) Alignment',
    ],
    criticalLiabilities: [
      'Failed European/US buyer social audits over cash-wage sardars & missing PF receipts',
      'High furnace/fettling injury exposure if metatarsal boots & respirators are skipped',
      'Scrapped export castings due to poor arc-air gouging & weld-repair finishing',
    ],
    acsSOPModules: [
      'Formal bank-paid CLRA payroll replacing informal cash thekedars cleanly',
      'Specialized casting-repair TIG/SMAW welders, fettlers & crane Khalasi benches',
      'Heat/dust PPE kits + Form 35 lung-function & chest screening logs',
    ],
    primaryKpiMetric: 'Social Audit Compliance',
    primaryKpiTarget: '100% Pass',
    primaryKpiDesc: 'Complete buyer audit readiness: zero cash wages, verified KYCs, and transparent overtime.',
    procurementChecklist: [
      'EPF TRRN + bank salary NEFT logs from existing foundry sites',
      'Form 35 medical register & metatarsal/aluminized PPE issue register',
      'Guaranteed 1/6th reliever roster minimizing Monday floor absenteeism',
    ],
  }),
  warehouses: buildProfile({
    slug: 'warehouses',
    name: 'Warehouses, 3PL Logistics & Fulfilment Hubs',
    wbRiskContext:
      'Grade-A logistics parks across Dankuni, Uluberia, Bhiwandi, Chakan, and Hoskote operate on razor-thin OTIF margins where loading crew shortages or forklift accidents instantly stall regional dispatches.',
    statutoryRegulations: [
      'CLRA Act Form-VI Licensing & State Minimum Wages (Zone A/B)',
      'Dock & Material Handling Equipment (MHE) Speed & Pedestrian Safety Rules',
      'ESIC & Workmen Compensation Protection for Manual Material Handling',
      'GST Input Tax Credit (100% Compliant B2B Manpower Billing)',
    ],
    criticalLiabilities: [
      'Container detention penalties triggered by unreliable piece-rate loaders',
      'Pallet racking collapse or high-value cargo damage from uncertified forklift operators',
      'Principal Employer joint liability for un-enrolled ESIC warehouse helpers',
    ],
    acsSOPModules: [
      'Licensed Forklift, Reach Truck (VNA) & Electric BOPT Operators with pre-shift checklists',
      'Throughput-indexed Hamali dock gangs & WMS/RF hand-held terminal pickers',
      'Flexi-surge contract pools scaling +40% for festive/month-end spikes',
    ],
    primaryKpiMetric: 'Truck Turnaround Time (TAT)',
    primaryKpiTarget: '< 90 Mins',
    primaryKpiDesc: 'Disciplined dock door loading/unloading gangs driving rapid vehicle dispatch.',
    procurementChecklist: [
      'Valid heavy/MHE operator licences & practical racking test clearance',
      'Active ESIC Pehchan cards for 100% Hamali & picker/packer workforce',
      'Clear overtime/night-shift wage compliance matrix',
    ],
  }),
  'ports-shipyards': buildProfile({
    slug: 'ports-shipyards',
    name: 'Ports, Shipyards & Marine Heavy Terminals',
    wbRiskContext:
      'Dry-docks and bulk cargo ports at Haldia, KDS Kolkata, Paradip, Hazira, and Vizag demand ABS/IRS marine weld integrity inside confined double-bottom hulls alongside heavy quay-side rigging.',
    statutoryRegulations: [
      'Dock Workers (Safety, Health and Welfare) Act & Regulations',
      'ABS / IRS Marine Class Welding & Confined-Space Gas-Free Rules',
      'Port Trust Entry Pass Clearance & Central CLRA Licensing',
      '100% ESIC, EPF & Marine Personal Accident Insurance',
    ],
    criticalLiabilities: [
      'Costly dry-dock berth overruns caused by ultrasonic weld defects or rigger unavailability',
      'Asphyxiation or spark hazards inside confined ship hull ballast tanks',
      'Port pass rejection if crew lacks clean police/Aadhaar KYC & medical fitness',
    ],
    acsSOPModules: [
      'ABS/IRS trained Flux-Cored (FCAW), MIG & 6G Marine Pipe Welders + Shipfitters',
      'Tandem crane heavy Riggers & cargo Khalasis compliant with Dock Safety rules',
      'Gas-monitor standby & forced-air ventilation discipline inside hull blocks',
    ],
    primaryKpiMetric: 'Ultrasonic Hull Weld Acceptance',
    primaryKpiTarget: '>= 98.5%',
    primaryKpiDesc: 'Marine-grade structural hull cropping & butt-weld pass rates inside dry-dock schedules.',
    procurementChecklist: [
      'Dock Safety induction records & marine/shipyard fitter trade tests',
      'Port-pass verified KYC dossiers ready ahead of vessel dry-docking',
      'Central Labour Commissioner CLRA license validity',
    ],
  }),
  'automotive-ev': buildProfile({
    slug: 'automotive-ev',
    name: 'Automotive OEMs, Tier-1 Ancillaries & EV Plants',
    wbRiskContext:
      'Auto & EV manufacturing zones across Chakan, Sanand, Sriperumbudur, Manesar, and Jamshedpur require ITI/Diploma technicians versed in 5S, Poka-Yoke, CO2 welding, and high-voltage EV safety.',
    statutoryRegulations: [
      'Factories Act & State Minimum Wages (Semi-Skilled / Skilled / Highly Skilled)',
      'IATF 16949 Competency & Training Matrix Documentation',
      'EV High-Voltage Battery ESD & Insulation Handling Controls',
      'EPF, ESIC, Bonus & NAPS/CLRA Payroll Transparency',
    ],
    criticalLiabilities: [
      'OEM assembly line stoppages & penalty chargebacks if shift headcount drops below takt requirement',
      'High rejection rates from untrained visual QC checkers or manual press operators',
      'Buyer social audit findings on overtime limits or un-disclosed apprentice stipends',
    ],
    acsSOPModules: [
      'Pre-screened ITI (Fitter/Welder/Turner/Electrician) & Diploma talent cohorts',
      'Mandatory 5S, Kaizen, and Vernier/Micrometer QC induction prior to shopfloor entry',
      '1/6th trained line-relief bench maintaining 99%+ daily assembly line fill-rates',
    ],
    primaryKpiMetric: 'Daily Line Fill-Rate',
    primaryKpiTarget: '>= 99.2%',
    primaryKpiDesc: 'Zero line-starvation guaranteed through dedicated local ITI recruitment pipelines.',
    procurementChecklist: [
      'Verified ITI trade certificates & pre-deployment practical skill test scores',
      'IATF 16949 training logbook templates & ESD safety compliance',
      'Bank-paid statutory salary register & reliever ratio documentation',
    ],
  }),
  corporate: buildProfile({
    slug: 'corporate',
    name: 'Corporate IT/ITES Campuses & Cleanroom Offices',
    wbRiskContext:
      'Grade-A corporate towers in Salt Lake Sector V, New Town, BKC, Whitefield, and OMR require green-certified Soft IFM, 24x7 HVAC/DG MEP engineers, and unified vendor governance.',
    statutoryRegulations: [
      'Contract Labour (R&A) Act Form-VI & IT-Park Zone-A Statutory Wages',
      'Standardized IFM SOPs & Eco-Compliant Waste Segregation',
      'CEA Electrical Safety Licensing for LT/HT Substation Operators',
      '100% Aadhaar KYC, Police Verification & Bank Payroll Evidence',
    ],
    criticalLiabilities: [
      'Server-room & chiller downtime triggered by uncertified BMS/HVAC utility shifts',
      'Premature depreciation of imported marble/carpet assets from acidic cleaners',
      'Enterprise audit failures if pantry, housekeeping, and MEP sub-vendors default on PF/ESIC',
    ],
    acsSOPModules: [
      'Mechanized ride-on scrubber fleets + biodegradable Green-Seal chemical matrices',
      '24x7 Certified MEP Technicians (HVAC, DG Set, UPS, Plumbing & Fire Systems)',
      'Single-invoice IFM consolidation combining Soft Services, MEP & Corporate Horticulture',
    ],
    primaryKpiMetric: 'Facility Utility Uptime',
    primaryKpiTarget: '99.9%',
    primaryKpiDesc: 'Continuous HVAC, DG power & building MEP uptime verified via digital checklists.',
    procurementChecklist: [
      'Electrical Supervisory/Technician permits for BMS & HT panel staff',
      'MSDS & Green-Seal chemical safety dossiers for marble/glass assets',
      'Monthly PF TRRN & ESIC compliance tracker before invoice sign-off',
    ],
  }),
  hospitals: buildProfile({
    slug: 'hospitals',
    name: 'Hospitals, Pharmaceuticals & Life Sciences',
    wbRiskContext:
      'Healthcare campuses and WHO-GMP pharma units face stringent NABH sterility audits, Biomedical Waste (BMW) segregation fines, and 24x7 cleanroom AHU/medical-gas reliability needs.',
    statutoryRegulations: [
      'NABH Accreditation Sanitation Standards & Bio-Medical Waste Rules 2016',
      'WHO-GMP Cleanroom Gowning & Particulate Control Rules',
      'Clinical Establishments Act & Staff Immunization Mandate',
      'CLRA, State Minimum Wages & 100% ESIC/EPF Compliance',
    ],
    criticalLiabilities: [
      'Hospital-Acquired Infections (HAIs) or failed cleanroom swabs halting OT/pharma lines',
      'PCB legal notices for improper BMW color-coded segregation or sharps handling',
      'Medical-gas/AHU pressure drops compromising ICU or sterile manufacturing rooms',
    ],
    acsSOPModules: [
      'Double-bucket microfiber & hospital-grade sporicidal disinfection SOPs',
      'Immunization-logged ward attendants, GDA assistants & cleanroom packaging hands',
      '24x7 AHU, Chiller, RO Water & Medical Gas MEP Technicians',
    ],
    primaryKpiMetric: 'NABH / GMP Audit Score',
    primaryKpiTarget: '100% Compliant',
    primaryKpiDesc: 'Zero sanitation or BMW non-conformities during state health & pharma inspections.',
    procurementChecklist: [
      'Hepatitis-B & Tetanus vaccination proof for all clinical housekeeping/GDA staff',
      'WHO-GMP cleanroom induction & colour-coded mopping SOP manuals',
      'Dedicated HVAC AHU technician credentials',
    ],
  }),
  'cold-storage': buildProfile({
    slug: 'cold-storage',
    name: 'Cold Storages, Reefer Chains & Food Processing',
    wbRiskContext:
      'Agro cold storages in Hooghly/Bardhaman and FSSAI food lines across India lose throughput rapidly if sub-zero chamber Hamalis lack thermal rotation gear or ammonia/chiller MEP fails.',
    statutoryRegulations: [
      'FSSAI Food Hygiene & Medical Handler Certification Rules',
      'Factories Act Cold-Storage Thermal PPE & Shift Rotation Mandate',
      'ISO 22000 / HACCP Sanitation & Pest Exclusion Records',
      'ESIC, EPF & Seasonal Surge Payroll Compliance',
    ],
    criticalLiabilities: [
      'Frostbite/hypothermia risk and walkouts when loaders enter -20°C without EN 342 suits',
      'Rotten perishables caused by ammonia plant/compressor failures during harvest rush',
      'High-bay racking collisions by inexperienced reach-truck drivers',
    ],
    acsSOPModules: [
      '45-min sub-zero thermal chamber rotation schedules with EN 342 freezer jackets & boots',
      'Certified VNA Reach-Truck & Electric BOPT operators trained in narrow icy aisles',
      '24x7 Chiller, Blast-Freezer & Ammonia Refrigeration MEP Utility Operators',
    ],
    primaryKpiMetric: 'Harvest Dock Clearing SLA',
    primaryKpiTarget: '100% Daily',
    primaryKpiDesc: 'Zero perishable spoilage delays with thermal-suited chamber crews & backup drivers.',
    procurementChecklist: [
      'EN 342 sub-zero PPE provisioning & 45-min rotation roster sheets',
      'Food-handler FSSAI medical cards & pest-control audit logs',
      'Certified reach-truck & refrigeration utility operator licenses',
    ],
  }),
  railways: buildProfile({
    slug: 'railways',
    name: 'Railways, Metro Fabrication & Rolling Stock',
    wbRiskContext:
      'Coach/wagon workshops (Titagarh, Burnpur, Jamalpur, Kapurthala) and Metro depots require EN 15085/RDSO Corten-steel welders, bogie fitters, and Central CLRA compliant statutory billing.',
    statutoryRegulations: [
      'RDSO / EN 15085 Railway Rolling Stock Welding & NDT Norms',
      'Central Labour Commissioner (CLC) CLRA Form-VI Compliance',
      'GeM & Indian Railways Contractor Statutory Wage Guidelines',
      'Form 35 Medicals & 100% Bank-Paid EPF/ESIC Records',
    ],
    criticalLiabilities: [
      'Wagon/coach NDT rejection on Corten-steel bogie side frames & underframes',
      'Railway vigilance audit recoveries if GeM/PSU wage & PF slips show discrepancies',
      'Delay in rolling-stock dispatch milestones costing heavy liquidated damages',
    ],
    acsSOPModules: [
      'EN 15085 / RDSO coupon-tested Corten-steel MIG/FCAW welders & Bogie Fitters',
      'Digital biometric attendance mapped directly to GeM/Railway wage registers',
      'Bundled EOT Crane Riggers, Foremen & QA/QC Diploma Supervisors',
    ],
    primaryKpiMetric: 'Bogie & Frame Weld Pass Rate',
    primaryKpiTarget: '>= 98.5%',
    primaryKpiDesc: 'RDSO-aligned Corten & stainless fabrication quality eliminating rework bottlenecks.',
    procurementChecklist: [
      'Central CLRA Form-VI license covering railway workshop/depot districts',
      'EN 15085 / Corten MIG welder test logs & bogie fitter resumes',
      'GeM-ready EPF/ESIC digital compliance dossier',
    ],
  }),
  'msme-karkhanas': buildProfile({
    slug: 'msme-karkhanas',
    name: 'MSME Engineering Karkhanas & General Factories',
    wbRiskContext:
      'Howrah (Baltikuri/Dasnagar/Liluah), Barjora, Peenya, and Bhosari MSMEs face acute helper attrition and unexpected EPFO Section 7A / Factory Inspector penalties from unorganized labour contractors.',
    statutoryRegulations: [
      'The Factories Act, 1948 & Form 35 Medical Register',
      'CLRA Act Form-V / Form-VI Principal Employer Indemnification',
      '100% GST Input Tax Credit (ITC) Eligible B2B Billing',
      'Zone A / Zone B Statutory Minimum Wages + State LWF',
    ],
    criticalLiabilities: [
      'EPFO Section 7A assessment penalties & back-dated ESIC claims on cash labour',
      'Missed export deadlines from 20–30% Monday morning absenteeism',
      'Machine damage or injury liability due to un-inducted lathe/press helpers',
    ],
    acsSOPModules: [
      'Pre-vetted local helper, machine tender, ITI fitter & welder cohorts on compliant payroll',
      '1/6th trained reliever bench eliminating Monday/post-festival floor shortages',
      'Monthly PF TRRN, ESIC challan & Form 35 compliance folder bundled with GST invoice',
    ],
    primaryKpiMetric: 'Monthly Shift Attendance',
    primaryKpiTarget: '99.1%',
    primaryKpiDesc: 'Steady shopfloor reliability freeing MSME owners from daily contractor chasing.',
    procurementChecklist: [
      'Sample consolidated monthly GST tax invoice + PF/ESIC challan binder',
      'Transparent Zone A/Zone B cost sheet with zero hidden sardar markups',
      'Replacement turnaround SLA within 24 hours',
    ],
  }),
  construction: buildProfile({
    slug: 'construction',
    name: 'Industrial Civil Construction & Infrastructure Works',
    wbRiskContext:
      'Brownfield factory civil expansions, PEB shed erections, and warehouse flooring projects must meet industrial plant PTW rules, height-work safety, and BOCW Cess compliance.',
    statutoryRegulations: [
      'The Building and Other Construction Workers (BOCW) Act 1996',
      'ISMW Act 1979 & CLRA Form-VI Registration',
      'Height-Work Double-Lanyard Harness & Scaffolding Tagging Rules',
      'Minimum Wages Act (Construction & Structural Schedules)',
    ],
    criticalLiabilities: [
      'Plant HSE halting civil expansion work due to missing BOCW registration or safety harnesses',
      'Principal Employer injury claims when migrant civil gangs lack ESIC/WC cover',
      'Rework delays on industrial epoxy flooring, shuttering, and structural bolt-torquing',
    ],
    acsSOPModules: [
      'Licensed Industrial Carpenters, Masons, Epoxy Painters & Structural PEB Erectors',
      'Dedicated DISH/NEBOSH Safety Supervisors enforcing Permit-to-Work inside running factories',
      '100% ESIC/Workmen Compensation & Form 35 height-clearance verified prior to entry',
    ],
    primaryKpiMetric: 'Permit-to-Work Readiness',
    primaryKpiTarget: '100% Day 1',
    primaryKpiDesc: 'Pre-cleared medicals, harnesses & KYC enabling immediate civil/PEB mobilization.',
    procurementChecklist: [
      'Active BOCW & ISMW compliance declarations + Workmen Compensation policy',
      'Height-work medical clearance (vertigo/BP/vision) on Form 35',
      'Scaffolding rigger & industrial painter skill verification',
    ],
  }),
  'industrial-zones': buildProfile({
    slug: 'industrial-zones',
    name: 'SEZs, Industrial Parks & Multi-Tenant Growth Centers',
    wbRiskContext:
      'Industrial clusters across Haldia, Falta SEZ, Bantala, Chakan, Sanand, Sri City, and Peenya require fast local multi-trade replenishment, STP/ETP utility continuity, and SEZ customs/labour compliance.',
    statutoryRegulations: [
      'SEZ Authority / State IDC (WBIDC/MIDC/GIDC/KIADB) Compliance Norms',
      'CLRA Act Form-VI & State Minimum Wage Zone Mapping',
      'Pollution Control Board CETP/ETP Operation & CEA Electrical Norms',
      '100% Electronic Bank Payroll, EPF & ESIC Documentation',
    ],
    criticalLiabilities: [
      'Delayed production scale-up across tenant SMEs due to siloed micro-vendors',
      'Zone-A vs Zone-B minimum wage miscalculations inside peri-urban growth centers',
      'CETP/STP & estate substation outages impacting multiple factory tenants',
    ],
    acsSOPModules: [
      'Cluster talent hubs supplying Welders, Fitters, Electricians, Hamalis & Helpers in 24–48h',
      'Unified estate IFM covering Utilities, STP/WTP, Mechanized Cleaning & Horticulture',
      'Quarterly statutory compliance binder eliminating labour inspection escalations',
    ],
    primaryKpiMetric: 'Cluster Mobilization SLA',
    primaryKpiTarget: '24–48 Hours',
    primaryKpiDesc: 'Rapid multi-trade fulfilment leveraging active district talent benches.',
    procurementChecklist: [
      'Correct Zone-A / Zone-B statutory wage schedule confirmation for industrial estate',
      'Estate-level CLRA license capacity covering tenant ramp-ups',
      'Track record with SEZ & industrial estate anchor manufacturers',
    ],
  }),
};

export function getIndustryRiskProfile(slug: string): IndustryRiskProfile | undefined {
  return INDUSTRY_PAINPOINTS[slug];
}
