// ============================================================
// OperateServices — Location × Service Dynamic FAQ Engine
// Drives FAQPage JSON-LD on all 12,500+ PSEO pages
// Keywords from SEO Research Report integrated
// ============================================================

import { WB_EXTRA_LOCAL_ZONES } from "./data/wb-local-zones";
import { MH_EXTRA_LOCAL_ZONES } from "./data/mh-local-zones";
import { KA_EXTRA_LOCAL_ZONES } from "./data/ka-local-zones";
import { WB_WAGES_ZONE_A, WB_WAGES_ZONE_B, WB_CURRENT_PERIOD } from "./wb-wages";
import { MH_WAGES_ZONE_I, MH_WAGES_ENG_ZONE_I, MH_CURRENT_PERIOD } from "./mh-wages";
import { KA_WAGES_ZONE_1, KA_CURRENT_PERIOD } from "./ka-wages";

export interface FAQ {
  question: string;
  answer: string;
}

export interface FaqContext {
  cityName: string;
  stateName: string;
  serviceSlug: string;
  serviceName: string;
  serviceShortName: string;
  schemaType: string;
}

export function generateServiceCityFaqs(ctx: FaqContext): FAQ[] {
  const { cityName, stateName, serviceName, serviceShortName, serviceSlug } = ctx;
  const isFabricationOrShutdown = [
    'mig-tig-arc-welder-supply',
    'millwright-fitter-fabricator-supply',
    'khalasi-rigger-crew-supply',
    'plant-shutdown-turnaround-manpower',
    'industrial-safety-engineering-supervision',
  ].includes(serviceSlug);
  const isFacility = [
    'housekeeping',
    'janitorial',
    'pest-control',
    'facade-cleaning',
    'mep-maintenance',
    'industrial-electrician-contractors',
    'commercial-plumbing-contractors',
    'hvac-ac-maintenance-staffing',
    'office-support-peon-pantry-staff',
  ].includes(serviceSlug);
  const isManpower = [
    'manpower-outsourcing',
    'placement-services',
    'payroll-management',
    'warehouse-manpower-supply',
    'industrial-factory-workers',
    'loading-unloading-labour',
    'carpentry-painting-civil-labour',
    'commercial-shifting-relocation-labour',
  ].includes(serviceSlug);

  const baseFaqs: FAQ[] = [
    isFabricationOrShutdown ? {
      question: `Are OperateServices ${serviceShortName} personnel in ${cityName} trade-tested & CLRA licensed?`,
      answer: `Yes. Every welder, millwright fitter, fabricator, rigger, and Khalasi deployed in ${cityName}, ${stateName} undergoes workshop coupon/skill testing, Form 35 medical clearance, and Aadhaar KYC verification. OperateServices operates under valid CLRA Form-VI licenses, Factories Act OH&S & PTW safety protocols, and 100% EPF/ESIC statutory coverage.`
    } : {
      question: `Is OperateServices CLRA Form-VI & Factories Act certified for ${serviceName} in ${cityName}?`,
      answer: `Yes. OperateServices is CLRA Form-VI and Factories Act compliant, ensuring that all ${serviceName} delivered in ${cityName}, ${stateName} meet documented industrial quality and safety management standards.`
    },
    // FAQ 2 — Deployment speed
    {
      question: `How quickly can OperateServices mobilize ${serviceShortName} personnel in ${cityName}?`,
      answer: `OperateServices mobilizes trade-tested ${serviceShortName} teams in ${cityName} within 48–72 hours for planned contracts. For urgent plant shutdowns, rotary kiln outages, or line ramp-ups in ${stateName}, rapid deployment squads mobilize within 24–48 hours with pre-cleared gate-pass dossiers.`
    },
    // FAQ 3 — Cost / Pricing
    {
      question: `What is the monthly cost of ${serviceName} in ${cityName}?`,
      answer: `The monthly cost of ${serviceName} in ${cityName} depends on skill tier, shift timings, statutory ${stateName} minimum wage zones, and contract duration. OperateServices provides transparent itemized quotations covering basic wages, VDA, EPF (13.00%), ESIC (3.25% or WC), Bonus (8.33%), PPE kits, and 100% GST-ITC eligible invoicing.`
    },
    // FAQ 4 — Statutory compliance
    {
      question: `Does OperateServices handle PF, ESIC, and Minimum Wage compliance in ${cityName}?`,
      answer: `Absolutely. OperateServices serves as complete Employer-of-Record under CLRA Act, managing Provident Fund (EPF TRRN/ECR), ESIC, Labour Welfare Fund, Bonus Act, and ${stateName} statutory minimum wages in ${cityName}, protecting the Principal Employer from Section 7A and Section 21(4) liability.`
    },
    // FAQ 5 — Service-specific / industries
    {
      question: `Which industrial sectors does OperateServices serve with ${serviceName} in ${cityName}?`,
      answer: `OperateServices serves integrated steel plants, captive power stations, refineries, cement kilns, engineering foundries, automotive OEMs, 3PL warehouses, Grade-A IT parks, and NABH hospitals across ${cityName} and ${stateName}.`
    },
  ];

  void isFacility;

  if (serviceSlug === 'mig-tig-arc-welder-supply') {
    baseFaqs.push({
      question: `What welding positions and alloys can your welders in ${cityName} execute?`,
      answer: `OperateServices deploys 3G, 4G, and 6G IBR / ASME Sec IX tested MIG (CO2), TIG (GTAW), FCAW, and SMAW welders experienced in carbon steel, SS 304/316, Corten steel, and boiler tubes with <2% radiography rework SLAs in ${cityName}.`
    });
  } else if (serviceSlug === 'millwright-fitter-fabricator-supply') {
    baseFaqs.push({
      question: `Do your Millwright Fitters & Fabricators in ${cityName} read isometric and GA drawings?`,
      answer: `Yes. Our Millwright Fitters handle dial-gauge turbine, pump, and gearbox alignment, whereas our Structural Fabricators and Pipe Fitters execute blueprint layout, beveling, and spool fit-up in ${cityName}.`
    });
  } else if (serviceSlug === 'khalasi-rigger-crew-supply') {
    baseFaqs.push({
      question: `Can OperateServices deploy 50 to 100+ Khalasis and certified Riggers in ${cityName}?`,
      answer: `Yes. We mobilize high-volume Khalasi & SWL Rigger gangs (up to 75–100+ workmen per site) across ${cityName} for heavy machinery shifting, EOT crane slinging, chain-pulley erection, and furnace roll changes.`
    });
  } else if (serviceSlug === 'plant-shutdown-turnaround-manpower') {
    baseFaqs.push({
      question: `Can you bundle Welders, Fitters, Khalasis & Safety Supervisors for a shutdown in ${cityName}?`,
      answer: `Yes. We deploy turnkey Annual Turnaround (TAR) teams combining 6G Welders, MW Fitters, Pipe Fitters, Riggers, Khalasis, Helpers, Foremen, and NEBOSH/DISH Safety Supervisors across ${cityName} on 24x7 back-to-back shifts.`
    });
  } else if (serviceSlug === 'industrial-safety-engineering-supervision') {
    baseFaqs.push({
      question: `What qualifications do your Site & Safety Supervisors in ${cityName} hold?`,
      answer: `We deploy BE/BTech Engineer Supervisors, Mechanical/Electrical Diploma Supervisors, experienced Erection Foremen, and DISH/NEBOSH/IOSH Safety Officers enforcing PTW, LOTO, toolbox talks, and daily DPRs in ${cityName}.`
    });
  } else if (serviceSlug === 'housekeeping') {
    baseFaqs.push({
      question: `How quickly can OperateServices deploy housekeeping staff for a new corporate office in ${cityName}?`,
      answer: `OperateServices can deploy trained, uniformed corporate housekeeping staff in ${cityName} within 48–72 hours for standard office setups. For large corporate campuses or hospitals in ${stateName}, we conduct a pre-deployment site survey to create a customized cleaning schedule and staffing plan at no extra cost.`
    });
  } else if (serviceSlug === 'loading-unloading-labour' || serviceSlug === 'warehouse-manpower-supply') {
    baseFaqs.push({
      question: `Can OperateServices supply bulk hamali, loading-unloading labour, and warehouse packers in ${cityName}?`,
      answer: `Yes. OperateServices supplies bulk contract gangs (10 to 300+ workers per shift) for container stuffing/destuffing, truck loading/unloading, pallet jack movement, godown stacking, and e-commerce sortation across ${cityName}, ${stateName}. Every worker is covered under ESIC (3.25%), EPF (13%), safety PPE, and shift attendance logs.`
    });
  } else if (serviceSlug === 'industrial-electrician-contractors') {
    baseFaqs.push({
      question: `Do your industrial electricians in ${cityName} hold valid wireman permits for HT/LT panels and DG sets?`,
      answer: `Yes. All OperateServices industrial electricians and DG operators deployed in ${cityName} possess valid ITI trade certificates and West Bengal/state Wireman Licensing Board permits for 415V/11kV HT/LT panels, AMF/DG changeover maintenance, capacitor banks, and factory shift troubleshooting.`
    });
  } else if (serviceSlug === 'commercial-plumbing-contractors') {
    baseFaqs.push({
      question: `Can OperateServices provide licensed industrial plumbers and STP/WTP operators in ${cityName}?`,
      answer: `Yes. OperateServices deploys experienced pipeline fitters, commercial maintenance plumbers, STP/WTP/ETP plant operators, and fire-hydrant piping technicians for factories, warehouses, hospitals, and corporate campuses in ${cityName}, ${stateName}.`
    });
  } else if (serviceSlug === 'hvac-ac-maintenance-staffing') {
    baseFaqs.push({
      question: `Does OperateServices staff HVAC chiller technicians and cold storage refrigeration mechanics in ${cityName}?`,
      answer: `Yes. We provide on-site residential shift HVAC technicians, VRF/VRV AC mechanics, AHU duct cleaners, and industrial refrigeration mechanics for cold storages, pharma depots, hospitals, and commercial towers across ${cityName}.`
    });
  } else if (serviceSlug === 'industrial-factory-workers') {
    baseFaqs.push({
      question: `What karkhana and factory worker categories does OperateServices deploy in ${cityName}?`,
      answer: `In ${cityName}, OperateServices supplies general karkhana helpers, production line feeders, packaging machine operators, ITI welders (ARC/MIG/TIG), fabricators, CNC/lathe helpers, and quality sorting staff under CLRA third-party payroll with zero principal-employer legal risk.`
    });
  } else if (serviceSlug === 'carpentry-painting-civil-labour') {
    baseFaqs.push({
      question: `Can we hire industrial crate carpenters, epoxy floor crew, and civil maintenance labour in ${cityName}?`,
      answer: `Yes. OperateServices provides export wooden-crate packing carpenters, modular office furniture repair carpenters, industrial shed painters, epoxy warehouse floor coating crews, and masonry civil repair teams in ${cityName} on AMC or project contracts.`
    });
  } else if (serviceSlug === 'office-support-peon-pantry-staff') {
    baseFaqs.push({
      question: `Are OperateServices office boys, peons, and pantry staff in ${cityName} police-verified and uniformed?`,
      answer: `Yes. Every office boy, dak runner, pantry attendant, and reception support staff deployed in ${cityName} undergoes strict antecedent verification, hygiene orientation, and uniform onboarding under monthly PF/ESIC payroll.`
    });
  } else if (serviceSlug === 'commercial-shifting-relocation-labour') {
    baseFaqs.push({
      question: `Does OperateServices handle corporate office shifting and factory machinery rigging in ${cityName}?`,
      answer: `Yes. OperateServices deploys trained relocation gangs, IT workstation packers, pallet-rack dismantling crews, and heavy machinery rigging helpers for weekend commercial office moves and plant relocations across ${cityName} and neighbouring hubs.`
    });
  } else if (isManpower) {
    baseFaqs.push({
      question: `What is the minimum wage for contract labour in ${stateName}?`,
      answer: `OperateServices strictly follows the current ${stateName} state minimum wage notification for all contract labour deployed in ${cityName}. We maintain complete wage registers, attendance records, and statutory deposit receipts as mandated by the Minimum Wages Act, 1948 — giving you complete audit-ready documentation.`
    });
  }

  if (stateName === 'West Bengal') {
    baseFaqs.push({
      question: `What are the ${WB_CURRENT_PERIOD} West Bengal Minimum Wages (Zone A vs Zone B) applicable in ${cityName}?`,
      answer: `Under the West Bengal Labour Commissioner Gazette (${WB_CURRENT_PERIOD}), Zone A municipal/industrial rates are ₹${WB_WAGES_ZONE_A.unskilled.monthly.toLocaleString('en-IN')}/mo (Unskilled), ₹${WB_WAGES_ZONE_A.semiSkilled.monthly.toLocaleString('en-IN')}/mo (Semi-Skilled), ₹${WB_WAGES_ZONE_A.skilled.monthly.toLocaleString('en-IN')}/mo (Skilled), and ₹${WB_WAGES_ZONE_A.highlySkilled.monthly.toLocaleString('en-IN')}/mo (Highly Skilled). Zone B non-municipal Gram Panchayat industrial pockets follow ₹${WB_WAGES_ZONE_B.unskilled.monthly.toLocaleString('en-IN')}/mo to ₹${WB_WAGES_ZONE_B.highlySkilled.monthly.toLocaleString('en-IN')}/mo, revised every January and July alongside 13.00% EPF, 3.25% ESIC, 8.33% Bonus, and WB LWF (₹3/₹30).`
    });
  } else if (stateName === 'Maharashtra') {
    baseFaqs.push({
      question: `What are the ${MH_CURRENT_PERIOD} Maharashtra Minimum Wages (Zone I / II / III) applicable in ${cityName}?`,
      answer: `Under the Maharashtra Labour Commissionerate notification (${MH_CURRENT_PERIOD}), Shops & Commercial rates in Zone I (including Pune, Mumbai, Thane, Chakan) are ₹${MH_WAGES_ZONE_I.unskilled.monthly.toLocaleString('en-IN')}/mo (Unskilled) to ₹${MH_WAGES_ZONE_I.skilled.monthly.toLocaleString('en-IN')}/mo (Skilled), incorporating ₹4,134/mo VDA. Engineering Industry rates are ₹${MH_WAGES_ENG_ZONE_I.unskilled.monthly.toLocaleString('en-IN')}/mo to ₹${MH_WAGES_ENG_ZONE_I.skilled.monthly.toLocaleString('en-IN')}/mo, with ₹2,790/mo VDA. All deployments incorporate 13.00% EPF, 3.25% ESIC, 8.33% statutory bonus, 4.81% gratuity, and MLWF (₹25 employee / ₹75 employer).`
    });
    baseFaqs.push({
      question: `How does OperateServices handle Mathadi Act compliance for warehouse and loading operations in ${cityName}?`,
      answer: `In ${cityName} and surrounding MIDC belts (such as Chakan, Bhiwandi, and Taloja), OperateServices supplies mechanized warehouse and cargo-handling teams (operating forklifts, reach trucks, and electric pallet trucks). Under Section 5 and Section 22 of the Maharashtra Mathadi, Hamal and Other Manual Workers Act, 1969, mechanized captive handling is legally exempt from manual headloader toli jurisdictions, guaranteeing smooth, dispute-free 24×7 loading operations.`
    });
  } else if (stateName === 'Karnataka') {
    baseFaqs.push({
      question: `What are the ${KA_CURRENT_PERIOD} Karnataka Minimum Wages under Consolidated Notification KAE 411 LWA 2023 in ${cityName}?`,
      answer: `Under Karnataka's unified Gazette Notification No. KAE 411 LWA 2023 (${KA_CURRENT_PERIOD}), Zone 1 (Greater Bengaluru Authority / BBMP) wages are ₹${KA_WAGES_ZONE_1.unskilled.monthly.toLocaleString('en-IN')}/mo (Unskilled), ₹${KA_WAGES_ZONE_1.semiSkilled.monthly.toLocaleString('en-IN')}/mo (Semi-Skilled), and ₹${KA_WAGES_ZONE_1.skilled.monthly.toLocaleString('en-IN')}/mo (Skilled), incorporating ₹1,030.80/mo VDA. All deployments include 13.00% EPF, 3.25% ESIC (or 2.0% Workmen's Compensation & GPA for salaries > ₹21,000), 8.33% Bonus, 4.81% Gratuity, and Karnataka Labour Welfare Fund (KLWF ₹50/₹100).`
    });
    baseFaqs.push({
      question: `How does OperateServices mitigate union and labor supply disruptions in industrial clusters like Peenya, Bidadi, or Narasapura near ${cityName}?`,
      answer: `OperateServices operates dedicated regional hiring centers and biometric deployment control across Karnataka industrial hubs. We maintain compliant third-party CLRA payroll, liaison with KIADB single-window cells, and adhere to Peenya Industrial Association (PIA) vendor standards, providing guaranteed attendance and non-unionized shift continuity.`
    });
  }

  return baseFaqs;
}

