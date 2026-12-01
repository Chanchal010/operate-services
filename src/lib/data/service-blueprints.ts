// ============================================================
// OperateServices — Service Operational Blueprints & SOP Engine
// Standard Operating Procedures, deployed equipment, and SLAs
// for all 17 core services across West Bengal
// ============================================================

export interface ServiceBlueprint {
  slug: string;
  name: string;
  sopSteps: Array<{ stepNumber: number; title: string; detail: string }>;
  deployedEquipment: string[];
  personnelProfiles: string[];
  complianceGuarantees: string[];
  reportingCadence: string;
}

export const SERVICE_BLUEPRINTS: Record<string, ServiceBlueprint> = {
  'mig-tig-arc-welder-supply': {
    slug: 'mig-tig-arc-welder-supply',
    name: 'Certified MIG, TIG & 6G ARC Welder Supply',
    sopSteps: [
      { stepNumber: 1, title: '3G/4G/6G Test Coupon Screening', detail: 'Welders pass site-grade structural or pipe welding test coupons evaluated for root penetration and visual/DP quality.' },
      { stepNumber: 2, title: 'Hot-Work Permit & PPE Verification', detail: 'Welders wear FR leather aprons, auto-darkening helmets, and verify fire-blanket isolation + flashback arrestors.' },
      { stepNumber: 3, title: 'WPS / Electrode Baking Discipline', detail: 'Strict adherence to pre-heat temperatures, oven-baked E7018 electrodes, and argon purge flow rates.' },
      { stepNumber: 4, title: 'Daily Joint Log & NDT Sign-Off', detail: 'Engineer/Foreman records daily welder-ID joint stencils for UT/RT traceability.' },
    ],
    deployedEquipment: ['Auto-Darkening Helmets', 'FR Leather Aprons & Gauntlets', 'Steel-Toe Safety Shoes', 'Chipping Hammers & Fillet Gauges'],
    personnelProfiles: ['6G TIG / IBR High-Pressure Pipe Welders', 'CO2 MIG/MAG Structural & Production Welders', '3G/4G SMAW ARC Welders & Gas Cutters'],
    complianceGuarantees: ['CLRA Form-VI registration & Form 35 medical clearance', 'WB Zone A/B, MH Engg & State Minimum Wage parity', 'Monthly EPF ECR challan + ESIC / Workmen Compensation'],
    reportingCadence: 'Daily joint weld progress report, NDT pass %, and certified monthly statutory ECR pack.',
  },
  'millwright-fitter-fabricator-supply': {
    slug: 'millwright-fitter-fabricator-supply',
    name: 'Millwright Fitters, Mechanical Fitters & Fabricators',
    sopSteps: [
      { stepNumber: 1, title: 'LOTO Lockout & Drawing Brief', detail: 'Verify mechanical/electrical isolation under LOTO and review GA/isometric assembly blueprints.' },
      { stepNumber: 2, title: 'Fabrication / Precision Fit-Up', detail: 'Execute structural truss fabrication, flange torqueing, or bearing/shaft dial-gauge alignment.' },
      { stepNumber: 3, title: 'Clearance & Soft-Foot Audit', detail: 'Document radial/axial coupling alignment readings and structural plumb tolerances.' },
      { stepNumber: 4, title: 'Trial Run & Client Engineering Handover', detail: 'Supervised dry-run checks with plant maintenance head.' },
    ],
    deployedEquipment: ['PPE Safety Kit (Helmet, Cut-5 Gloves, Harness)', 'Vernier Calipers & Feeler Gauges (Standard Issue)', 'Flange Alignment & Spanner Kits (Client/Shared)'],
    personnelProfiles: ['Senior Millwright Fitters (MW Fitters)', 'Mechanical & Isometric Pipe Fitters', 'Heavy Structural & Piping Fabricators'],
    complianceGuarantees: ['Highly Skilled / Skilled Engineering Wage Schedule Compliance', 'EPF 13%, ESIC 3.25% & WC Insurance', 'LOTO & Factories Act Safety Rigor'],
    reportingCadence: 'Daily equipment alignment / tonnage logs and biometric shift muster sheets.',
  },
  'khalasi-rigger-crew-supply': {
    slug: 'khalasi-rigger-crew-supply',
    name: 'Khalasi Gangs & Certified Rigger Crews',
    sopSteps: [
      { stepNumber: 1, title: 'Load Weight & Center-of-Gravity Check', detail: 'Calculate load tonnage and select certified wire-rope slings & D-shackles above SWL factor.' },
      { stepNumber: 2, title: 'Zone Barricading & Signal Sync', detail: 'Erect exclusion tape under crane swing path and assign IS 13367 certified signalman.' },
      { stepNumber: 3, title: 'Synchronized Lifting / Shifting', detail: 'Execute coordinated crane hoisting, chain-pulley lifting, or skate rolling under Foreman command.' },
      { stepNumber: 4, title: 'Anchor Placement & Hook Release', detail: 'Set machinery squarely on anchor bolts/cribbing before unclipping load slings.' },
    ],
    deployedEquipment: ['Double-Lanyard Full Body Safety Harnesses', 'Impact Helmets & Metatarsal Steel-Toe Boots', 'High-Vis Vests & Heavy Rigger Gloves'],
    personnelProfiles: ['Seasoned Khalasi Gangs (25–150+ Workmen)', 'SWL-Certified Riggers & Crane Signalmen', 'Erection Foremen & Height-Work Safety Stewards'],
    complianceGuarantees: ['Form 35 Medical Fitness & Height-Work Clearance', 'Day-1 ESIC & Workmen Compensation Policy', 'Exact State Zone Wage + EPF ECR Proof'],
    reportingCadence: 'Daily toolbox talk sheet, gang strength muster & lift-plan attendance.',
  },
  'plant-shutdown-turnaround-manpower': {
    slug: 'plant-shutdown-turnaround-manpower',
    name: 'Plant Shutdown & Turnaround (TAR) Manpower',
    sopSteps: [
      { stepNumber: 1, title: 'Outage Scope & Multi-Trade Roster Freeze', detail: 'Lock exact counts of Welders, Fitters, Riggers, Khalasis, Foremen & Safety Supervisors prior to outage.' },
      { stepNumber: 2, title: '48-Hour Gate Pass & Medical Clearance', detail: 'Pre-submit Form 35 medicals, Aadhaar KYC & ESIC cards so zero hours are lost at plant gate.' },
      { stepNumber: 3, title: '24x7 Shift Execution Under PTW/LOTO', detail: 'Continuous Day/Night shift handovers tracked hourly by Engineer & Diploma Supervisors.' },
      { stepNumber: 4, title: 'Hydrotest, Re-Boxup & Statutory Closeout', detail: 'Complete punch-list closure and final OT-compliant wage & challan settlement.' },
    ],
    deployedEquipment: ['Shutdown Trade PPE Kits', 'Biometric Attendance Terminals', 'Safety Harness & Confined Space Badges'],
    personnelProfiles: ['Multi-Trade Outage Squads (20–300+ Crew)', 'Engineer, Diploma & NEBOSH Safety Supervisors', 'Turnaround Foremen & Welders/Fitters/Khalasis'],
    complianceGuarantees: ['2.0x Factories Act Overtime Transparency', 'Short-Term CLRA / ISMW Clearance', 'Zero Section 7A EPF Liability'],
    reportingCadence: 'Shift-by-shift progress & outage completion report plus final statutory dossier.',
  },
  'industrial-safety-engineering-supervision': {
    slug: 'industrial-safety-engineering-supervision',
    name: 'Foremen, Safety (HSE), Diploma & Engineer Supervisors',
    sopSteps: [
      { stepNumber: 1, title: 'Daily Toolbox Talk & PPE Audit', detail: 'Deliver 10-minute shift safety briefing and inspect harnesses, helmets & welding cables.' },
      { stepNumber: 2, title: 'PTW, LOTO & Blueprint Allocation', detail: 'Distribute work fronts cleanly across welder/fitter/khalasi gangs under active work permits.' },
      { stepNumber: 3, title: 'In-Process QA/QC & Productivity Audit', detail: 'Inspect fit-up gaps, alignment tolerances, and hourly lifting milestones.' },
      { stepNumber: 4, title: 'Client DPR & Billing Reconciliation', detail: 'Submit daily progress measurements and signed biometric attendance.' },
    ],
    deployedEquipment: ['Supervisor PPE Gear', 'Digital DPR & Inspection Tablets', 'Checklist & Permit Logs'],
    personnelProfiles: ['B.Tech Engineer Supervisors', 'Diploma Mechanical/Electrical Supervisors', 'NEBOSH/IOSH Safety Supervisors & Site Foremen'],
    complianceGuarantees: ['ISO 45001:2018 & Factories Act Safety Governance', 'Verified Qualifications & Past Experience Audits', 'EPF, ESIC & Statutory Payroll'],
    reportingCadence: 'Daily DPR, weekly safety audit scorecard, and monthly BOQ reconciliation.',
  },
  housekeeping: {
    slug: 'housekeeping',
    name: 'Corporate Housekeeping & Soft Facility Management',
    sopSteps: [
      { stepNumber: 1, title: 'Soft FM Asset Audit & Chemical Dosing Calibration', detail: 'Flooring surface classification (epoxy, Italian marble, ESD IT tiles) and automated dilution calibration to extend floor & fixture lifecycle ROI.' },
      { stepNumber: 2, title: 'Mechanized Scrubber-Drier & Workspace Cycles', detail: 'High-efficiency mechanized scrubbing of IT corridors, clean shopfloors, executive cabins, and reception atriums with minimal wet-floor downtime.' },
      { stepNumber: 3, title: 'Audit-Ready Restroom & Pantry Hygiene SLAs', detail: 'Digitally logged 10-point washroom sanitization, touchpoint disinfection, and bundled corporate pantry/peon replenishment checks.' },
      { stepNumber: 4, title: 'ESG Waste Segregation & Depreciation Tracking', detail: 'Color-coded stream disposal (wet, dry, recyclable, e-waste/industrial) paired with monthly Soft FM consumption and asset-health reporting.' },
    ],
    deployedEquipment: ['Ride-On & Single-Disc Floor Scrubbers', 'Industrial HEPA Wet & Dry Vacuums', 'Microfiber Color-Coded Soft FM Kits', 'Automated Dilution Dispensers & Janitor Carts', 'Low-VOC Green Seal Certified Surface Agents'],
    personnelProfiles: ['Trained Soft FM technicians & uniformed corporate stewards', 'Certified in ESD IT-park & GMP manufacturing hygiene protocols', 'Police-verified, medically screened, ESI-covered payroll staff', 'Often bundled cleanly with OperateServices office peons, pantry boys & MEP support'],
    complianceGuarantees: ['West Bengal Zone A/B Minimum Wages across IFM & Support Trades', '100% line-item EPF ECR & ESIC remittance with every invoice', 'Solid Waste & Biomedical Compliance Rules 2016', 'Full OSHA-aligned PPE (antiskid boots, nitrile gloves, masks)'],
    reportingCadence: 'QR-coded hourly restroom & shopfloor logs, chemical ROI consumption tracking, and SLA scorecards reviewed via the Integrated Command & Response Hub.',
  },

  janitorial: {
    slug: 'janitorial',
    name: 'Janitorial & Deep Cleaning Services',
    sopSteps: [
      { stepNumber: 1, title: 'Site Inspection & Surface Assessment', detail: 'Surveying marble, granite, epoxy, or tiled floor conditions to determine diamond polishing and cleaning protocols.' },
      { stepNumber: 2, title: 'Heavy Scrubbing & Degreasing', detail: 'Application of high-performance degreasers and mechanical scrubbing of oil stains, grime, and grout build-up.' },
      { stepNumber: 3, title: 'High-Pressure Jet Washing', detail: 'Deep washing of exterior walkways, basements, loading docks, and drain traps with 150-bar pressure jets.' },
      { stepNumber: 4, title: 'Buffing & Surface Crystallization', detail: 'Final diamond-pad crystallization buffing to restore mirror finish on luxury commercial floors.' },
    ],
    deployedEquipment: ['High-Pressure Jet Cleaners (150-200 bar)', 'Heavy-Duty Floor Buffers & Polishers (175 RPM)', 'Industrial Carpet Extraction Machines', 'Upholstery Steam Cleaners', 'Industrial Grout Scrubbers'],
    personnelProfiles: ['Specialized mechanical equipment operators', 'Stone floor restoration and crystallization experts', 'Safety-trained for chemical stripping and industrial cleaning', 'Experienced in post-construction handover deep cleans'],
    complianceGuarantees: ['Statutory skilled/semi-skilled wage compliance', 'Mandatory safety harness and eyewear protocols', '100% PF/ESIC deposit documentation', 'Eco-friendly biodegradable chemical certification'],
    reportingCadence: 'Pre/post photographic handover dossiers, square-footage progress reports, and client sign-off certificates.',
  },

  'pest-control': {
    slug: 'pest-control',
    name: 'Commercial Pest Control Services',
    sopSteps: [
      { stepNumber: 1, title: 'Pest Infestation Survey', detail: 'Thorough mapping of rodent burrows, cockroach harborage zones, termite mud tubes, and fly breeding grounds.' },
      { stepNumber: 2, title: 'Baiting & Targeted Gel Application', detail: 'Strategic placement of odorless cockroach gel baits in pantry cabinets and electrical control panels.' },
      { stepNumber: 3, title: 'Rodent Bait Station Monitoring', detail: 'Installing tamper-proof rodent bait stations along perimeters and monitoring bait consumption every 7 days.' },
      { stepNumber: 4, title: 'Cold Fogging & Residual Spraying', detail: 'Ultra-Low Volume (ULV) cold fogging of basements, garden shrubbery, and drainage lines for mosquito suppression.' },
    ],
    deployedEquipment: ['ULV Cold Fogging Machines', 'Thermal Mosquito Foggers', 'Tamper-Proof Rodent Bait Stations (RBS)', 'Stainless Steel Compression Sprayers', 'Moisture Meters & Termite Drills'],
    personnelProfiles: ['Certified Pest Control Operators licensed by Agriculture / Health Department', 'Knowledgeable in Integrated Pest Management (IPM) protocols', 'Trained in WHO and Central Insecticides Board (CIB) approved chemicals', 'Equipped with chemical cartridge respirators and hazmat overalls'],
    complianceGuarantees: ['Insecticides Act, 1968 compliance', '100% CIB approved chemicals (Bayer, Syngenta grade)', 'FSSAI hygiene audit compliant pest records for food/hospitality', 'Material Safety Data Sheets (MSDS) provided for all formulations'],
    reportingCadence: 'Pest sighting log analysis, bait consumption trends, and monthly pest-free certification.',
  },

  'facade-cleaning': {
    slug: 'facade-cleaning',
    name: 'Facade & Glass Cleaning Services',
    sopSteps: [
      { stepNumber: 1, title: 'Rope & Anchor Point Certification', detail: 'Rigorous inspection of rooftop parapet anchor points, counterweights, and static kernmantle ropes.' },
      { stepNumber: 2, title: 'Ground Safety Exclusion Zone', detail: 'Erecting high-vis warning tape and cones on ground level to protect pedestrians from falling water or tools.' },
      { stepNumber: 3, title: 'Descaling & De-ionized Washing', detail: 'Applying mineral-free pure water and specialist glass descalers to remove hard water stains and pollution film.' },
      { stepNumber: 4, title: 'Streak-Free Squeegee Finish', detail: 'Ergonomic squeegee wiping ensuring crystal-clear optical transparency across architectural glass curtain walls.' },
    ],
    deployedEquipment: ['IRATA-Certified Kernmantle Static Ropes', 'Full-Body Fall Arrest Harnesses & Descenders (Petzl/Camp)', 'Water-Fed Telescopic Carbon Fiber Poles (up to 60 ft)', 'Roof Anchor Weights & Gondola Suspension Systems', 'Reverse Osmosis De-ionized Pure Water Tanks'],
    personnelProfiles: ['IRATA Level 1 / 2 Certified Rope Access Technicians', 'Medical fitness certified for working at extreme heights (above 50m)', 'Trained in self-rescue and high-angle emergency descent', 'Strict zero-alcohol, zero-vertigo certified'],
    complianceGuarantees: ['Directorate of Industrial Safety & Health (DISH) height safety norms', 'Specialized High-Altitude Personal Accident Insurance of ₹15 Lakhs+ per worker', 'Factories Act / Building Construction safety rules', 'Statutory high-skilled wage rates with full EPF/ESIC'],
    reportingCadence: 'Daily drop count logs, weather safety wind-speed checks, and before/after elevation photos.',
  },

  'mep-maintenance': {
    slug: 'mep-maintenance',
    name: 'MEP Maintenance Services',
    sopSteps: [
      { stepNumber: 1, title: 'Daily Plant Room Walkthrough', detail: 'Logging voltage, current, power factor, water pump pressure, chiller flow rates, and DG set battery voltage.' },
      { stepNumber: 2, title: 'Preventive Maintenance (PPM)', detail: 'Carrying out scheduled servicing of air handling units (AHUs), filter cleaning, panel terminal torquing, and grease lubrication.' },
      { stepNumber: 3, title: 'Breakdown Troubleshooting', detail: 'Rapid response team resolving circuit breaker trips, plumbing leaks, or HVAC cooling failures within 20 minutes.' },
      { stepNumber: 4, title: 'Statutory Energy & Safety Logging', detail: 'Maintaining electrical logbooks, diesel stock consumption, earthing pit resistance measurements, and water tank sanitation.' },
    ],
    deployedEquipment: ['Digital Multimeters & Clamp Meters', 'Thermal Imaging Infrared Cameras (FLIR)', 'Earth Resistance Testers & Meggers', 'Plumbing Drain Snakes & Pipe Threading Kits', 'Refrigerant Manifold Gauges & Vacuum Pumps'],
    personnelProfiles: ['Licensed Electrical Supervisors (Workmen Permit Class B/C)', 'Certified HVAC & Chiller Technicians', 'Industrial Plumbers & Pump Mechanics', 'DG Set & Transformer Maintenance Specialists'],
    complianceGuarantees: ['Central Electricity Authority (CEA) Safety Regulations', 'West Bengal Electrical Licensing Board guidelines', 'National Building Code 2016 Building Services norms', 'Statutory technical skilled wage compliance with EPF/ESIC'],
    reportingCadence: 'Daily energy consumption graphs, weekly PPM completion tracker, and monthly equipment uptime index.',
  },

  'manpower-outsourcing': {
    slug: 'manpower-outsourcing',
    name: 'Manpower Outsourcing Services',
    sopSteps: [
      { stepNumber: 1, title: 'Role Profiling & Talent Sourcing', detail: 'Matching candidate skill matrices with client factory/warehouse operational requirements.' },
      { stepNumber: 2, title: 'Background Verification & KYC', detail: 'Aadhaar authentication, bank account linkage, and local police verification of all blue-collar recruits.' },
      { stepNumber: 3, title: 'Induction & EHS Training', detail: 'Mandatory workplace safety, PPE usage, 5S principles, and discipline briefing before deployment.' },
      { stepNumber: 4, title: 'On-Site Roster & Supervisor Management', detail: 'Daily biometric attendance tracking, shift rostering, and instant replacement buffer provisioning.' },
    ],
    deployedEquipment: ['Portable Biometric Thumbprint / Face Attendance Terminals', 'Digital Workforce Management & Shift Planning Portal', 'Standardized Safety Gear (Helmets, Safety Shoes, High-Vis)', 'ID Cards with Dynamic QR Verification'],
    personnelProfiles: ['Skilled Machine Operators, Welders, Electricians, and Fitters', 'Semi-Skilled Assembly Line & Packaging Staff', 'Unskilled Loading, Unloading & Material Handling Crew', 'Dedicated On-Site Floor Labour Supervisors'],
    complianceGuarantees: ['Contract Labour (Regulation & Abolition) Act, 1970 licensing (Form VI)', 'West Bengal Minimum Wages Act (Zone A/B) adherence', '100% PF ECR and ESIC monthly payment challans submitted with invoice', 'Zero legal liability indemnification for Principal Employer'],
    reportingCadence: 'Daily shift headcount reports, monthly attendance muster rolls, and statutory wage credit reconciliations.',
  },

  'placement-services': {
    slug: 'placement-services',
    name: 'Permanent & Temporary Placement Services',
    sopSteps: [
      { stepNumber: 1, title: 'Job Description Calibration', detail: 'Comprehensive intake meeting with client HR to define technical competencies, cultural fit, and salary bands.' },
      { stepNumber: 2, title: 'Multi-Channel Candidate Sourcing', detail: 'Leveraging OperateServices proprietary 25-year Eastern India candidate database, job boards, and referral networks.' },
      { stepNumber: 3, title: 'Technical Screening & Shortlisting', detail: 'Two-tier pre-interview evaluation assessing domain skills, communication ability, and employment stability.' },
      { stepNumber: 4, title: 'Offer Rollout & Retention Tracking', detail: 'Facilitating salary negotiations, background verification, onboarding, and 90-day post-placement follow-up.' },
    ],
    deployedEquipment: ['Applicant Tracking System (ATS)', 'Automated Resume Parsing & Screening Software', 'Psychometric & Skill Testing Platforms', 'Digital Reference Check Verification Tools'],
    personnelProfiles: ['Senior Technical & Executive Recruiters', 'Industry Specialists in Manufacturing, Logistics, IT, and Healthcare', 'Dedicated Account Managers for High-Volume Bulk Hiring', 'Candidate Onboarding & Document Verification Executives'],
    complianceGuarantees: ['Employment Exchange & Labour Department placement guidelines', 'Strict non-disclosure agreements regarding client organizational charts', 'Free candidate replacement guarantee (up to 90 days of joining)', 'Equal opportunity and fair hiring compliance'],
    reportingCadence: 'Weekly candidate pipeline dashboards, interview conversion ratios, and time-to-hire metric reviews.',
  },

  'payroll-management': {
    slug: 'payroll-management',
    name: 'Payroll & Compliance Management',
    sopSteps: [
      { stepNumber: 1, title: 'Attendance & Variable Ingestion', detail: 'Synchronizing biometric logs, overtime hours, leave records, and performance bonuses by the 25th of every month.' },
      { stepNumber: 2, title: 'Statutory Computation Engine', detail: 'Automated calculation of Basic, DA, HRA, PF (12%), ESIC (0.75%/3.25%), Professional Tax (PT), and TDS.' },
      { stepNumber: 3, title: 'Direct Bank NEFT/RTGS Disbursals', detail: 'One-click encrypted salary disbursement directly into employee bank accounts on the 1st of every month.' },
      { stepNumber: 4, title: 'Challan Generation & Filing', detail: 'Timely filing of EPFO ECR, ESIC returns, West Bengal PT Form VIII, and issuance of digital Form 16s.' },
    ],
    deployedEquipment: ['Cloud-Based Payroll & HRMS Software', 'Direct Bank API Integration for Bulk NEFT Disbursals', 'Self-Service Employee Mobile App for Payslip Downloads', 'Automated Statutory Challan Filing Bot'],
    personnelProfiles: ['Certified Payroll Managers & Chartered Accountants', 'Labour Law Compliance Legal Specialists', 'Employee Helpdesk Support Executives', 'Payroll Audit & Statutory Verification Officers'],
    complianceGuarantees: ['Employees Provident Funds & MP Act, 1952 compliance', 'Employees State Insurance Act, 1948 compliance', 'West Bengal State Tax on Professions, Trades, Callings and Employments Act, 1979', 'Payment of Wages Act, 1936 & Minimum Wages Act, 1948'],
    reportingCadence: 'Monthly salary register, bank disbursement confirmation receipts, and filed PF/ESIC/PT challan dossiers.',
  },

  horticulture: {
    slug: 'horticulture',
    name: 'Horticulture & Landscaping Services',
    sopSteps: [
      { stepNumber: 1, title: 'Soil & Micro-Climate Assessment', detail: 'Testing soil pH, drainage capacity, sun exposure, and choosing resilient native flora suited for Bengal weather.' },
      { stepNumber: 2, title: 'Lawn Mowing & Turf Care', detail: 'Weekly synchronized lawn mowing, aeration, edge trimming, and dethatching to maintain lush green carpets.' },
      { stepNumber: 3, title: 'Tree Pruning & Shrub Sculpting', detail: 'Seasonal pruning of avenue trees, hedge topiaries, and removing hazardous deadwood before monsoon gales.' },
      { stepNumber: 4, title: 'Organic Nutrition & Pest Defense', detail: 'Scheduled application of vermicompost, bone meal, neem-cake extract, and drip irrigation scheduling.' },
    ],
    deployedEquipment: ['Ride-On and Self-Propelled Rotary Lawn Mowers', 'Electric & Petrol Hedge Trimmers', 'Telescopic Tree Pruners & Chainsaws', 'Drip & Sprinkler Irrigation Timers', 'Motorized Knapsack Sprayers for Organic Nutrients'],
    personnelProfiles: ['Degree-Qualified Horticulturalists & Landscape Architects', 'Trained Corporate Gardeners (Malis) with 5+ years experience', 'Arborists skilled in tree conservation and high-branch trimming', 'Indoor plant care specialists managing boardroom air-purifying foliage'],
    complianceGuarantees: ['Environment Protection Act & Local Municipal Green Cover norms', 'West Bengal Minimum Wages (Agricultural / Horticultural sphere)', '100% EPF and ESIC contribution remittance', 'Safe usage of non-toxic eco-friendly organic inputs'],
    reportingCadence: 'Monthly lawn health index, seasonal planting schedule, and botanical inventory updates.',
  },

  'warehouse-manpower-supply': {
    slug: 'warehouse-manpower-supply',
    name: 'Warehouse Logistics Staffing & Helper Manpower',
    sopSteps: [
      { stepNumber: 1, title: 'WMS Role Profiling & Surge Staging', detail: 'Mapping bay volume to exact picker, packer, scanner, and MHE forklift operator headcount from regional logistics benches.' },
      { stepNumber: 2, title: 'Aadhaar KYC & Anti-Shrinkage Briefing', detail: 'Pre-deployment verification, pocketless uniform issuance, and standard 5S warehouse aisle training.' },
      { stepNumber: 3, title: 'RF-Scan Pick & Container Destuffing Execution', detail: 'Shift-wise execution across inbound docks, put-away bins, cold rooms, and dispatch staging lanes.' },
      { stepNumber: 4, title: 'Biometric Attendance & Throughput Audit', detail: 'Turnstile biometric sync feeding digital muster rolls, 1/6th reliever tracking, and shift-end challan reconciliation.' },
    ],
    deployedEquipment: ['Biometric Attendance Terminals', 'Safety Shoes (IS 15298) & High-Vis Vests', 'Cut-Resistant Nitrile Handling Gloves', 'Portable Hand Trolleys & Stretch-Wrap Dispensers', 'Walkie-Talkie Supervisor Coordination Radios'],
    personnelProfiles: ['RF-Gun Pickers, Packers & Inventory Sorters', 'Licensed Reach-Truck & Forklift (MHE) Operators', 'Inbound Container Destuffing & Palletizing Crews', 'On-Site Shift Supervisors & Dispatch Coordinators'],
    complianceGuarantees: ['CLRA Form-V license with Principal Employer indemnification', 'West Bengal Zone A/B minimum wages bank-credited by 7th', 'Day-1 ESIC injury cover & 13% EPFO ECR monthly reconciliation', '16.67% trained reliever buffer eliminating illegal overtime'],
    reportingCadence: 'Shift-wise bay attendance, hourly box/pallet throughput logs, and monthly statutory compliance dossier.',
  },

  'industrial-factory-workers': {
    slug: 'industrial-factory-workers',
    name: 'Industrial Factory Labor & Technical Machine Operators',
    sopSteps: [
      { stepNumber: 1, title: 'ITI Skill Assessment & Form 35 Medical Check', detail: 'Trade testing for CNC, lathe, press, welding, or assembly roles paired with registered Factory Act surgeon fitness certification.' },
      { stepNumber: 2, title: 'DISH Safety & LOTO Floor Induction', detail: 'Mandatory pre-shift training on machine safety interlocks, Lockout/Tagout (LOTO), PPE usage, and shopfloor emergency stops.' },
      { stepNumber: 3, title: 'Production Line Shift Deployment', detail: 'Continuous 8-hour rotational shifts supervised by OperateServices floor marshalls aligned to target batch production quotas.' },
      { stepNumber: 4, title: 'Form-B Register & Statutory Reconciliation', detail: 'Daily overtime compliance tracking (Sec 59 double rate), bank wage transfer, and EPF/ESIC UAN credit filing.' },
    ],
    deployedEquipment: ['ANSI Z87.1 Safety Goggles & Hard Hats (IS 2925)', 'Leather Welding Aprons, Heat Gloves & Ear Muffs', 'Oil/Acid Resistant Steel-Toe Work Boots', 'Biometric Shift Terminals & Shopfloor Job Cards'],
    personnelProfiles: ['Certified CNC, Lathe & Hydraulic Press Operators', 'ITI Welders (ARC, MIG, TIG) & Maintenance Fitters', 'Semi-Skilled Assembly, Bottling & Grading Staff', 'General Karkhana Helpers & Raw Material Feeders'],
    complianceGuarantees: ['Factories Act 1948 & West Bengal Factories Rules compliance', 'Valid Form 35 Medical Certificates before floor deployment', '100% EPF (13%), ESIC (3.25%), Bonus (8.33%) & WB LWF', 'Complete Principal Employer insulation under CLRA Section 21'],
    reportingCadence: 'Daily shift attendance muster, line safety incident zero-logs, and monthly UAN/ESIC audit packs.',
  },

  'loading-unloading-labour': {
    slug: 'loading-unloading-labour',
    name: 'Warehouse Loading, Unloading & Hamali Labour Contractors',
    sopSteps: [
      { stepNumber: 1, title: 'Hamali Gang Assembly & Bay Allocation', detail: 'Staging experienced 6-to-12 worker loading squads with shift mukaddam (gang leader) at designated truck/rail bays.' },
      { stepNumber: 2, title: 'Container Seal & Vehicle Safety Chocking', detail: 'Placement of wheel chocks, ramp leveler inspection, and photographic container seal verification prior to door opening.' },
      { stepNumber: 3, title: 'Tonnage / Carton Stacking & Lorry Loading', detail: 'Damage-free manual or pallet-jack loading/destuffing in interlocking layers across sacks, cartons, drums, or crates.' },
      { stepNumber: 4, title: 'Challan Reconciliation & CLRA Form-V Signoff', detail: 'Count verification with warehouse supervisor, tonnage/piece log sign-off, and digital muster closure.' },
    ],
    deployedEquipment: ['Wheel Chocks & Mobile Dock Plates', 'Heavy-Duty Hand Trolleys & Pallet Jacks', 'Reinforced Shoulder Pads, Back-Support Belts & Gripped Gloves', 'Steel-Toe Safety Footwear & Fluorescent Vests'],
    personnelProfiles: ['Experienced Godown Mutia & Hamali Mazdoor Squads', 'Cold-Storage Thermal Suit Loading Hands', 'Container Stuffing/Destuffing Specialists', 'Gang Supervisors (Mukaddams) managing bay turnarounds'],
    complianceGuarantees: ['CLRA Form-V registered contract labour gang supply', 'Full ESIC medical & Workmen Compensation trauma cover', '13% EPF + 8.33% Bonus + WB Zone A/B minimum wages', 'Zero cash middleman leakage — direct worker bank transfers'],
    reportingCadence: 'Daily truck turnaround sheet, tonnage/carton count register, and monthly ECR compliance file.',
  },

  'industrial-electrician-contractors': {
    slug: 'industrial-electrician-contractors',
    name: 'Industrial & Commercial Electrician Contractors (HT/LT)',
    sopSteps: [
      { stepNumber: 1, title: 'Electrical LOTO & Voltage Isolation Audit', detail: 'De-energizing panels under Lockout/Tagout tags, insulated mat verification, and arc-flash PPE donning.' },
      { stepNumber: 2, title: 'Transformer, HT/LT Switchgear & DG Set PPM', detail: 'Checking transformer oil levels, tightening busbar lugs, inspecting APFC capacitors, and testing AMF DG auto-start.' },
      { stepNumber: 3, title: 'Rapid Breakdown & Earth-Fault Rectification', detail: 'Sub-15 minute fault isolation on VFD trips, MCC starter burnouts, and commercial lighting distribution boards.' },
      { stepNumber: 4, title: 'CEA Statutory Logbook & Energy Signoff', detail: 'Hourly voltage/ampere/PF logging, earth-pit megger values, and diesel run-hour audit reports.' },
    ],
    deployedEquipment: ['Fluke Digital Clamp Meters & True-RMS Multimeters', 'Infrared Thermal Imaging Cameras & Earth Meggers', '11kV Insulated Gloves, Arc-Flash Shields & Rubber Mats', 'LOTO Padlock Kits, Hydraulic Lug Crimpers & Insulated Tools'],
    personnelProfiles: ['Govt. Licensed Wireman Permit & Supervisor Permit Holders', 'HT/LT Panel, VCB/ACB & Busbar Maintenance Electricians', 'Diesel Generator (DG Set) & Synchronizing Panel Operators', 'Industrial Motor, Starter & Lighting Shift Wiremen'],
    complianceGuarantees: ['Central Electricity Authority (CEA) Safety Regulations adherence', 'West Bengal Electrical Licensing Board permit verification', 'Skilled Category Statutory Wages + 13% EPF + ESIC/WC Insurance', 'Strict Permit-to-Work (PTW) documentation on every site'],
    reportingCadence: 'Hourly electrical parameter log sheets, weekly IR thermography alerts, and monthly PPM health report.',
  },

  'commercial-plumbing-contractors': {
    slug: 'commercial-plumbing-contractors',
    name: 'Commercial Plumbing, Pipeline & STP/WTP Operator Staffing',
    sopSteps: [
      { stepNumber: 1, title: 'Pipeline Network & Utility Header Inspection', detail: 'Morning pressure gauge checks on borewell risers, booster pumps, RO plants, fire-hydrant wet risers, and overhead tanks.' },
      { stepNumber: 2, title: 'STP / WTP / ETP Daily Water Quality Testing', detail: 'Dosing alum/hypochlorite, monitoring MLSS/pH/TDS levels, cleaning bar screens, and logging pump amperages.' },
      { stepNumber: 3, title: 'Valve Repair, Pipe Joining & Drain Clearance', detail: 'Preventive gasket replacements, CPVC/GI/MS pipe threading, motorized drain snake rodding, and flush-valve calibration.' },
      { stepNumber: 4, title: 'PCB Effluent & Consumption Register Signoff', detail: 'Recording treated water reuse volumes, tank chlorination logs, and preventive valve checklists.' },
    ],
    deployedEquipment: ['Motorized Drain Cleaning Auger Snakes & Jetters', 'GI/MS Pipe Threading, CPVC Fusion & Flange Wrench Kits', 'Hydro-Testing Pressure Pumps & Flow Meters', 'Digital pH/TDS Testers & Confined-Space Gas Monitors'],
    personnelProfiles: ['Commercial Plumbers & Industrial Pipeline Fitters', 'STP, WTP & ETP Treatment Plant Shift Operators', 'Hydro-Pneumatic & Fire-Hydrant Pump Mechanics', 'Multi-Utility Sanitary & Washroom Maintenance Plumbers'],
    complianceGuarantees: ['WB Pollution Control Board STP/ETP operating logbook alignment', 'Confined-space safety harness & gas-detector SOP enforcement', 'Skilled/Semi-Skilled WB minimum wage + 13% EPF + ESIC', 'Zero subcontracting leakage — 100% OperateServices payroll staff'],
    reportingCadence: 'Daily water supply & STP/WTP parameter logbooks, leak-closure tracker, and monthly spares utilization sheet.',
  },

  'hvac-ac-maintenance-staffing': {
    slug: 'hvac-ac-maintenance-staffing',
    name: 'Commercial HVAC, Chiller & Cold Storage AC Technicians',
    sopSteps: [
      { stepNumber: 1, title: 'Chiller, Cooling Tower & AHU Walkthrough', detail: 'Recording chilled-water supply/return temps, condenser approach temperatures, refrigerant pressures, and cold-room setpoints.' },
      { stepNumber: 2, title: 'Coil Cleaning, Belt Tensioning & Filter PPM', detail: 'Weekly high-pressure AHU filter washing, blower belt tension checks, cooling tower basin descaling, and VRF drain flushing.' },
      { stepNumber: 3, title: 'Refrigeration Fault & Temperature Spike Response', detail: 'Nitrogen leak pressure testing, copper brazing, vacuum pulling, refrigerant top-up, and compressor relay replacement.' },
      { stepNumber: 4, title: 'BMS Thermal Compliance & Energy Logging', detail: 'Compiling cleanroom / cold-storage continuous temperature charts and chiller kW/TR efficiency audits.' },
    ],
    deployedEquipment: ['Digital Refrigerant Manifold Gauges & Two-Stage Vacuum Pumps', 'Oxy-Acetylene Brazing Torches & Leak Detectors', 'Anemometers, Psychrometers & Clamp Ammeters', 'High-Pressure Coil Jet Washers & Fin Combs'],
    personnelProfiles: ['Screw/Centrifugal Chiller Plant Shift Operators', 'Cold Storage Ammonia/Freon Refrigeration Technicians', 'VRF/VRV, Ductable & Split AC AMC Mechanics', 'AHU, FCU & Cleanroom HVAC Balancing Technicians'],
    complianceGuarantees: ['Ozone-depleting/HFC safe refrigerant handling practices', 'Cold-chain FSSAI / WHO GDP temperature log discipline', 'Skilled HVAC technician WB statutory wages with EPF & ESIC', '24x7 critical server-room & cold-storage standby rosters'],
    reportingCadence: '2-hourly chiller/cold-room temp logs, quarterly condenser descaling reports, and monthly uptime KPI deck.',
  },

  'carpentry-painting-civil-labour': {
    slug: 'carpentry-painting-civil-labour',
    name: 'Industrial Carpentry, Shed Painting & Civil Maintenance Labour',
    sopSteps: [
      { stepNumber: 1, title: 'Scope Survey & Material / PPE Mobilization', detail: 'Measuring wooden crate dimensions, epoxy floor surface cracks, or corporate partition hardware requirements.' },
      { stepNumber: 2, title: 'Surface Prep, Precision Joinery or Epoxy Coat', detail: 'Scarifying concrete slabs, primer-sealing factory trusses, cutting ISPM-15 export crates, or refitting modular desks.' },
      { stepNumber: 3, title: 'Work-at-Height Safety & Fume Ventilation Check', detail: 'Enforcing full-body safety harnesses above 6 ft and organic-vapor masks during PU/epoxy coating shifts.' },
      { stepNumber: 4, title: 'Cure Inspection & Client Snag Clearance', detail: 'Walking finished zones with plant/admin engineer, clearing debris, and signing job completion sheets.' },
    ],
    deployedEquipment: ['Industrial Nail Guns, Circular Saws & Mitre Cutters', 'Airless Paint Sprayers, Epoxy Rollers & Floor Scarifiers', 'Full-Body Height Harnesses, Scaffolding Tags & Masks', 'Drill/Driver Kits, Spirit Levels & Masonry Trowels'],
    personnelProfiles: ['Export Packing Crate & Pallet Carpenters', 'Industrial Epoxy Floor & Shed Structural Painters', 'Commercial Furniture, Lock, Hinge & Partition Carpenters', 'Masons, Plasterers, Waterproofers & Civil Helpers'],
    complianceGuarantees: ['DISH Height-Safety & Scaffolding Inspection adherence', 'WB Minimum Wages (Skilled Artisan vs Unskilled Helper tiers)', 'Mandatory ESIC & Group Accident policy before ladder/roof entry', '100% EPF ECR & Form-V CLRA contractor shield'],
    reportingCadence: 'Daily area-covered/crates-built tracker, safety toolbox talk attendance, and completion snag sign-offs.',
  },

  'office-support-peon-pantry-staff': {
    slug: 'office-support-peon-pantry-staff',
    name: 'Corporate Office Boys, Peons, Pantry & Facility Support Staff',
    sopSteps: [
      { stepNumber: 1, title: 'Morning Briefing & Pantry/Floor Readiness', detail: 'Roll-call turnout check at 08:30 AM, sanitization of coffee/tea vending machines, boardroom water setup, and stationery restock.' },
      { stepNumber: 2, title: 'Desk Hospitality, Courier & Document Routing', detail: 'Courteous guest refreshment service, inter-department file dispatch, mailroom couriers, and photocopying support.' },
      { stepNumber: 3, title: 'Hourly Restroom Inspection & Scrap Segregation', detail: 'Checked washroom odor/consumable sweeps and wet/dry/recyclable waste movement to designated collection bins.' },
      { stepNumber: 4, title: 'End-of-Day Appliance Switch-Off & Signoff', detail: 'Powering down pantry boilers, securing stationery closets, and submitting supervisor daily checklist.' },
    ],
    deployedEquipment: ['Crisp Corporate Waistcoats, Caps & Food-Grade Gloves', 'Microfiber Boardroom Wiping Cloths & Service Trays', 'Restroom Inspection Log Cards & Replenishment Trolleys', 'Color-Coded Waste Bags & Mailroom Dispatch Registers'],
    personnelProfiles: ['Groomed Corporate Office Boys & Executive Peons', 'Trained Pantry Stewards & Boardroom Hosts', 'Dedicated Restroom Janitors & Hygiene Attendants', 'Office Scrap Handlers, Mailroom & Banking Runners'],
    complianceGuarantees: ['100% Aadhaar KYC & Local Police Antecedent Verification', 'Minimum Wages Act (Commercial Establishment) Zone A/B parity', 'On-time 7th-of-month NEFT bank salary + EPF/ESIC credit', 'Immediate trained reliever cover within 2 hours for leave/absence'],
    reportingCadence: 'Hourly washroom checklists, pantry consumable usage logs, and monthly statutory attendance sheets.',
  },

  'commercial-shifting-relocation-labour': {
    slug: 'commercial-shifting-relocation-labour',
    name: 'Commercial Office Moving, Heavy Machinery & Warehouse Shifting Crew',
    sopSteps: [
      { stepNumber: 1, title: 'Pre-Move Inventory Tagging & Rigging Plan', detail: 'Barcode-tagging IT workstations, dismantling glass partitions, or calculating center-of-gravity & crane sling capacity for heavy machines.' },
      { stepNumber: 2, title: 'Protective Wrapping & Controlled Dismantling', detail: 'Anti-static bubble-wrapping servers/monitors, unbolting heavy warehouse pallet racks, and securing loose cables/drawers.' },
      { stepNumber: 3, title: 'Multi-Crew Loading, Skate Moving & Transit', detail: 'Synchronized trolley movement via freight lifts/ramps using hydraulic pallet jacks, crowbars, machine skates, and lashing belts.' },
      { stepNumber: 4, title: 'Floor Placement, Rack Re-Bolting & Handover', detail: 'Positioning desks, servers, or factory machinery per floor CAD layout, torque-tightening anchors, and clearing packing scrap.' },
    ],
    deployedEquipment: ['Heavy Machinery Rollers/Skates, Hydraulic Jacks & Chain Pulleys', 'Pallet Trucks, Stair-Climbing Dollies & Ratchet Lashing Straps', 'Anti-Static Bubble Rolls, Corrugated Sheets & Stretch Film', 'Cordless Impact Wrenches, Allen Keys & Crate-Sealing Tools'],
    personnelProfiles: ['Industrial Rigging Foremen & Heavy Equipment Movers', 'Corporate Workstation & IT Rack Shifting Technicians', 'Warehouse Racking Dismantling & Reinstallation Mechanics', 'Uniformed Bulk Packing & Container Loading Helpers'],
    complianceGuarantees: ['CLRA coverage with mandatory ESIC & Group Accident Insurance', 'Supervisor-led Toolbox Talk & pinch-point safety briefings', 'Strict Non-Disclosure (NDA) discipline for IT/banking moves', 'Clear invoice & bank-paid wage parity with statutory dues'],
    reportingCadence: 'Zone-by-zone asset tagging manifest, hour-by-hour shift progress logs, and damage-free completion signoff.',
  },
};

export function getServiceBlueprint(slug: string): ServiceBlueprint | undefined {
  return SERVICE_BLUEPRINTS[slug];
}