export function generateCityHubFaqs(cityName: string, stateName: string): FAQ[] {
  return [
    {
      question: `What industrial & manpower services does OperateServices provide in ${cityName}?`,
      answer: `In ${cityName}, OperateServices provides dedicated B2B industrial manpower: Trade-Tested MIG/TIG/6G Welders, Millwright & Pipe Fitters, Structural Fabricators, SWL Riggers, Khalasi Crews, Plant Shutdown & Turnaround Squads, Engineer/Diploma/Safety Supervisors, Integrated Facility Management (housekeeping, MEP electrical/plumbing/HVAC), Warehouse Hamali Loaders, and CLRA Statutory Payroll Management across ${stateName}.`
    },
    {
      question: `How does OperateServices maintain CLRA Form-VI, Factories Act & Factories Act OH&S compliance in ${stateName}?`,
      answer: `Across ${stateName}, OperateServices deploys under valid State/Central CLRA Form-VI registration, Factories Act 1948 safety guidelines, BOCW compliance for civil/erection works, and documented Factories Act OH&S & QA/QC protocols. All workmen carry Aadhaar KYC, Form 35 medical fitness clearances, and PPE safety kits.`
    },
    {
      question: `What are the minimum wage, EPF, and ESIC statutory contributions in ${cityName}, ${stateName}?`,
      answer: `All workmen deployed by OperateServices in ${cityName} are paid 100% compliant ${stateName} state minimum wages (or Central Sphere rates for PSUs/railways/power utilities) plus 13.00% EPF, 3.25% ESIC (or Workmen Compensation where gross exceeds ₹21,000), 8.33% Statutory Bonus, 4.81% Gratuity, and State LWF. Monthly site-wise TRRN/ECR challans accompany every GST invoice.`
    },
    {
      question: `What is OperateServices' mobilization SLA for Welders, Fitters, and Shutdown Crews in ${cityName}?`,
      answer: `OperateServices mobilizes verified Welder, Fitter, Rigger, Khalasi, and IFM teams in ${cityName} within 48–72 hours for planned engagements, with rapid 24–48 hour turnaround mobilization backed by a 1/6th trained reliever pool and 1:18 site supervision.`
    },
    {
      question: `How does OperateServices execute pre-deployment trade testing and site safety assessments in ${cityName}?`,
      answer: `Prior to deployment in ${cityName}, OperateServices conducts four verified checks: (1) Workshop 3G/4G/6G coupon testing for welders and blueprint/gauge trials for MW fitters & fabricators, (2) Digital Aadhaar KYC, Police clearance & Form 35 medical screening, (3) Factories Act Permit-to-Work (PTW) & LOTO safety inductions, and (4) Biometric attendance linked directly to transparent bank payroll.`
    },
    {
      question: `Does OperateServices also provide warehouse loading gangs, MEP technicians, and housekeeping in ${cityName}?`,
      answer: `Yes. Alongside industrial fabrication and shutdown trades, OperateServices manages Grade-A warehouse Hamali loaders, licensed forklift/reach-truck operators, HT/LT industrial electricians, HVAC/chiller MEP mechanics, and mechanized corporate housekeeping in ${cityName}, ${stateName}.`
    },
    {
      question: `How can procurement teams in ${cityName} request a statutory rate card and deployment plan?`,
      answer: `Enterprise procurement officers in ${cityName} can request a custom trade rate card and site manpower audit by calling +91 33 4000 8900 or emailing contact@operateservices.com. Proposals are delivered within 24–48 hours with zone wage sheets and statutory credential dossiers.`
    },
  ];
}

export interface StateWageFramework {
  stateName: string;
  sphere: string;
  sphereDescription: string;
  epfRate: string;
  esicRate: string;
  bonusRate: string;
  gratuityRate: string;
  lwfDetails: string;
  wageRevisionFrequency: string;
  complianceAssurance: string;
}

export function getStateWageFramework(stateName: string): StateWageFramework {
  const normState = stateName.toLowerCase().trim();

  let lwfDetails = "Statutory deductions aligned with State Labour Welfare Board rules or exempt where unnotified.";
  if (normState.includes("west bengal")) {
    lwfDetails = "₹3 Employee / ₹30 Employer (Bi-annual June & December remittance to West Bengal Labour Welfare Board).";
  } else if (normState.includes("maharashtra")) {
    lwfDetails = "₹25 Employee / ₹75 Employer (Bi-annual June & December remittance to Maharashtra Labour Welfare Board).";
  } else if (normState.includes("delhi")) {
    lwfDetails = "₹0.75 Employee / ₹2.25 Employer (Bi-annual remittance to Delhi Labour Welfare Board).";
  } else if (normState.includes("haryana")) {
    lwfDetails = "₹25 Employee / ₹50 Employer (Monthly/Bi-annual remittance to Haryana Labour Welfare Board).";
  } else if (normState.includes("gujarat")) {
    lwfDetails = "₹6 Employee / ₹12 Employer (Bi-annual June & December remittance to Gujarat Labour Welfare Board).";
  } else if (normState.includes("karnataka")) {
    lwfDetails = "₹50 Employee / ₹100 Employer (Annual December remittance to Karnataka Labour Welfare Board under KLWF Act).";
  } else if (normState.includes("tamil nadu")) {
    lwfDetails = "₹20 Employee / ₹40 Employer (Annual December remittance to Tamil Nadu Labour Welfare Board).";
  } else if (normState.includes("telangana") || normState.includes("andhra")) {
    lwfDetails = "₹20 Employee / ₹50 Employer (Annual remittance to State Labour Welfare Board).";
  } else if (normState.includes("punjab")) {
    lwfDetails = "₹5 Employee / ₹20 Employer (Monthly remittance to Punjab Labour Welfare Board).";
  } else if (normState.includes("rajasthan") || normState.includes("madhya pradesh")) {
    lwfDetails = "₹10 Employee / ₹30 Employer (Bi-annual remittance to State Labour Welfare Board).";
  } else if (normState.includes("odisha")) {
    lwfDetails = "₹10 Employee / ₹20 Employer (Bi-annual remittance to Odisha Labour Welfare Board).";
  }

  return {
    stateName,
    sphere: `${stateName} State Sphere & Central Sphere Alignment`,
    sphereDescription: `Commercial establishments, corporate offices, IT parks, retail, and private industrial facilities in ${stateName} fall under the ${stateName} State Minimum Wages framework. Establishments operating in Central Sphere domains (such as PSUs, scheduled banks, defence cantonments, railways, mines, and major ports) are strictly aligned with Chief Labour Commissioner (Central) wage revisions. OperateServices maintains automated billing dockets reconciling both spheres with zero audit liability.`,
    epfRate: "13.00% (12.00% Employer EPF + 0.50% EDLI Insurance + 0.50% Administrative Charges on basic wage ceiling)",
    esicRate: "3.25% (Employer contribution on gross monthly wages ≤ ₹21,000; Employee 0.75%)",
    bonusRate: "8.33% (Statutory floor under Payment of Bonus Act, 1965 / Monthly accrual)",
    gratuityRate: "4.81% (Statutory reserve under Payment of Gratuity Act, 1972 on completed tenure)",
    lwfDetails,
    wageRevisionFrequency: normState.includes("west bengal")
      ? "Bi-annual Cost of Living Allowance (VDA) updates notified by the West Bengal Labour Commissionerate (effective January 1 and July 1 each calendar year for State Sphere; April & October for Central Sphere PSUs)."
      : `Bi-annual Cost of Living Allowance (VDA) updates notified by the ${stateName} Labour Commissionerate (or April and October under Central Sphere notifications).`,
    complianceAssurance: `OperateServices provides certified TRRN payment receipts for EPFO, ESIC monthly challans, and digitally stamped Form-B Wage Registers by the 15th of each deployment cycle, indemnifying principal employers from joint liability under Section 21 of the CLRA Act.`
  };
}

export interface IndustrialSopItem {
  code: string;
  name: string;
  objective: string;
  implementation: string;
}

export interface CityRiskAssessment {
  cityName: string;
  stateName: string;
  tier: number;
  tierLabel: string;
  economicArchetype: string;
  riskRating: 'Moderate' | 'Elevated' | 'High';
  primaryVulnerabilities: string[];
  recommendedSops: IndustrialSopItem[];
  mobilizationSla: string;
  supervisoryResponseTime: string;
  relieverPoolBuffer: string;
  controlRoomSupport: string;
}

export function getCityRiskAssessment(cityName: string, stateName: string, tier: number = 2): CityRiskAssessment {
  const normCity = cityName.toLowerCase().trim();

  let tierLabel = `Tier-${tier} Commercial & Industrial Hub`;
  let economicArchetype = "Industrial Manufacturing, Engineering, Logistics & Commercial Hub";
  let riskRating: 'Moderate' | 'Elevated' | 'High' = 'Elevated';
  let primaryVulnerabilities: string[] = [];
  let supervisoryResponseTime = "30–45 Minutes Field Operations Response";

  if (tier === 1 || ['kolkata', 'mumbai', 'delhi', 'bengaluru', 'hyderabad', 'chennai', 'pune', 'ahmedabad'].includes(normCity)) {
    tierLabel = "Tier-1 Metro / Primary Industrial & Enterprise Hub";
    economicArchetype = "IT/ITES Tech Corridors, Heavy Manufacturing, Logistics Parks & Grade-A Commercial Hubs";
    riskRating = "Elevated";
    primaryVulnerabilities = [
      "Strict Zone-A minimum wage & EPF Section 7A audit scrutiny across third-party vendor rosters",
      "Shortage of coupon-tested MIG/TIG welders, licensed HT/LT electricians & HVAC/BMS chiller techs",
      "High worker churn in multi-shift 3PL loading docks lacking statutory 1/6th reliever buffers",
      "Fragmented IFM, utility MEP & industrial maintenance billing overhead across corporate campuses"
    ];
    supervisoryResponseTime = "20–30 Minutes Regional Operations Desk Response";
  } else if (['asansol', 'durgapur', 'haldia', 'jamshedpur', 'dhanbad', 'rourkela', 'bokaro', 'angul', 'paradip', 'korba', 'raigarh', 'sonbhadra', 'bellary', 'jamnagar'].includes(normCity)) {
    tierLabel = "Heavy Metallurgy, Power & Shutdown Super-Corridor";
    economicArchetype = "Integrated Steel Plants, Thermal Power Stations, Refineries, Aluminium Smelters & Cement Kilns";
    riskRating = "High";
    primaryVulnerabilities = [
      "Radiography/UT weld rework and turbine/kiln alignment delays during tight annual turnaround (TAR) windows",
      "High-heat & furnace fatigue causing Monday morning shift deficits among Khalasi & helper squads",
      "Factories Act Permit-to-Work (PTW), confined-space & height-work gaps without DISH/NEBOSH supervision",
      "Incomplete Form 35 medical clearances & KYC files delaying Day-1 plant gate-pass issuance"
    ];
    supervisoryResponseTime = "30–45 Minutes Field Supervisor Mobilization";
  } else if (['dankuni', 'howrah', 'siliguri', 'barrackpore', 'noida', 'gurgaon', 'gurugram', 'ghaziabad', 'faridabad'].includes(normCity)) {
    tierLabel = "Tier-2 Multi-Modal Logistics & Engineering Karkhana Corridor";
    economicArchetype = "Supply Chain Warehousing, Foundries, Auto Ancillary & 3PL Freight Terminals";
    riskRating = "High";
    primaryVulnerabilities = [
      "Container detention penalties triggered by unreliable Hamali dock loaders or MHE forklift shortages",
      "Export foundry social-audit failures arising from cash-paid informal sardar labour gangs",
      "Shopfloor absenteeism in strenuous foundry fettling & sheet-metal fabrication units",
      "Delayed emergency breakdown staffing for plant cranes, welding sets, and utility lines"
    ];
    supervisoryResponseTime = "30–45 Minutes Field Coordinator Dispatch";
  } else if (tier === 2) {
    tierLabel = "Tier-2 Regional Commercial Hub & Manufacturing Center";
    economicArchetype = "MSME Manufacturing Belts, Cold Storages, Healthcare & Institutional Campuses";
    riskRating = "Elevated";
    primaryVulnerabilities = [
      "Principal Employer EPFO/ESIC exposure across peri-urban industrial estates and cold storages",
      "Scarcity of trade-tested welders, MW fitters & licensed utility technicians outside metro belts",
      "Unstructured contractor attendance and lack of documented safety & PPE inductions",
      "Emergency plant utilities & refrigeration downtime lacking dedicated shift mechanics"
    ];
    supervisoryResponseTime = "30–60 Minutes Field Coordinator Dispatch";
  } else {
    tierLabel = "Tier-3 Emerging Industrial & Agro-Processing Hub";
    economicArchetype = "Agro-Processing, Cold Chain Storage, Cement Grinding & District Infra Projects";
    riskRating = "Moderate";
    primaryVulnerabilities = [
      "Limited local pool of coupon-tested welders, SWL riggers & utility MEP operators",
      "Informal contractor attendance lacking biometric tracking or statutory ESIC medical cover",
      "Zone B wage schedule discrepancies and missing Form 35 pre-deployment medicals",
      "Peak harvest or greenfield construction surges requiring rapid outsourced trade crews"
    ];
    supervisoryResponseTime = "45–60 Minutes Field Coordinator Dispatch";
  }

  const recommendedSops: IndustrialSopItem[] = [
    {
      code: "SOP-KYC-01",
      name: "Biometric Muster & Form 35 Medical Screening",
      objective: "Ensure 100% gate-pass readiness, Aadhaar KYC verification & zero proxy attendance.",
      implementation: `Mandatory Aadhaar KYC, Police PCC checks, ESIC Pehchan onboarding, and statutory Form 35 medical fitness screening for every welder, fitter, Khalasi, helper, and IFM associate deployed in ${cityName}.`
    },
    {
      code: "SOP-EHS-02",
      name: "Factories Act Permit-to-Work (PTW) & LOTO Supervision",
      objective: "Zero lost-time injuries across hot-work welding, height rigging & electrical bays.",
      implementation: `Shift Foremen and DISH/NEBOSH Safety Supervisors lead daily Toolbox Talks (TBT), enforce positive isolation LOTO locks, SWL crane rigging checks, and mandatory FR/harness PPE compliance in ${cityName}.`
    },
    {
      code: "SOP-QA-03",
      name: "Trade Coupon Testing & Daily Progress DPR Tracking",
      objective: "Maintain <2% radiography weld rework and consistent shopfloor throughput.",
      implementation: `Skilled 3G/4G/6G MIG/TIG/ARC welders, Millwright fitters & fabricators pass workshop coupon/blueprint evaluations, with Engineer/Diploma Supervisors logging daily inch-dia & Hamali tonnage DPRs in ${cityName}.`
    },
    {
      code: "SOP-STAT-04",
      name: "1/6th Reliever Bench & Verifiable CLRA Payroll Binder",
      objective: "Guarantee uninterrupted 24x7 shift fill-rates and zero Principal Employer statutory risk.",
      implementation: `A dedicated 10–15% trained reliever reserve eliminates weekly-off post vacancies, while monthly GST invoices in ${cityName} include UAN-wise EPF TRRN/ECR schedules, ESIC challans, and NEFT salary proofs.`
    }
  ];

  return {
    cityName,
    stateName,
    tier,
    tierLabel,
    economicArchetype,
    riskRating,
    primaryVulnerabilities,
    recommendedSops,
    mobilizationSla: "48–72 Hours for trade-tested crew mobilization",
    supervisoryResponseTime,
    relieverPoolBuffer: "1/6th Dedicated Reliever Reserve ensuring zero shift vacancy",
    controlRoomSupport: "24×7 Pan-India Operations Desk (+91 33 4000 8900 / +91 33 4000 8901)"
  };
}

export interface LocalZone {
  name: string;
  type: string;
  distance: string;
}

const KNOWN_CITY_ZONES: Record<string, LocalZone[]> = {
  asansol: [
    { name: 'Asansol-Durgapur Industrial Corridor', type: 'Steel & Heavy Engineering', distance: 'Core Zone' },
    { name: 'IISCO Steel Plant & Burnpur Works', type: 'Steel Manufacturing', distance: '3 km' },
    { name: 'Asansol Station Road Commercial Hub', type: 'Commercial & Banking', distance: 'Central' },
    { name: 'Kulti & Barakar Foundry Belt', type: 'Foundry & Engineering', distance: '8–12 km' },
  ],
  durgapur: [
    { name: 'Durgapur Steel Plant Township', type: 'Steel & Heavy Industry', distance: 'Core Zone' },
    { name: 'ADDA Industrial Estate Phases I–V', type: 'Manufacturing & SME Hub', distance: '2–6 km' },
    { name: 'Durgapur Pharma & Chemicals SEZ', type: 'Pharma & Chemicals', distance: 'City Limits' },
    { name: 'City Centre Durgapur Commercial Belt', type: 'Corporate & Retail Hub', distance: 'Central' },
  ],
  siliguri: [
    { name: 'Sevoke Road Commercial & Trade Hub', type: 'Trade & Commerce', distance: 'Core Zone' },
    { name: 'Bagdogra Industrial Growth Centre', type: 'Logistics & Aviation Zone', distance: '12 km' },
    { name: 'Dabgram-Fulbari Trade Corridor', type: 'Cross-Border Trade & Warehousing', distance: '8 km' },
    { name: 'NJP & Matigara Logistics Hub', type: 'Rail & Road Freight', distance: '4–7 km' },
  ],
  haldia: [
    { name: 'Haldia Petrochemical Complex', type: 'Petrochemicals & Refinery', distance: 'Core Zone' },
    { name: 'Haldia Port Trust Industrial Area', type: 'Port & Shipping Hub', distance: '2 km' },
    { name: 'WBIIDC Haldia Industrial Growth Centre', type: 'MSME & Manufacturing', distance: '3 km' },
    { name: 'Durgachak & Sutahata Chemical Belt', type: 'Chemical & Pharmaceutical', distance: '5–8 km' },
  ],
  kharagpur: [
    { name: 'IIT Kharagpur Technology Precinct', type: 'R&D & Technology Hub', distance: 'Campus Zone' },
    { name: 'Kharagpur Industrial Growth Centre', type: 'Manufacturing & Engineering', distance: '3 km' },
    { name: 'Nimpura & Inda Industrial Area', type: 'Light Manufacturing & Logistics', distance: '2–4 km' },
    { name: 'SH-5 Jhargram Road Logistics Corridor', type: 'Road Freight & Warehousing', distance: '6 km' },
  ],
  barasat: [
    { name: 'Madhyamgram-Barasat NH-12 Commercial Corridor', type: 'Commercial & Logistics', distance: 'Core Zone' },
    { name: 'Barasat Industrial Area', type: 'Light Manufacturing & Packaging', distance: '2 km' },
    { name: 'BNR Industrial Park – Noapara', type: 'Warehousing & Distribution', distance: '4 km' },
    { name: 'Barasat Bus Terminal Commercial Hub', type: 'Retail & Corporate Services', distance: 'Central' },
  ],
  kalyani: [
    { name: 'Kalyani Industrial Growth Centre', type: 'Pharma & Light Manufacturing', distance: 'Core Zone' },
    { name: 'HFC & GNFC Plant Zone', type: 'Fertilizers & Chemicals', distance: '2 km' },
    { name: 'Kalyani University & Institutional Belt', type: 'Educational & Research', distance: '3 km' },
    { name: 'Kalyani Expressway Logistics Link', type: 'Road Freight Corridor', distance: '1 km' },
  ],
  darjeeling: [
    { name: 'Darjeeling Tea Estate Processing Zone', type: 'Agri-Processing & Exports', distance: 'District Wide' },
    { name: 'Darjeeling Town Tourism Commercial Hub', type: 'Hospitality & Retail', distance: 'Core Zone' },
    { name: 'Sukhiapokhri & Kurseong Commercial Belt', type: 'Trade & Commerce', distance: '12–20 km' },
    { name: 'Darjeeling Himalayan Railway Corridor', type: 'Heritage & Logistics', distance: 'Town Zone' },
  ],
  jalpaiguri: [
    { name: 'Jalpaiguri Tea Industry Processing Hub', type: 'Agri-Processing', distance: 'District Wide' },
    { name: 'Jalpaiguri Industrial Area', type: 'MSME & Light Manufacturing', distance: '3 km' },
    { name: 'Maynaguri-Siliguri Freight Corridor', type: 'Logistics & Distribution', distance: '8 km' },
    { name: 'Jalpaiguri Commercial Center', type: 'Banking & Corporate Services', distance: 'Central' },
  ],
  malda: [
    { name: 'Malda Mango Belt Agri-Processing Zone', type: 'Agri-Processing & Cold Storage', distance: 'District Wide' },
    { name: 'English Bazar Commercial Hub', type: 'Retail & Banking', distance: 'Core Zone' },
    { name: 'Malda Industrial Area', type: 'Light Manufacturing', distance: '3 km' },
    { name: 'NH-12 Malda Freight Corridor', type: 'Logistics & Transport', distance: 'Transit Belt' },
  ],
  baharampur: [
    { name: 'Berhampore Industrial Area', type: 'Textile & Light Manufacturing', distance: '2 km' },
    { name: 'Murshidabad Silk Weaving Cluster', type: 'Handloom & Textile', distance: 'District Wide' },
    { name: 'Jiaganj-Azimganj Trade Hub', type: 'Textile & Trade', distance: '5 km' },
    { name: 'Berhampore Commercial Center', type: 'Banking & Commerce', distance: 'Central' },
  ],
  raiganj: [
    { name: 'North Dinajpur Industrial Area', type: 'Agri-Processing & Light Industry', distance: '3 km' },
    { name: 'Raiganj Commercial Hub', type: 'Trade & Banking', distance: 'Central' },
    { name: 'Dalkhola Trade Corridor', type: 'Inter-State Trade & Logistics', distance: '25 km' },
    { name: 'North Dinajpur Foodgrain Belt', type: 'Agriculture & Storage', distance: 'District Wide' },
  ],
  bankura: [
    { name: 'Bankura Industrial Area', type: 'MSME & Light Manufacturing', distance: '2 km' },
    { name: 'Bishnupur Handicraft & Tourism Belt', type: 'Heritage Tourism & Crafts', distance: '22 km' },
    { name: 'Bankura Mining & Minerals Belt', type: 'Mining & Materials', distance: 'District Wide' },
    { name: 'Bankura Commercial Center', type: 'Banking & Corporate', distance: 'Central' },
  ],
  puruliya: [
    { name: 'Purulia Mining & Minerals Zone', type: 'Mining & Minerals', distance: 'District Wide' },
    { name: 'Purulia Power Plant Logistics Zone', type: 'Power Generation Support', distance: '10 km' },
    { name: 'Purulia Industrial Area', type: 'MSME & Manufacturing', distance: '3 km' },
    { name: 'Purulia Commercial Hub', type: 'Retail & Banking', distance: 'Central' },
  ],
  'salt-lake': [
    { name: 'Salt Lake Sector V Software Technology Park', type: 'IT / ITES & Software', distance: 'Primary Hub' },
    { name: 'DLF IT Park Salt Lake', type: 'Corporate IT Towers', distance: 'Within Sector' },
    { name: 'Bengal Intelligent Park', type: 'Technology & Startups', distance: 'Sector I' },
    { name: 'Ecospace Business Park', type: 'MNC & Corporate Offices', distance: 'Action Area II' },
  ],
  'new-town': [
    { name: 'New Town Action Area I–III Business Zone', type: 'Corporate & Financial Hub', distance: 'Core Zone' },
    { name: 'Ecospace & Unitech Infospace Park', type: 'IT & BPO Hub', distance: '2 km' },
    { name: 'Newtown Kolkata Development Authority Zone', type: 'Smart City Infrastructure', distance: 'City Wide' },
    { name: 'Rajarhat New Town Tech Corridor', type: 'IT & Startups', distance: 'Action Area II' },
  ],
  dankuni: [
    { name: 'Dankuni Multi-Modal Freight Terminal', type: 'Rail-Road Freight Hub', distance: 'Core Zone' },
    { name: 'Dankuni Industrial Area', type: 'Manufacturing & Logistics', distance: '1 km' },
    { name: 'NH-19 Dankuni Logistics Corridor', type: 'National Highway Freight', distance: 'Transit Belt' },
    { name: 'Konnagar-Hindmotor Industrial Link', type: 'Industrial Corridor', distance: '3–6 km' },
  ],
  serampore: [
    { name: 'Serampore Textile Mills Heritage Belt', type: 'Textile & Manufacturing', distance: 'Core Zone' },
    { name: 'Serampore-Rishra Industrial Corridor', type: 'Engineering & Light Industry', distance: '2 km' },
    { name: 'Uttarpara-Konnagar Riverside Zone', type: 'Corporate & Light Industry', distance: '4 km' },
    { name: 'GT Road Serampore Commercial Hub', type: 'Retail & Banking', distance: 'Central' },
  ],
  uluberia: [
    { name: 'Uluberia Industrial Growth Centre', type: 'Heavy Industry & Food Processing', distance: 'Core Zone' },
    { name: 'Bagnan Rubber Industry Cluster', type: 'Rubber & Chemical Processing', distance: '8 km' },
    { name: 'Uluberia NH-16 Logistics Corridor', type: 'National Highway Freight', distance: 'Transit Belt' },
    { name: 'Shyampur-Uluberia Riverside Belt', type: 'Agri-Processing & Warehousing', distance: '5 km' },
  ],
  bisnupur: [
    { name: 'Bishnupur Terracotta Handicraft Cluster', type: 'Handcraft & Tourism', distance: 'City Wide' },
    { name: 'Bankura-Bishnupur Mining Belt', type: 'Mining & Mineral Resources', distance: '15 km' },
    { name: 'Bishnupur Heritage Tourism Zone', type: 'Tourism & Hospitality', distance: 'Core Zone' },
    { name: 'South Bengal NH-14 Trade Corridor', type: 'Trade & Logistics', distance: 'Transit Belt' },
  ],
  bishnupur: [
    { name: 'Bishnupur Terracotta Handicraft Cluster', type: 'Handcraft & Tourism', distance: 'City Wide' },
    { name: 'Bankura-Bishnupur Mining Belt', type: 'Mining & Mineral Resources', distance: '15 km' },
    { name: 'Bishnupur Heritage Tourism Zone', type: 'Tourism & Hospitality', distance: 'Core Zone' },
    { name: 'South Bengal NH-14 Trade Corridor', type: 'Trade & Logistics', distance: 'Transit Belt' },
  ],
  bolpur: [
    { name: 'Bolpur-Santiniketan University Town Zone', type: 'Educational & Cultural', distance: 'Core Zone' },
    { name: 'Birbhum Tourism Corridor', type: 'Heritage Tourism', distance: '3 km' },
    { name: 'Bolpur Industrial Area', type: 'Light Manufacturing', distance: '2 km' },
    { name: 'Birbhum Rampurhat Trade Corridor', type: 'Trade & Commerce', distance: '30 km' },
  ],
  rampurhat: [
    { name: 'Rampurhat Industrial Area', type: 'Light Manufacturing & Agri-Processing', distance: '2 km' },
    { name: 'Birbhum Power Transmission Corridor', type: 'Power Infrastructure', distance: 'District Wide' },
    { name: 'Rampurhat Commercial Hub', type: 'Trade & Banking', distance: 'Central' },
    { name: 'Suri-Rampurhat NH-60 Corridor', type: 'Road Freight & Logistics', distance: 'Transit Belt' },
  ],
  suri: [
    { name: 'Suri Birbhum Industrial Area', type: 'MSME & Light Manufacturing', distance: '2 km' },
    { name: 'Birbhum Coal Belt Zone', type: 'Mining & Energy Resources', distance: 'District Wide' },
    { name: 'Suri Commercial Center', type: 'Retail & Banking', distance: 'Central' },
    { name: 'Dubrajpur Road Ceramics Cluster', type: 'Ceramics & Minerals', distance: '20 km' },
  ],
  jhargram: [
    { name: 'Jhargram Industrial Growth Centre', type: 'Manufacturing & Agri-Processing', distance: '3 km' },
    { name: 'Jhargram Forest-Based Industries Zone', type: 'Wood Processing & Agro', distance: 'District Wide' },
    { name: 'Jhargram Tourism & Eco Belt', type: 'Ecotourism & Hospitality', distance: 'Core Zone' },
    { name: 'Jhargram-Kharagpur NH-49 Corridor', type: 'Logistics & Freight', distance: 'Transit Belt' },
  ],
  alipurduar: [
    { name: 'Alipurduar Tea & Forest Industry Hub', type: 'Agri-Processing & Tea', distance: 'District Wide' },
    { name: 'Alipurduar North Bengal Trade Hub', type: 'Cross-Border Trade', distance: 'Core Zone' },
    { name: 'Hasimara Bhutan Trade Corridor', type: 'International Trade & Logistics', distance: '18 km' },
    { name: 'Cooch Behar-Alipurduar NH-31C Corridor', type: 'Road Freight', distance: 'Transit Belt' },
  ],
  'cooch-behar': [
    { name: 'Cooch Behar Industrial Area', type: 'Agri-Processing & MSME', distance: '2 km' },
    { name: 'Cooch Behar-Dhubri Trade Corridor', type: 'Cross-Border Trade', distance: '12 km' },
    { name: 'Cooch Behar Historical Commercial Hub', type: 'Retail & Banking', distance: 'Central' },
    { name: 'North Bengal Agri-Processing Zone', type: 'Food Processing & Cold Chain', distance: 'District Wide' },
  ],
  balurghat: [
    { name: 'Balurghat Industrial Area', type: 'Agri-Processing & Light Industry', distance: '2 km' },
    { name: 'Dakshin Dinajpur Foodgrain Hub', type: 'Foodgrain & Storage', distance: 'District Wide' },
    { name: 'Balurghat-Hili Border Trade Zone', type: 'India-Bangladesh Trade', distance: '30 km' },
    { name: 'Balurghat Commercial Center', type: 'Retail & Commerce', distance: 'Central' },
  ],
  barrackpur: [
    { name: 'Barrackpur Cantonment Defence Zone', type: 'Defence & Administrative', distance: 'Within Sector' },
    { name: 'BT Road Industrial Corridor', type: 'Industrial Corridor', distance: '1–3 km' },
    { name: 'Titagarh Wagons Manufacturing Plant', type: 'Heavy Engineering & Rail', distance: '3 km' },
    { name: 'Kalyani Expressway Logistics Zone', type: 'Logistics & Distribution', distance: '4 km' },
  ],
  raniganj: [
    { name: 'Raniganj Coalfield Mining Zone', type: 'Coal Mining & Energy', distance: 'City Wide' },
    { name: 'Raniganj-Durgapur Industrial Corridor', type: 'Heavy Industry & Steel', distance: '8 km' },
    { name: 'BCCL & ECL Mining Operations', type: 'Coal India Subsidiary Ops', distance: 'District Wide' },
    { name: 'Raniganj Commercial Hub', type: 'Trade & Commerce', distance: 'Central' },
  ],
  kulti: [
    { name: 'Kulti IISCO Foundry Zone', type: 'Steel Foundry & Heavy Engineering', distance: 'Core Zone' },
    { name: 'Barakar River Industrial Belt', type: 'Manufacturing & Processing', distance: '2 km' },
    { name: 'Kulti-Asansol Industrial Link', type: 'Heavy Industry Corridor', distance: '5 km' },
    { name: 'Kulti Commercial Hub', type: 'Trade & Commerce', distance: 'Central' },
  ],
  burnpur: [
    { name: 'Burnpur IISCO Steel Plant', type: 'Integrated Steel Plant', distance: 'Core Zone' },
    { name: 'Burnpur-Asansol Steel Corridor', type: 'Steel & Heavy Engineering', distance: '3 km' },
    { name: 'Burnpur Township Industrial Support Zone', type: 'Engineering Services', distance: 'City Wide' },
    { name: 'Durgapur Expressway Freight Corridor', type: 'Logistics & Transport', distance: 'Transit Belt' },
  ],
  durgachak: [
    { name: 'Durgachak Port & Chemical Zone', type: 'Port & Chemical Industry', distance: 'Core Zone' },
    { name: 'Haldia-Durgachak Petrochemical Belt', type: 'Petrochemicals & Refinery', distance: '5 km' },
    { name: 'WBIIDC Durgachak Industrial Area', type: 'MSME & Manufacturing', distance: '2 km' },
    { name: 'Durgachak Logistics Hub', type: 'Port Logistics & Freight', distance: 'Core Zone' },
  ],
  sutahata: [
    { name: 'Sutahata Chemical Processing Zone', type: 'Chemical & Pharma', distance: 'Core Zone' },
    { name: 'Haldia-Sutahata Industrial Link', type: 'Industrial Corridor', distance: '10 km' },
    { name: 'Purba Medinipur Agri-Processing Hub', type: 'Agri-Processing', distance: 'District Wide' },
    { name: 'Sutahata NH-41 Logistics Corridor', type: 'Road Freight', distance: 'Transit Belt' },
  ],
  barrackpore: [

    { name: "Barrackpore Cantonment & Defence Base", type: "Defence & Administrative", distance: "Within Sector" },
    { name: "BT Road Industrial & Warehousing Corridor", type: "Industrial Corridor", distance: "1–3 km" },
    { name: "Titagarh & Khardaha Industrial Belt", type: "Heavy Engineering & Manufacturing", distance: "3–5 km" },
    { name: "Shyamnagar & Naihati Manufacturing Link", type: "Textile & Manufacturing", distance: "6–8 km" },
    { name: "Kalyani Expressway Logistics Link", type: "Logistics & Distribution", distance: "4–6 km" },
  ],
  kolkata: [
    { name: "Salt Lake Sector V Tech Park", type: "IT / ITES Commercial Hub", distance: "Primary Core" },
    { name: "New Town Rajarhat Business Zone", type: "Corporate & Financial Hub", distance: "Within City" },
    { name: "Taratala & Hyde Road Industrial Area", type: "Manufacturing & Logistics", distance: "South Core" },
    { name: "Kasba Industrial Estate", type: "Commercial & Light Industrial", distance: "East Core" },
    { name: "Dankuni Multi-Modal Freight Terminal", type: "Logistics & Inland Container Hub", distance: "12 km" },
  ],
  howrah: [
    { name: "Baltikuri & Dasnagar Engineering Hub", type: "Engineering & Foundry", distance: "Core Zone" },
    { name: "Dhulagarh Industrial & Freight Park", type: "Logistics & Warehousing", distance: "8 km" },
    { name: "Uluberia Industrial Growth Centre", type: "Heavy Industry & Food Processing", distance: "15 km" },
    { name: "Kona Expressway Commercial Corridor", type: "Commercial Transport", distance: "4 km" },
  ],
  mumbai: [
    { name: "Bandra Kurla Complex (BKC)", type: "Financial & Corporate HQ", distance: "Primary Hub" },
    { name: "Andheri East MIDC & SEEPZ", type: "IT / Electronics SEZ", distance: "Western Hub" },
    { name: "Lower Parel Commercial Mills District", type: "Corporate Offices & Banking", distance: "Central Hub" },
    { name: "Taloja & Navi Mumbai Industrial Corridor", type: "Chemical & Manufacturing", distance: "Extended Zone" },
  ],
  pune: [
    { name: "Hinjawadi Rajiv Gandhi Infotech Park", type: "IT / ITES Park", distance: "Phase 1–3" },
    { name: "Chakan Industrial Area", type: "Automotive & Heavy Engineering", distance: "Auto Cluster" },
    { name: "Bhosari & Pimpri MIDC", type: "Industrial & Manufacturing", distance: "Pimpri-Chinchwad" },
    { name: "Magarpatta Cybercity & Kharadi", type: "IT Special Economic Zone", distance: "East Hub" },
  ],
  bengaluru: [
    { name: "Electronic City Phase 1 & 2", type: "IT & Electronics Cluster", distance: "South Hub" },
    { name: "Whitefield EPIP & ITPL Zone", type: "Tech Park & R&D Center", distance: "East Hub" },
    { name: "Peenya Industrial Area", type: "Manufacturing & Small Scale Hub", distance: "North-West Hub" },
    { name: "Outer Ring Road (ORR) Tech Corridor", type: "Enterprise Corporate Hub", distance: "Central Belt" },
  ],
  delhi: [
    { name: "Okhla Industrial Area Phases I-III", type: "Manufacturing & Export Hub", distance: "South Delhi" },
    { name: "Connaught Place Financial District", type: "Corporate & Banking HQ", distance: "Central Delhi" },
    { name: "Naraina & Mayapuri Industrial Area", type: "Light Industrial & Metal Works", distance: "West Delhi" },
    { name: "Patparganj Industrial Estate", type: "Commercial & Packaging", distance: "East Delhi" },
  ],
  gurugram: [
    { name: "DLF Cyber City & Cyber Hub", type: "MNC Corporate Towers", distance: "Phase 2 & 3" },
    { name: "Udyog Vihar Phases I-V", type: "Commercial & IT Corridor", distance: "Adjacent NH-48" },
    { name: "IMT Manesar Industrial Township", type: "Automotive & Manufacturing SEZ", distance: "Manesar Belt" },
    { name: "Golf Course Road Corporate Belt", type: "Executive Business Centers", distance: "South Gurugram" },
  ],
  gurgaon: [
    { name: "DLF Cyber City & Cyber Hub", type: "MNC Corporate Towers", distance: "Phase 2 & 3" },
    { name: "Udyog Vihar Phases I-V", type: "Commercial & IT Corridor", distance: "Adjacent NH-48" },
    { name: "IMT Manesar Industrial Township", type: "Automotive & Manufacturing SEZ", distance: "Manesar Belt" },
    { name: "Golf Course Road Corporate Belt", type: "Executive Business Centers", distance: "South Gurugram" },
  ],
  faridabad: [
    { name: "Sector 24 & 25 Industrial Area", type: "Heavy Engineering & Manufacturing", distance: "Core Sector" },
    { name: "Mathura Road NH-19 Industrial Belt", type: "Commercial & Logistics Corridor", distance: "Transit Belt" },
    { name: "Ballabhgarh Industrial Hub", type: "Automotive Ancillary & Forging", distance: "South Faridabad" },
    { name: "NIT Faridabad Commercial Hub", type: "Banking & Corporate Offices", distance: "Central Zone" },
  ],
  noida: [
    { name: "Noida Sector 62 & 63 IT Cluster", type: "Technology & Software Parks", distance: "Core Zone" },
    { name: "Noida-Greater Noida Expressway Zone", type: "Corporate Institutional Belt", distance: "Expressway" },
    { name: "Greater Noida Ecotech Industrial Hub", type: "Electronics & Heavy Manufacturing", distance: "Greater Noida" },
    { name: "Hosiery Complex Phase-II", type: "Textile & Garment SEZ", distance: "Phase 2" },
  ],
  ghaziabad: [
    { name: "Sahibabad Industrial Area Site 4", type: "Manufacturing & Heavy Engineering", distance: "Sahibabad Core" },
    { name: "Kavi Nagar & Loni Industrial Belt", type: "Light Manufacturing & Warehousing", distance: "North Zone" },
    { name: "Bulandshahr Road Industrial Area", type: "Foundry & Auto Ancillary", distance: "East Corridor" },
    { name: "Mohan Nagar Commercial Hub", type: "Corporate & Logistics Center", distance: "Central Ghaziabad" },
  ],
  hyderabad: [
    { name: "HITEC City & Madhapur", type: "IT / ITES Software Hub", distance: "Cyberabad" },
    { name: "Gachibowli Financial District", type: "Banking & Global Financial Centers", distance: "West Zone" },
    { name: "Patancheru Industrial Area", type: "Pharma & Chemical Corridor", distance: "NH-65 Belt" },
    { name: "Jeedimetla Industrial Development Area", type: "Engineering & Heavy Industry", distance: "North Zone" },
  ],
  chennai: [
    { name: "OMR (Old Mahabalipuram Road) IT Expressway", type: "IT / ITES Corridor", distance: "South Chennai" },
    { name: "Sriperumbudur Industrial Hub", type: "Electronics & Automotive SEZ", distance: "West Corridor" },
    { name: "Ambattur Industrial Estate", type: "Manufacturing & Engineering", distance: "North-West" },
    { name: "Guindy Industrial Estate", type: "Commercial & Light Manufacturing", distance: "Central Zone" },
  ],
  ahmedabad: [
    { name: "Sanand GIDC Automotive Corridor", type: "Automotive & Engineering", distance: "West Belt" },
    { name: "Changodar Industrial Area", type: "Pharma & Heavy Engineering", distance: "NH-8A" },
    { name: "SG Highway Corporate Corridor", type: "Financial & Corporate Offices", distance: "City Core" },
    { name: "Vatva & Naroda GIDC", type: "Chemical & Industrial Estate", distance: "East Ahmedabad" },
  ],
  ...WB_EXTRA_LOCAL_ZONES,
  ...MH_EXTRA_LOCAL_ZONES,
  ...KA_EXTRA_LOCAL_ZONES,
};

export function getLocalDeploymentZones(cityName: string, stateName: string): LocalZone[] {
  const slug = cityName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");
  if (KNOWN_CITY_ZONES[slug]) {
    return KNOWN_CITY_ZONES[slug];
  }

  return [
    { name: `${cityName} Commercial & Administrative Center`, type: "Corporate & Banking", distance: "Core Sector" },
    { name: `${cityName} Industrial Area & Growth Center`, type: "Manufacturing & Warehousing", distance: "2–5 km" },
    { name: `${stateName} State Highway Logistics Corridor`, type: "Freight & Distribution", distance: "Transit Belt" },
    { name: `${cityName} Healthcare & Institutional Complex`, type: "Hospitals & Education", distance: "City Limits" },
  ];
}

