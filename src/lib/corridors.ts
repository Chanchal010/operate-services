// ============================================================
// OperateServices — Eastern Industrial Corridors Data Layer
// Regional economic zones, state compliance frameworks,
// industrial estates, and rapid 24-48 hr deployment networks.
// ============================================================

export interface IndustrialZone {
  name: string;
  focus: string;
  location: string;
}

export interface CorridorData {
  slug: string;
  name: string;
  tagline: string;
  state: string;
  region: string;
  heroHeadline: string;
  description: string;
  strategicImportance: string;
  keyIndustrialZones: IndustrialZone[];
  targetSectors: string[];
  stateComplianceFramework: {
    clraAndSafetyRule: string;
    minimumWageAuthority: string;
    clraRequirements: string;
    keyRegulations: string[];
    statutoryAssurance: string;
  };
  operationalCapabilities: {
    title: string;
    description: string;
  }[];
  deploymentMetrics: {
    turnaroundHours: string;
    benchStrength: string;
    supervisoryRatio: string;
    safetyAndOpsSystem: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const EASTERN_CORRIDORS: CorridorData[] = [
  {
    slug: "bhubaneswar",
    name: "Bhubaneswar – Kalinga Nagar Industrial & IT Corridor",
    tagline: "Odisha Industrial, Steel & IT Super-Corridor Industrial Manpower Network",
    state: "Odisha",
    region: "Coastal & Central Odisha",
    heroHeadline: "Enterprise Industrial Fabrication & Manpower Outsourcing for Odisha's Premier Industrial & Technology Belt",
    description:
      "OperateServices delivers CLRA Form-VI statutory compliant enterprise industrial manpower, automated gate logistics, and integrated facility management across Bhubaneswar's Infocity tech cluster, Chandaka, Khordha Industrial Park, and the heavy metallurgy corridor connecting to Kalinga Nagar and Paradip Port.",
    strategicImportance:
      "Odisha is India's mineral and metallurgy epicenter, complemented by Bhubaneswar's emergence as the primary IT and electronics capital of Eastern India. Managing workforce operations across this diverse terrain requires dual expertise: elite executive front-desk protocol for Tier-1 technology campuses in Infocity, alongside rugged perimeter protection, weighbridge governance, and union coordination for heavy manufacturing and export cargo routes.",
    keyIndustrialZones: [
      {
        name: "Infocity & Chandaka IT Park",
        focus: "IT/ITES, Software R&D, Fintech and Global Capability Centers",
        location: "Bhubaneswar Urban Sector",
      },
      {
        name: "Mancheswar & Rasulgarh Industrial Estates",
        focus: "Light Engineering, FMCG Distribution, Printing & Plastic Processing",
        location: "Bhubaneswar Outer Belt",
      },
      {
        name: "Khordha Industrial Estate & Food Park",
        focus: "Food Processing, Beverage Bottling, Chemical & Automobile Ancillaries",
        location: "NH-16 Corridor",
      },
      {
        name: "Kalinga Nagar Heavy Industrial Complex",
        focus: "Integrated Steel Plants, Stainless Steel Manufacturing, Ferroalloys",
        location: "Jajpur District Highway Axis",
      },
      {
        name: "Paradip Port Logistics & Petrochemicals Link",
        focus: "Dry Bulk Terminals, Fertilizer Plants, Heavy Freight Staging",
        location: "Jagatsinghpur Coastal Corridor",
      },
    ],
    targetSectors: [
      "Information Technology & Tech Parks",
      "Steel, Sponge Iron & Metallurgy",
      "Food Processing & Cold Chain Warehousing",
      "Heavy Freight & Port Supply Chain Logistics",
      "Higher Educational Universities & Medical Colleges",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Odisha Contract Labour (Regulation & Abolition) & Factories Act Rules",
      minimumWageAuthority: "Labour & ESI Department, Government of Odisha (Notification Categories: Unskilled, Semi-skilled, Skilled, Highly Skilled)",
      clraRequirements: "Registration under Contract Labour (Regulation & Abolition) Odisha Rules with Form V principal employer verification.",
      keyRegulations: [
        "Odisha Shops and Commercial Establishments Act, 1956",
        "The Factories Act, 1948 (Odisha State Rules)",
        "Employees' Provident Funds and Miscellaneous Provisions Act, 1952",
        "Employees' State Insurance (ESIC) Odisha Region",
        "The Odisha Industrial Disputes Rules",
      ],
      statutoryAssurance:
        "Every month, OperateServices provides client procurement teams with Odisha bank salary disbursement sheets, verifiable EPFO ECR challans, and ESIC contribution schedules, completely shielding principal employers from joint liability.",
    },
    operationalCapabilities: [
      {
        title: "24-48 Hour Supervisory Mobilization Guarantee",
        description:
          "With an active deployment bench in Bhubaneswar and Cuttack, OperateServices can mobilize 10 to 60 trained skilled industrial workers, equipped and badged, within 24 to 48 hours of contract execution.",
      },
      {
        title: "Infocity Grade-A Executive Front Desk & corporate front-desk & IFM coordination",
        description:
          "English-speaking, corporate-uniformed officers trained in biometric turnstile access control, computerized visitor badges, and multi-tenant IT park protocols.",
      },
      {
        title: "Weighbridge Anti-Shrinkage & Gross-Tare Reconciliation",
        description:
          "Trained weighbridge in-charges who physically inspect container seals, run under-chassis mirrors, and prevent raw material diversion across metallurgy logistics gates.",
      },
      {
        title: "Mobile Rapid Deployment Breakdown Crew for Industrial Strikes",
        description:
          "24/7 motorized supervisory inspection units with ex-servicemen field officers capable of de-escalating spontaneous local worker disputes and protecting plant gates during unrest.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "24-48 Hours",
      benchStrength: "150+ Verified Personnel",
      supervisoryRatio: "1 Field Supervisor per 15 shift technicians",
      safetyAndOpsSystem: "Synchronized Biometric Attendance & Digital DPR Tracking System & Cloud Portal",
    },
    faqs: [
      {
        question: "Does OperateServices possess a valid CLRA Form-VI statutory compliant for operating in Odisha?",
        answer:
          "Yes. OperateServices is fully CLRA Form-VI statutory compliant to deploy deployed industrial workforce throughout the state of Odisha, including Bhubaneswar, Cuttack, Kalinga Nagar, and Paradip.",
      },
      {
        question: "How fast can you mobilize skilled industrial workers for an industrial unit in Khordha or Chandaka?",
        answer:
          "Thanks to our regional staging bench in Bhubaneswar, we can mobilize a complete industrial shift detachments (including supervisors and uniforms) within 24 to 48 hours following site survey sign-off.",
      },
      {
        question: "How do you handle Odisha statutory labor wage revisions?",
        answer:
          "Odisha updates minimum wages semi-annually with Variable Dearness Allowance (VDA). OperateServices automatically recalculates wage sheets, presents transparent cost break-ups to clients, and ensures 100% deposit on EPFO and ESIC portals.",
      },
    ],
  },
  {
    slug: "jamshedpur",
    name: "Jamshedpur – Adityapur Heavy Engineering & Auto Ancillary Corridor",
    tagline: "Tata Industrial Belt & Heavy Engineering Industrial Operations Hub",
    state: "Jharkhand",
    region: "Kolhan Division",
    heroHeadline: "Rugged Industrial Plant workforce operations & Scrap Yard Loss Prevention for the Jamshedpur-Adityapur Corridor",
    description:
      "Specialized heavy engineering workforce operations, scrap theft deterrence, and statutory manpower solutions for the Adityapur Industrial Area (AIADA), Gamharia auto cluster, and the greater Jamshedpur industrial ecosystem.",
    strategicImportance:
      "The Adityapur Industrial Area houses over 1,200 micro, small, and medium manufacturing units alongside tier-one automotive ancillaries supplying Tata Motors and Tata Steel. This high-density manufacturing zone faces intense risks of ferrous raw material theft, scrap yard pilferage, organized truck driver diversion, and aggressive local contract labor dynamics. workforce operations here cannot be passive—it requires assertive, highly disciplined supervision.",
    keyIndustrialZones: [
      {
        name: "Adityapur Industrial Area (AIADA) Phases I to VII",
        focus: "Heavy Auto Ancillaries, Precision Machining, Tool Rooms, Foundries",
        location: "Seraikela Kharsawan / Jamshedpur Border",
      },
      {
        name: "Gamharia Heavy Engineering & Forging Belt",
        focus: "Forging Units, Induction Furnaces, Cold Rolling Mills, Auto Chassis",
        location: "Gamharia Industrial Sector",
      },
      {
        name: "Telco & Burma Mines Industrial Zone",
        focus: "Heavy Commercial Vehicles, Tube Mills, Wire Manufacturing",
        location: "Jamshedpur Core Industrial Ring",
      },
      {
        name: "Kandra & Chowka Logistics Corridor",
        focus: "Heavy Vehicle Freight Staging, Steel Raw Material Yards, Warehousing",
        location: "Tata-Ranchi National Highway 43",
      },
      {
        name: "Ghatsila Copper & Mineral Corridor",
        focus: "Non-Ferrous Smelting, Concentrates, Mining Logistics",
        location: "East Singhbhum Belt",
      },
    ],
    targetSectors: [
      "Automotive Ancillaries & Component Manufacturers",
      "Steel Rolling Mills, Foundries & Heavy Forging",
      "Scrap Yards & High-Value Ingot Depots",
      "Industrial Gas & Chemical Plants",
      "Engineering Toolrooms & Fabrication Facilities",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Jharkhand Contract Labour (Regulation & Abolition) Rules & Factories Act 1948",
      minimumWageAuthority: "Department of Labour, Employment, Training & Skill Development, Government of Jharkhand (Engineering Industry Schedule)",
      clraRequirements: "Form V compliance under Jharkhand Contract Labour Rules, mandatory labour license issuance for deployment above statutory thresholds.",
      keyRegulations: [
        "The Factories Act, 1948 (Jharkhand Factories Rules)",
        "The Industrial Employment (Standing Orders) Act",
        "Payment of Gratuity Act, 1972 & Bonus Act, 1965",
        "Jharkhand State Minimum Wages Notification for Scheduled Employments",
        "EPFO & ESIC Jharkhand Division",
      ],
      statutoryAssurance:
        "OperateServices maintains zero tolerance for informal labor practices. All personnel receive verified wage payouts strictly through direct electronic bank transfers with downloadable salary slips displaying UAN and ESIC numbers.",
    },
    operationalCapabilities: [
      {
        title: "Rigorous Scrap & Raw Material Loss Prevention",
        description:
          "Specialized gate checking protocols with magnetic ferrous sweepers, under-vehicle mirrors, and mandatory cross-checks of scrap load weight against engineering billet yields.",
      },
      {
        title: "24-48 Hour Adityapur Rapid Mobilization",
        description:
          "Dedicated field supervisors based in Adityapur and Bistupur ensure industrial trade detachments can be mobilized or scaled up on short notice for plant expansion or urgent replacements.",
      },
      {
        title: "Foundry & Furnace Hot-Area Safety Watch",
        description:
          "shift technicians trained in industrial fire safety, PPE enforcement (hard hats, safety goggles, thermal boots), and immediate shutdown protocols in casting and forging zones.",
      },
      {
        title: "Perimeter Drone & Night-Shift Utility & Safety Oversight Tagging",
        description:
          "RFID checkpost scanning along remote plant boundaries adjoining rail tracks and forested sections to eliminate midnight fuel siphoning and fence-cutting.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "24-48 Hours",
      benchStrength: "120+ Industrial-Trained Personnel",
      supervisoryRatio: "1 Field Officer per 12 Industrial shift technicians",
      safetyAndOpsSystem: "Tamper-Evident RFID Wand Digital Shift Audit & DPR Log System",
    },
    faqs: [
      {
        question: "How does OperateServices combat scrap pilferage in Adityapur manufacturing plants?",
        answer:
          "We implement dual-custody weighbridge recording, random physical load checks, magnetic sweeps of outbound scrap trucks, and independent supervisory sign-offs before any dispatch vehicle leaves the perimeter.",
      },
      {
        question: "Are your skilled industrial workers covered under Jharkhand Minimum Wages?",
        answer:
          "Yes. OperateServices strictly adheres to the engineering industry minimum wage schedule issued by the Jharkhand Labour Department, with full EPFO, ESIC, and statutory benefits documented every month.",
      },
      {
        question: "Can OperateServices supply certified plant turnaround crew for high-value metal or bullion transport in Jamshedpur?",
        answer:
          "Yes, we provide licensed certified industrial technicians & plant helpers vetted by local law enforcement for cash transit, precious metals, and high-value cargo escorts.",
      },
    ],
  },
  {
    slug: "ranchi",
    name: "Ranchi – Ramgarh Mining, Heavy Engineering & Institutional Hub",
    tagline: "Jharkhand State Capital & Mining Heavy Machinery Industrial Manpower Corridor",
    state: "Jharkhand",
    region: "Chota Nagpur Plateau",
    heroHeadline: "Institutional workforce operations & Mining Asset Protection for the Greater Ranchi Industrial Belt",
    description:
      "OperateServices provides comprehensive shopfloor & utility operations, access control, and facility soft services across Ranchi's institutional zones, Tupudana, Namkum, Tatisilwai electrical manufacturing cluster, and the Ramgarh-Patratu coal-mining corridor.",
    strategicImportance:
      "As the administrative capital and home to major PSUs, research universities, and heavy machinery giants (like HEC), Ranchi requires workforce operations operations capable of managing institutional dignity alongside rough-terrain asset workforce operations in the surrounding mining and manufacturing belts of Ramgarh and Patratu.",
    keyIndustrialZones: [
      {
        name: "Tupudana Industrial Area",
        focus: "General Engineering, Chemical Formulations, Refractory Works",
        location: "Ranchi South Ring Road",
      },
      {
        name: "Tatisilwai & Namkum Industrial Cluster",
        focus: "Heavy Electrical Equipment, Cables, Railway Engineering",
        location: "Purulia Road Industrial Belt",
      },
      {
        name: "Ramgarh – Patratu Coal & Steel Corridor",
        focus: "Sponge Iron, Steel Rerolling, Coal Washing, Thermal Power Ancillaries",
        location: "Ramgarh District Border",
      },
      {
        name: "Kanke & Morabadi Institutional Corridor",
        focus: "Universities, Government Secretariats, Central Research Laboratories",
        location: "Ranchi Northern Sector",
      },
      {
        name: "Dhurwa HEC Industrial Complex",
        focus: "Heavy Machine Building, Defense Fabrication, Mining Equipment",
        location: "Ranchi Core Industrial Zone",
      },
    ],
    targetSectors: [
      "PSU Establishments & Federal Research Institutes",
      "Mining Machinery & Heavy Electrical Manufacturing",
      "Sponge Iron Plants & Captive Power Stations",
      "Higher Education Campuses & Healthcare Networks",
      "Commercial Offices & Banking Cash Management",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Jharkhand Contract Labour (Regulation & Abolition) Rules & Factories Act 1948",
      minimumWageAuthority: "Office of the Labour Commissioner, Ranchi, Government of Jharkhand",
      clraRequirements: "Strict compliance with Jharkhand Contract Labour (R&A) Rules; Form V issuance and quarterly statutory returns.",
      keyRegulations: [
        "Payment of Wages (Jharkhand Amendment) Act",
        "Jharkhand Industrial Establishments (National and Festival Holidays) Act",
        "Mines Act guidelines for surface perimeter installations",
        "EPFO & ESIC Regional Office, Ranchi",
        "Directorate of Factories, Jharkhand",
      ],
      statutoryAssurance:
        "Every client invoice is backed by an audited compliance package: computerized wage registers, bank transaction confirmation, and individual employee PF passbook credit receipts.",
    },
    operationalCapabilities: [
      {
        title: "24-48 Hour Regional Mobilization Guarantee",
        description:
          "Our permanent Ranchi operations branch maintains an active pool of trained shift technicians, certified riggers, and facility personnel ready for swift 24-48 hr deployment.",
      },
      {
        title: "Institutional Dignity & VIP Protocol workforce operations",
        description:
          "Elite, polished deployed industrial workforce trained in courteous visitor screening, protocol etiquette, and multi-gate institutional crowd management for universities and PSUs.",
      },
      {
        title: "Remote Mining Yard & Heavy Machinery workforce operations",
        description:
          "Trained rugged skilled industrial workers and certified plant turnaround crew equipped with high-intensity floodlighting and VHF radios for isolated coal yards, sub-stations, and heavy equipment depots.",
      },
      {
        title: "Mechanized Housekeeping & Deep Sanitation",
        description:
          "Commercial floor maintenance, ride-on scrubbing, and bio-waste management for large corporate headquarters and healthcare facilities across Ranchi.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "24-48 Hours",
      benchStrength: "100+ Ready shift technicians",
      supervisoryRatio: "1 Field Supervisor per 15 shift technicians",
      safetyAndOpsSystem: "Cloud-Connected RFID supervisory inspection Digital Shift Audit & DPR Log System",
    },
    faqs: [
      {
        question: "Can OperateServices support remote operations outside Ranchi city, such as in Ramgarh or Patratu?",
        answer:
          "Yes. Our mobile supervisory network covers the entire Ranchi-Ramgarh-Patratu industrial triangle with dedicated supervisory inspection vehicles and 24/7 on-call field officers.",
      },
      {
        question: "Do you supply workforce operations for government institutions and PSUs?",
        answer:
          "Yes. OperateServices has extensive experience serving over 50+ government and PSU clients across Eastern India with 100% statutory clearance on GeM and public tenders.",
      },
      {
        question: "What is your supervisory frequency in the Ranchi cluster?",
        answer:
          "Our field supervisors conduct minimum two unannounced inspections every 24 hours (one during daytime shift change, and one night inspection between 01:00 AM and 04:30 AM).",
      },
    ],
  },
  {
    slug: "guwahati",
    name: "Guwahati – Amingaon Northeast Logistics & FMCG Gateway",
    tagline: "Northeast India's Strategic Freight & Industrial Plant Operations Gateway",
    state: "Assam",
    region: "Kamrup Metropolitan & Rural",
    heroHeadline: "Grade-A Logistics Park workforce operations & Multimodal Cargo Protection for the Northeast Industrial Gateway",
    description:
      "Enterprise skilled industrial workersing, inland container depot (ICD) access control, and supply chain loss prevention across Guwahati's Amingaon logistics corridor, Palashbari, and Chaygaon FMCG manufacturing hubs.",
    strategicImportance:
      "Guwahati is the undisputed commercial and logistics gateway to all seven northeastern states. The Amingaon Inland Container Depot (ICD) and the national highway logistics corridor handle thousands of heavy trucks and intermodal freight containers weekly. Managing cargo shrinkage, verifying container tamper seals, and ensuring disciplined labor shift management are mission-critical for multinational FMCG, pharma, and e-commerce companies operating in this gateway.",
    keyIndustrialZones: [
      {
        name: "Amingaon Inland Container Depot (ICD) & Rail Hub",
        focus: "Dry Port Logistics, Custom Clearance Yards, Multi-Modal Freight",
        location: "North Guwahati / Brahmaputra North Bank",
      },
      {
        name: "Palashbari – Mirza Industrial Belt",
        focus: "Pharmaceuticals, Cosmetics Manufacturing, Cold Storage Warehouses",
        location: "Kamrup Rural / Airport Axis",
      },
      {
        name: "Chaygaon Mega Industrial & Food Park",
        focus: "Food Processing, Beverage Bottling, Large Scale Warehouses",
        location: "NH-17 Guwahati Outer Belt",
      },
      {
        name: "Changsari Logistics & FMCG Staging Hub",
        focus: "E-Commerce Fulfilment Centers, 3PL Distribution Facilities",
        location: "North Guwahati Bypass",
      },
      {
        name: "Bamunimaidam Industrial Estate",
        focus: "Light Engineering, Printing, Commercial Warehousing",
        location: "Guwahati City Industrial Core",
      },
    ],
    targetSectors: [
      "Inland Container Depots (ICD) & 3PL Logistics Parks",
      "FMCG, Food Processing & Beverage Bottling Plants",
      "Pharmaceutical Manufacturing & Cold Chain Logistics",
      "Tea Warehousing, Blending & Export Hubs",
      "Corporate Regional Headquarters & Automotive Dealerships",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Assam Contract Labour (Regulation & Abolition) & Factories Act Rules",
      minimumWageAuthority: "Labour Welfare Department, Government of Assam (Minimum Wages Notification for Scheduled Employment)",
      clraRequirements: "Registration under Contract Labour (Regulation & Abolition) Assam Rules, mandatory Form V and local employment quota compliance.",
      keyRegulations: [
        "Assam Shops and Establishments Act, 1971",
        "The Factories Act, 1948 (Assam Rules)",
        "North East Industrial Development Scheme (NEIDS) statutory guidelines",
        "EPFO Regional Office, Guwahati",
        "ESIC Regional Office, Guwahati",
      ],
      statutoryAssurance:
        "OperateServices manages unified payroll compliance adhering strictly to Assam state wage notifications, ensuring that multinational logistics tenants operate with zero risk of labor enforcement notices.",
    },
    operationalCapabilities: [
      {
        title: "24-48 Hour Northeast Regional Mobilization",
        description:
          "Our Guwahati deployment unit provides rapid shift technicians mobilization across Kamrup Metro and Kamrup Rural industrial zones within 24 to 48 hours of requirement confirmation.",
      },
      {
        title: "Inland Container Depot (ICD) Seal & Gate Audit",
        description:
          "Specialized container workforce operations checks: bolt seal integrity verification, 7-point container physical inspection, driver KYC logging, and computerized weigh-slip validation.",
      },
      {
        title: "Bilingual skilled industrial workers (Assamese, Hindi, Bengali, English)",
        description:
          "Culturally attuned, police-verified deployed industrial workforce who can communicate fluently with interstate truck drivers as well as corporate regional management.",
      },
      {
        title: "Multi-Acre Logistics Park RFID Perimeter supervisory inspection",
        description:
          "supervisory shift audit wand system tracking nighttime supervisory inspection around isolated perimeter boundaries, floodlit staging lanes, and diesel storage tanks.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "24-48 Hours",
      benchStrength: "100+ Northeast Staged shift technicians",
      supervisoryRatio: "1 Field Supervisor per 14 deployed industrial workforce",
      safetyAndOpsSystem: "Real-Time Cloud RFID shift technicians supervisory inspection Wand System",
    },
    faqs: [
      {
        question: "Does OperateServices operate across all industrial hubs in Greater Guwahati?",
        answer:
          "Yes, we provide skilled industrial workersing and facility management across Amingaon, Changsari, Palashbari, Chaygaon, and Bamunimaidam, as well as Guwahati commercial districts.",
      },
      {
        question: "Can you manage workforce operations for international pharma and FMCG distribution centers?",
        answer:
          "Yes. We specialize in Grade-A warehousing workforce operations, complying with GMP norms, clean-room soft services, and strict visitor/cargo logging for pharmaceuticals and FMCG leaders.",
      },
      {
        question: "What is your procedure for emergency replacement of shift technicians in Guwahati?",
        answer:
          "We maintain a 15% active standby bench at our Guwahati operations base. Any absent shift technicians or emergency augmentation is fulfilled within 2 to 4 hours.",
      },
    ],
  },
  // ─── West Bengal Primary Industrial & B2B Manpower Corridors (4 Added) ────
  {
    slug: "dankuni-hooghly-industrial-belt",
    name: "Dankuni – Hooghly Multi-Modal Logistics & NH-19/NH-16 Corridor",
    tagline: "Eastern India's Largest Warehousing, Loading/Unloading & Factory Manpower Axis",
    state: "West Bengal",
    region: "Hooghly & Howrah Logistics Belt",
    heroHeadline: "Bulk Warehouse Manpower, Hamali Loading Gangs & Industrial Plant Operations for Dankuni–Dhulagarh–Uluberia",
    description:
      "Dedicated B2B blue-collar manpower supply, container loading/unloading (Hamali/Mutia) gangs, industrial electricians, material handling supervisors, and CLRA Form-VI & Factories Act technical shift operations across Dankuni, Dhulagarh, Ranihati, Sankrail, Uluberia, and Singur along NH-19 and NH-16.",
    strategicImportance:
      "Converging the Eastern Dedicated Freight Corridor (EDFC) rail terminus in Dankuni with the NH-19 (Delhi Road) and NH-16 (Bombay Road) warehousing belts — and accelerated by the West Bengal Investment Promotion Policy 2026 (WBIP 2026) warehousing, cold-chain, and manufacturing incentives — the Hooghly-Howrah logistics axis processes over 60% of Eastern India's e-commerce, FMCG, cold storage, and automotive distribution volume. Operations across ESR Uluberia and SFA Logistics Park Dankuni fail without zero-shrinkage gate controls and punctual 24/7 shift labor.",
    keyIndustrialZones: [
      {
        name: "Dankuni Multi-Modal Logistics & EDFC Rail Belt",
        focus: "E-Commerce Fulfilment, Cold Storage, Rail-Road Freight Terminals",
        location: "Dankuni, Hooghly (NH-19)",
      },
      {
        name: "Dhulagarh – Ranihati – Panchla Logistics Park Cluster",
        focus: "FMCG Distribution, Cold Chain Warehouses, Parcel Cross-Docking",
        location: "NH-16 Bombay Road, Howrah",
      },
      {
        name: "Sankrail Poly Park, Food Park & Sudha Ras Complex",
        focus: "Plastics Processing, Edible Oils, Beverage Bottling, Cold Storage",
        location: "Sankrail Block, Howrah",
      },
      {
        name: "Uluberia – ESR & Industrial Growth Centre",
        focus: "Heavy 3PL Warehousing, Structural Steel, MSME Fabrication",
        location: "Uluberia, NH-16",
      },
      {
        name: "Baltikuri – Dasnagar – Liluah Karkhana Engineering Cluster",
        focus: "Foundries, Lathe Workshops, Packaging & Material Handling",
        location: "North & Central Howrah",
      },
    ],
    targetSectors: [
      "3PL Warehouses & E-Commerce Fulfilment Centers",
      "Cold Storage & Agro-Processing Godowns",
      "Container Freight Stations & Rail Goods Sheds",
      "FMCG & Beverage Manufacturing Plants",
      "MSME Karkhanas, Foundries & Sheet Metal Units",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "West Bengal Contract Labour (Regulation & Abolition) & Factories Act Rules",
      minimumWageAuthority: "Office of the Labour Commissioner, Government of West Bengal (Zone A Municipal/KMDA/HDA & Zone B Rural Schedules)",
      clraRequirements: "Form-V Principal Employer registration & Labour License under West Bengal Contract Labour (R&A) Rules, plus half-yearly Form XXIV returns.",
      keyRegulations: [
        "West Bengal Minimum Wages Act (Zone A ₹10,558 / Zone B ₹9,760 Unskilled baseline — Jul–Dec 2026)",
        "EPF Employer Burden at 13.00% (12% EPF + 0.5% EDLI + 0.5% Admin) with monthly TRRN/ECR proof",
        "ESIC Employer Contribution 3.25% on gross wages up to ₹21,000",
        "West Bengal Labour Welfare Fund (₹3 Employee / ₹30 Employer biannual June & December)",
        "The Factories Act, 1948 (West Bengal Rules) & Payment of Bonus Act (8.33%)",
      ],
      statutoryAssurance:
        "All warehouse loaders, machine helpers, electricians, and CLRA Form-VI & Factories Act shift technicians along the Dankuni-Hooghly belt receive 100% NEFT bank wage transfers by the 7th of each month with complete ECR and ESIC challan verification.",
    },
    operationalCapabilities: [
      {
        title: "24-48 Hour Bulk Hamali & Warehouse Loader Mobilization",
        description:
          "Staged manpower pools across Dankuni, Serampore, and Howrah enable deploying 15 to 200+ vetted loaders, unloaders, sorters, and barcode helpers within 24–48 hours.",
      },
      {
        title: "100-Ton Weighbridge & Dispatch Anti-Shrinkage Protocols",
        description:
          "Independent OperateServices weighbridge auditors and gate marshals reconcile e-way bills, bolt seals, and gross-tare slips around the clock.",
      },
      {
        title: "24x7 Technical MEP & Chiller Maintenance Crew",
        description:
          "On-site licensed HT/LT electricians, cold storage HVAC mechanics, and commercial plumbers maintaining 99.8% facility uptime.",
      },
      {
        title: "Biometric Attendance & CLRA Dispute Insulation",
        description:
          "Zero-substitution biometric check-ins with complete Form-V statutory indemnity isolating warehouse operators from union or principal-employer liability.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "24-48 Hours",
      benchStrength: "450+ Howrah-Hooghly Personnel",
      supervisoryRatio: "1 Field Officer per 15 Staff",
      safetyAndOpsSystem: "Biometric Turnstiles + Cloud RFID supervisory shift audit Wands",
    },
    faqs: [
      {
        question: "Can OperateServices supply contract loading and unloading labor (Hamali) in Dankuni and Dhulagarh?",
        answer:
          "Yes. OperateServices supplies CLRA-licensed warehouse loading/unloading gangs, dock helpers, and container stuffing/destuffing crews on both monthly fixed-roster and tonnage/volume SLAs across Dankuni, Dhulagarh, Uluberia, and Sankrail.",
      },
      {
        question: "What minimum wage zone applies to Dankuni and Dhulagarh industrial hubs?",
        answer:
          "Municipal/notified areas of Dankuni, Serampore, Howrah, and Uluberia operate under WB Wage Zone A (₹10,558 Unskilled / ₹11,615 Semi-Skilled / ₹12,777 Skilled for Jul–Dec 2026), whereas interior Gram Panchayat blocks such as Panchla or Singur follow Zone B schedules.",
      },
      {
        question: "Do you deploy industrial electricians and cold-storage HVAC technicians on contract?",
        answer:
          "Yes. Our Technical MEP division deploys licensed 3-phase/HT/LT electricians, DG set operators, and refrigeration mechanics on annual maintenance or dedicated shift contracts.",
      },
    ],
  },
  {
    slug: "haldia-petrochemical-port-industrial-zone",
    name: "Haldia Port, Petrochemical & Coastal Industrial Belt",
    tagline: "Deep-Water Port, Hazchem Refinery & Purba/Paschim Medinipur Manpower Command",
    state: "West Bengal",
    region: "Haldia – Kolaghat – Kharagpur Belt",
    heroHeadline: "Hazchem-Trained Industrial Workforce, Pipe Fitters & Port Industrial Muster & Gate Operations for Haldia & Kharagpur",
    description:
      "Specialized contract manpower, industrial plumbers and pipe fitters, HVAC/utility mechanics, cargo handling helpers, and CLRA Form-VI & Factories Act fire-safety workforce operations across Haldia Dock Complex, Durgachak, Sutahata, Kolaghat Thermal belt, and Vidyasagar Industrial Park (Kharagpur).",
    strategicImportance:
      "Home to Haldia Petrochemicals, Indian Oil Refinery, edible oil refineries, chemical tank terminals, and Kolkata Port's deep-water dock system—linked inland via Kolaghat and NH-16 to Kharagpur's Vidyasagar Industrial Park and catalyzed by the West Bengal Investment Promotion Policy 2026 (WBIP 2026) coastal chemical, logistics, and green-manufacturing incentives—this corridor demands PPE-disciplined workers trained in ATEX/Hazchem safety, ISPS port protocols, pipe-fitting/MEP maintenance, and continuous 3-shift heavy plant uptime.",
    keyIndustrialZones: [
      {
        name: "Haldia Dock Complex (HDC) & Port Bonded Terminals",
        focus: "Container Handling, Edible Oil Terminals, Dry Bulk Cargo & Dock Warehouses",
        location: "Haldia, Purba Medinipur",
      },
      {
        name: "Haldia Petrochemical, Refinery & Chemical Cluster",
        focus: "Polymers, Downstream Petrochemicals, Industrial Gases, Resins",
        location: "Durgachak – Chiranjibpur, Haldia",
      },
      {
        name: "Vidyasagar Industrial Park (WBIDC — 1,166 Acres)",
        focus: "Heavy Earthmoving Machinery, Auto Components, Steel Fabrication",
        location: "Kharagpur, Paschim Medinipur (NH-16)",
      },
      {
        name: "Kolaghat – Mecheda Thermal & Engineering Corridor",
        focus: "Power Plant Ancillaries, Fly-Ash Processing, Cold Chain Godowns",
        location: "Kolaghat, NH-16 / NH-116",
      },
    ],
    targetSectors: [
      "Petrochemicals, Lubricants & Edible Oil Refineries",
      "Port Freight Forwarding & Bonded Warehouses",
      "Thermal Power & Heavy Machinery Plants",
      "Industrial Piping, ETP/STP & Utility Maintenance",
      "Export Agro-Storage & Coastal Cold Storage",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "West Bengal CLRA Form-VI statutory compliant & ISPS Port Facility workforce operations Alignment",
      minimumWageAuthority: "Labour Commissionerate, Government of West Bengal (Zone A for Haldia, Durgachak, Kolaghat, Kharagpur; Zone B for non-municipal pockets)",
      clraRequirements: "Strict Central/State CLRA licensing, Gate-Pass police clearance verification, and Form 35 Factory Act medical fitness records.",
      keyRegulations: [
        "WB Minimum Wages Zone A (₹10,558 Unskilled / ₹12,777 Skilled — Jul–Dec 2026)",
        "The Petroleum Act & Explosives Rules safety protocol alignment",
        "Mandatory EPFO 13% + ESIC 3.25% + Group Personal Accident (WC) coverage",
        "ISPS / Port Trust gate access & hazardous area PPE mandates",
      ],
      statutoryAssurance:
        "Complete CLRA indemnity with verified ECRs, hazardous-duty safety gear compliance, and zero strike/interruption manpower continuity backed by our Haldia Port Command Desk.",
    },
    operationalCapabilities: [
      {
        title: "Utility Maintenance & STP/WTP Pipe Fitters",
        description:
          "Certified industrial plumbers, pipeline fitters, TIG/ARC welders, and pump-house attendants for chemical refineries and industrial estates.",
      },
      {
        title: "Fire Safety Marshals & Hazchem Gate technical shift operations",
        description:
          "shift technicians trained in industrial hydrant operations, breathalyzer screening of tanker drivers, and strict no-spark / contraband gate checks.",
      },
      {
        title: "Heavy Packing, Bagging & Dock Loading Teams",
        description:
          "Contract bagging line helpers, palletizers, and truck loading gangs for fertilizer, polymer, and edible oil plants.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "24-48 Hours",
      benchStrength: "250+ Medinipur & Haldia Staff",
      supervisoryRatio: "1 Safety/Field Supervisor per 12 Personnel",
      safetyAndOpsSystem: "EX-Rated Flashlights + Geofenced RFID supervisory inspection Network",
    },
    faqs: [
      {
        question: "Do you supply skilled ITI fitters, welders, and industrial helpers in Haldia and Kharagpur?",
        answer:
          "Yes. OperateServices supplies tested ITI welders, maintenance fitters, pipe fitters, electricians, and factory floor helpers across Haldia Industrial Belt and Vidyasagar Industrial Park in Kharagpur with full statutory PF/ESIC compliance.",
      },
      {
        question: "What wage zone covers Haldia and Kolaghat deployments?",
        answer:
          "Haldia Municipality, Haldia Development Authority notified sectors (Durgachak), Kolaghat thermal township, and Kharagpur Municipality operate under West Bengal Wage Zone A.",
      },
    ],
  },
  {
    slug: "durgapur-asansol-heavy-industrial-belt",
    name: "Durgapur – Panagarh – Asansol Heavy Steel & Coal Belt",
    tagline: "Rarh Bengal Steel, Sponge Iron, Mining Support & Industrial Manpower Network",
    state: "West Bengal",
    region: "Paschim & Purba Bardhaman + Bankura + Purulia",
    heroHeadline: "Factory Workforce, Heavy Shifting Riggers & Steel Plant workforce operations for Durgapur, Asansol & Panagarh",
    description:
      "High-volume factory helpers, karkhana workers, ITI welders/fitters, heavy machinery rigging crews, industrial electricians, and armed/unarmed plant workforce operations serving Durgapur, Asansol, Raniganj, Andal, Panagarh Industrial Park, Burdwan, Barjora, and Raghunathpur.",
    strategicImportance:
      "The Ruhr of Eastern India spans Durgapur-Asansol's integrated steel plants and sponge iron kilns, the 1,445-acre Panagarh Industrial Park along NH-19, Barjora's engineering cluster in Bankura, and Raghunathpur's thermal/steel corridor in Purulia. Managing labor supply here requires proven union-interface maturity, 24/7 anti-scrap-pilferage workforce operations, and certified technical hands.",
    keyIndustrialZones: [
      {
        name: "Panagarh Industrial Park (WBIDC — 1,445 Acres)",
        focus: "Chemicals, Fertilizers, Heavy Manufacturing, Logistics Parks",
        location: "Panagarh / Kanksa, NH-19",
      },
      {
        name: "Durgapur Steel Plant (DSP), Alloy Steel & DPL Corridor",
        focus: "Integrated Steel, Sponge Iron, Industrial Gases, Refractories",
        location: "Durgapur Municipal Corp.",
      },
      {
        name: "Asansol – Burnpur (IISCO) – Jamuria – Kulti Belt",
        focus: "Metallurgy, Wire Drawing, Coke Ovens, Railway Equipment",
        location: "ADDA Jurisdiction, Paschim Bardhaman",
      },
      {
        name: "Barjora Industrial Park & Raghunathpur Power/Steel Zone",
        focus: "Ferro-Alloys, Iron Foundries, Plastics & Thermal Power",
        location: "Bankura & Purulia Borders",
      },
    ],
    targetSectors: [
      "Integrated Steel, Sponge Iron & Ferro-Alloy Plants",
      "Cement Grinding Units & Refractories",
      "Chemical & Fertilizer Processing Facilities",
      "Heavy Engineering Foundries & CNC Workshops",
      "Mineral Yards & Coal Washeries",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "West Bengal CLRA Form-VI statutory compliant + ADPC Commissionerate Police Verification",
      minimumWageAuthority: "West Bengal Labour Commissionerate (Zone A across ADDA / Durgapur / Asansol / Panagarh / Burdwan; Central Sphere CLC(C) for SAIL/ECL/PSUs)",
      clraRequirements: "Mandatory Form-V issuance, Standing Orders adherence, and annual bonus provisioning before Puja cycles.",
      keyRegulations: [
        "Factories Act 1948 (Hot-Area Safety, PPE, Medical Checkup Form 35)",
        "EPF 13.00% + ESIC 3.25% + Group Accidental Cover",
        "Strict adherence to Central Sphere wage orders for PSU/Mining installations",
        "WB Minimum Wages Zone A for Durgapur/Asansol/Panagarh/Burdwan/Raniganj",
      ],
      statutoryAssurance:
        "Zero wage leakage, dual-audit attendance reconciliation, and battle-tested quick reaction support protecting factory gates across Paschim & Purba Bardhaman.",
    },
    operationalCapabilities: [
      {
        title: "Skilled ITI Trades, Welders & Furnace Floor Helpers",
        description:
          "Deployment of TIG/MIG/ARC welders, crane riggers, material movement helpers, and packaging line staff certified for heavy plant floors.",
      },
      {
        title: "Heavy Machinery Shifting & Plant Relocation Gangs",
        description:
          "Contractual rigging and industrial shifting teams equipped for lathe, press, and warehouse rack installations.",
      },
      {
        title: "Weighbridge & Scrap Loss Prevention",
        description:
          "Armed shift technicians and dual-custody weighbridge controllers eliminating alloy and billet diversion at dispatch gates.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "24-48 Hours",
      benchStrength: "400+ Rarh Bengal Workforce",
      supervisoryRatio: "1 Field Supervisor per 12 Industrial Workers",
      safetyAndOpsSystem: "GPS + RFID Night-Shift Utility & Safety Oversight & Weighbridge Gate Sync",
    },
    faqs: [
      {
        question: "Do you serve Panagarh Industrial Park and Barjora in addition to Durgapur?",
        answer:
          "Yes. Our Durgapur regional desk maintains direct operational coverage for Panagarh Industrial Park, Durgapur, Andal, Asansol, Jamuria, Raniganj, Burdwan, Barjora, and Raghunathpur with 24–48 hour deployment SLAs.",
      },
      {
        question: "Can OperateServices handle Central Sphere wages for PSU plants alongside State Zone A wages?",
        answer:
          "Yes. We run dual-sphere payroll tables covering Central Labour Commissioner (CLC-C) orders for PSUs and West Bengal Zone A/B schedules for private MSMEs and factories.",
      },
    ],
  },
  {
    slug: "kolkata-it-data-center-corridor-sector-v-new-town",
    name: "Kolkata IT, CBD & Commercial Support Corridor (Sector V – New Town – CBD)",
    tagline: "Corporate Housekeeping, MEP Technical Staffing, Pantry/Office Support & Grade-A workforce operations",
    state: "West Bengal",
    region: "Salt Lake Sector V – New Town – Kolkata CBD – Bantala",
    heroHeadline: "IFM, Office Boys, Pantry Staff, HVAC/Electrical Technicians & Corporate workforce operations across Kolkata",
    description:
      "End-to-end Integrated Facility Management (IFM), commercial HVAC/chiller technicians, HT/LT electricians, commercial plumbers, mechanized housekeeping, office peon/pantry staff, corporate office shifting crews, and CLRA Form-VI & Factories Act concierge workforce operations for Salt Lake Sector V, New Town Rajarhat, Ecospace, Park Street, Camac Street, BBD Bagh, and Bantala IT/Leather zones.",
    strategicImportance:
      "Serving multinational IT/ITES towers in Salt Lake Sector V and New Town, financial headquarters in Park Street–Camac Street–BBD Bagh, wholesale godowns in Burrabazar, and exporters in Bantala Kolkata Leather Complex, Kolkata's commercial core demands groomed, police-verified support staff alongside 24/7 engineering technicians.",
    keyIndustrialZones: [
      {
        name: "Salt Lake Electronics Complex (Sector V — NDITA)",
        focus: "IT/ITES Campuses, Fintech Data Centers, Telecom & R&D",
        location: "Bidhannagar, Kolkata",
      },
      {
        name: "New Town Financial Hub & Ecospace – Infospace Corridor",
        focus: "Tier-1 Corporate Towers, GCCs, Healthcare & Commercial Malls",
        location: "New Town Rajarhat (NKDA)",
      },
      {
        name: "Park Street – Camac Street – BBD Bagh Central Business District",
        focus: "Banks, Corporate HQs, Consulates, Law Firms & Retail Plazas",
        location: "Central Kolkata (KMC)",
      },
      {
        name: "Bantala Kolkata Leather Complex (KLC) & Kasba–Topsia",
        focus: "Tannery Exports, Footwear Plants, Industrial Estate & IT Zones",
        location: "East Kolkata / South 24 Parganas",
      },
    ],
    targetSectors: [
      "IT/ITES Software Parks & Hyperscale Data Centers",
      "Banking, NBFC & Corporate Headquarters",
      "Tertiary Hospitals, Laboratories & Educational Campuses",
      "Wholesale Trade Hubs (Burrabazar) & Export Parks (Bantala)",
      "Commercial Relocation & Interior Fit-Out Workforces",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "West Bengal CLRA Form-VI statutory compliant + Kolkata Police / Bidhannagar Commissionerate Verification",
      minimumWageAuthority: "West Bengal Minimum Wages Act — Strictly Zone A across KMC, Bidhannagar Municipal Corporation, and NKDA",
      clraRequirements: "100% EPFO, ESIC, West Bengal LWF, Professional Tax Form VIII, and Form-V contractor compliance.",
      keyRegulations: [
        "WB Minimum Wages Zone A (Unskilled ₹10,558 / Semi-Skilled ₹11,615 / Skilled ₹12,777 / Highly Skilled ₹14,054 — Jul–Dec 2026)",
        "Standardized QA/QC SOP Audits & Green/Diversey Eco-Chemical Housekeeping Standards",
        "CLRA Section 21 Principal Employer Indemnity",
        "Strict Background & Aadhaar/Police Clearance Verification",
      ],
      statutoryAssurance:
        "Audited monthly compliance packs (bank wage register, ECR TRRN, ESIC challan, PT & GST receipts) delivered before billing settlement.",
    },
    operationalCapabilities: [
      {
        title: "24x7 Technical MEP (Electricians, HVAC & Plumbers)",
        description:
          "Licensed 3-phase/HT/LT electricians, BMS/chiller technicians, and commercial plumbers maintaining Tier-A tower uptime.",
      },
      {
        title: "Groomed Office Boys, Peons, Pantry & Executive Support",
        description:
          "Uniformed, etiquette-trained corporate office support staff, pantry stewards, boardroom attendants, and mailroom runners.",
      },
      {
        title: "Weekend Commercial Office Shifting & IT Moving Crews",
        description:
          "Zero-downtime Friday-to-Sunday office furniture, server rack, and workstation shifting teams.",
      },
      {
        title: "corporate front-desk & IFM coordination & Mechanized Deep Cleaning",
        description:
          "Bilingual front-desk Site Safety & Operations Supervisor paired with ride-on scrubbers and IRATA facade cleaning teams.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "12-24 Hours",
      benchStrength: "1,200+ Greater Kolkata & Barrackpore Personnel",
      supervisoryRatio: "1 Operations Officer per Campus",
      safetyAndOpsSystem: "Turnstile Biometrics + Daily Digital FM Checklists",
    },
    faqs: [
      {
        question: "Can OperateServices manage both corporate housekeeping, office boys, and MEP electricians under one vendor code?",
        answer:
          "Yes. OperateServices functions as a single-vendor IFM and manpower partner across Sector V, New Town, and Kolkata CBD, consolidating electricians, HVAC techs, plumbers, cleaners, pantry/peon staff, and CLRA Form-VI & Factories Act shift technicians on one compliant invoice.",
      },
      {
        question: "Do you handle commercial office shifting in Salt Lake Sector V and Park Street?",
        answer:
          "Yes. Our commercial shifting division executes after-hours and weekend office relocations, server rack handling, and modular furniture movement with trained packers and supervisors.",
      },
    ],
  },
];



export const MAHARASHTRA_CORRIDORS: CorridorData[] = [
  {
    slug: "pune-chakan-talegaon-auto-axis",
    name: "Pune – Chakan – Talegaon – Ranjangaon Auto & Engineering Corridor",
    tagline: "Automotive, Heavy Engineering & EV Manufacturing Workforce & Industrial Manpower Network",
    state: "Maharashtra",
    region: "Western Maharashtra (Pune Belt)",
    heroHeadline: "Integrated B2B Industrial Workforce, Technical Manpower & CLRA Form-VI & Factories Act workforce operations for Maharashtra Premier Automotive Hub",
    description:
      "OperateServices is an Integrated B2B Industrial Workforce & Facility Partner delivering CLRA Form-VI statutory compliant enterprise industrial manpower, automated gate logistics, factory blue-collar assembly workers, licensed HT/LT electricians, and Mathadi-compliant loading gangs across Chakan, Talegaon, Bhosari, and Ranjangaon MIDC.",
    strategicImportance:
      "As the Detroit of India, the Pune-Chakan-Talegaon-Ranjangaon axis generates over 20% of the nation automobile and EV output. OperateServices provides high-reliability 24x7 workforce solutions that prevent production downtime, cargo hijackings along highway bottlenecks, and local union friction.",
    keyIndustrialZones: [
      {
        name: "Chakan MIDC (Phases I–V)",
        focus: "Automotive OEMs (Mercedes, VW, Bajaj, Mahindra), EV Battery Assembly, Heavy Engineering",
        location: "NH-60 / Chakan-Talegaon Highway Axis",
      },
      {
        name: "Talegaon MIDC (Industrial & Floriculture)",
        focus: "Heavy Fabrication, Automobile Assembly (General Motors Node), Logistics Parks",
        location: "Old Mumbai-Pune Highway (NH-48)",
      },
      {
        name: "Bhosari & Pimpri MIDC Engineering Complex",
        focus: "High-Precision Machining, Tool & Die Making, Auto Components, Hydraulics",
        location: "PCMC Municipal Corporation Core",
      },
      {
        name: "Ranjangaon 5-Star MIDC",
        focus: "White Goods (LG, Whirlpool), Automotive Powertrains (Stellantis/Fiat), Electronics",
        location: "Pune-Ahmednagar Highway (SH-27)",
      },
      {
        name: "Shirwal & Khandala MIDC",
        focus: "Consumer Durables (Godrej), Industrial Refrigeration, Auto Ancillaries",
        location: "Pune-Satara Highway Axis",
      },
    ],
    targetSectors: [
      "Automobile OEMs & Tier-1/Tier-2 Ancillaries",
      "Electric Vehicle (EV) Powertrain & Battery Assembly",
      "White Goods & Heavy Consumer Electronics",
      "Precision CNC Machining, Tooling & Hydraulics",
      "Mega Logistics Parks & Grade-A Automated Warehousing",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Maharashtra Contract Labour (R&A) Act & Mathadi Board Rules (Home Department Controlling Authority Labour Jurisdiction)",
      minimumWageAuthority: "Office of the Labour Commissioner, Government of Maharashtra (Engineering & Shops/Commercial Zone I Notifications)",
      clraRequirements: "Mandatory registration under Contract Labour (Regulation & Abolition) Maharashtra Rules with Unified Portal Form V principal verification.",
      keyRegulations: [
        "Maharashtra Mathadi, Hamal and Other Manual Workers Act, 1969 (Section 5 / Section 22 Captive Exemption Compliance)",
        "Maharashtra Fire Prevention and Life Safety Measures Act, 2006 (Form B Biannual Audit Certification)",
        "The Factories Act, 1948 (Maharashtra Rules 1963 — Section 2(n) Occupier Strict Liability Protection)",
        "Bharatiya Nyaya Sanhita (BNS), 2023 — Section 106 Negligence Indemnity & Section 112 Cargo Theft Protection",
        "Maharashtra Labour Welfare Fund (MLWF) Act (2024/2026 Revised Rates: Employee ₹25 / Employer ₹75 Biannual)",
      ],
      statutoryAssurance:
        "100% transparent statutory compliance dossiers with bank transfer proof, monthly EPF ECRs, ESIC payment challans, and MLWF filings delivered prior to monthly invoicing, guaranteeing zero joint-and-several liability for the Principal Employer.",
    },
    operationalCapabilities: [
      {
        title: "Integrated Industrial Workforce Deployment",
        description:
          "Turnkey provision of machine operators, assembly helpers, fitters, welders, and licensed HT/LT electricians with complete EHS training and LOTO (Lockout/Tagout) certification.",
      },
      {
        title: "Mathadi-Compliant & Mechanized Loading Operations",
        description:
          "Dispute-free container loading/unloading, reach truck and pallet jack operations operating under verified captive handling exemptions to prevent wildcat toli extortion.",
      },
      {
        title: "24x7 Quick Reaction & Perimeter workforce operations",
        description:
          "CLRA Form-VI statutory compliant armed shift technicians, automated boom barrier gate automation, AI-powered CCTV surveillance for PPE compliance, and roving night highway supervisory inspection.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "2 Hours (Emergency Mobilization across Chakan, Bhosari & Talegaon)",
      benchStrength: "650+ Active Industrial shift technicians & Blue-Collar Tradesmen on Standby",
      supervisoryRatio: "1:8 Dedicated Field Officer-to-shift technicians Ratio",
      safetyAndOpsSystem: "GPS Real-Time Geofenced supervisory shift audit supervisory inspection & RFID Checkpoints",
    },
    faqs: [
      {
        question: "How does OperateServices resolve Mathadi toli disputes in Chakan and Talegaon MIDC?",
        answer:
          "OperateServices employs mechanized material handling crews (forklifts, reach trucks, dock levelers) operated by certified industrial technicians. Under Section 5 and Section 22 of the Mathadi Act, mechanized internal warehouse handling by regular staff is legally differentiated from manual headloading, preventing unauthorized toli extortion while remaining 100% compliant.",
      },
      {
        question: "Can OperateServices provide licensed HT electricians and STP operators in Pune MIDC?",
        answer:
          "Yes. OperateServices supplies state-certified industrial electricians holding PWD 'A' and 'B' licenses for 33kV/11kV substations, transformer maintenance, DG synchronization, and STP/ETP operations with continuous safety oversight.",
      },
    ],
  },
  {
    slug: "mumbai-thane-raigad-jnpt-corridor",
    name: "Mumbai – Thane – Raigad – JNPT Petrochem & Maritime Logistics Corridor",
    tagline: "Port Logistics, TAPA FSR Warehousing & Red-Zone Hazchem Industrial Manpower",
    state: "Maharashtra",
    region: "Konkan / Mumbai Metropolitan Region (MMR)",
    heroHeadline: "Turnkey Workforce Outsourcing & Maritime Gate Logistics for Nhava Sheva, Bhiwandi & Taloja",
    description:
      "OperateServices operates as an Integrated B2B Workforce & Facility Partner across the MMR freight belt, supplying TAPA FSR-compliant warehouse workforce operations, container freight destuffing gangs, Hazchem-certified chemical plant helpers, and corporate IFM from Nhava Sheva to Bhiwandi.",
    strategicImportance:
      "Handling over 50% of India containerized maritime trade via JNPT Nhava Sheva and hosting over 40 million sq. ft. of Grade-A warehousing in Bhiwandi alongside Taloja chemical park, this corridor requires enterprise-level physical workforce operations and strict statutory compliance.",
    keyIndustrialZones: [
      {
        name: "Bhiwandi Warehousing & Fulfillment Hub",
        focus: "Mega E-Commerce Distribution (Amazon, Flipkart), 3PL Logistics, Retail Supply Chains",
        location: "Mumbai-Nashik Highway (NH-160)",
      },
      {
        name: "JNPT Nhava Sheva Port & CFS Axis",
        focus: "Container Freight Stations, Bonded Warehouses, Customs Cargo Examination",
        location: "Uran / Raigad Coastal Corridor",
      },
      {
        name: "Taloja Industrial Area (MIDC Red Zone)",
        focus: "Petrochemicals, Specialty Chemicals, Bulk Drug Intermediates, Glass & Fertilizers",
        location: "Navi Mumbai-Panvel Link",
      },
      {
        name: "Trans-Thane Creek (TTC) Industrial Area",
        focus: "Data Centers, IT/ITES Campuses, Specialty Engineering, Cold Storage",
        location: "Thane-Belapur Road Axis",
      },
      {
        name: "Tarapur Industrial Area",
        focus: "Bulk Drug APIs, Fine Chemicals, Textile Processing",
        location: "Palghar Coastal Highway",
      },
    ],
    targetSectors: [
      "3PL, Cold Chain & E-Commerce Freight Fulfillment",
      "Maritime Container Logistics & Inland Container Depots (ICDs)",
      "Petrochemicals, Hazardous Chemicals & Bulk Drugs",
      "Hyperscale Data Centers & Corporate Technology Parks",
      "Heavy Marine Engineering & Ship Repair Facilities",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Maharashtra Contract Labour (R&A) Act & Mathadi Board Rules (Controlling Authority, Mumbai/Thane Labour Jurisdiction)",
      minimumWageAuthority: "Labour Commissionerate Maharashtra (Zone I Shops & Establishments and Chemical Schedules)",
      clraRequirements: "Comprehensive CLRA contractor licensing with Form V principal validation and ESIC/EPF sub-codes.",
      keyRegulations: [
        "TAPA (Transported Asset Protection Association) FSR Level-A Physical workforce operations Protocols",
        "Maharashtra Fire Prevention and Life Safety Measures Act, 2006 (Form B Mandate for Chemical Parks)",
        "The Factories Act, 1948 & Major Accident Hazards (MAH) Rules",
        "Bharatiya Nyaya Sanhita, 2023 — Section 112 Cargo Theft Syndicate Suppression",
        "Maharashtra Labour Welfare Fund (MLWF) Compliance",
      ],
      statutoryAssurance:
        "Complete immunity for logistics park occupiers and plant heads through audited monthly wage transfers, ECR filings, and statutory register maintenance.",
    },
    operationalCapabilities: [
      {
        title: "TAPA FSR Logistics & Container Industrial Muster & Gate Operations",
        description:
          "Automated ANPR vehicle logging, container bolt seal verification, driver biometric screening, and anti-shrinkage sentry governance across high-velocity loading docks.",
      },
      {
        title: "Hazchem & Confined Space Industrial Helpers",
        description:
          "Specially trained workforce equipped with level-appropriate PPE, breathing apparatus, and HAZWOPER protocols for chemical manufacturing in Taloja and Tarapur.",
      },
      {
        title: "Mechanized Logistics Warehouse Staffing",
        description:
          "Bulk deployment of WMS barcode scanner associates, sortation line helpers, high-reach forklift operators, and 24x7 shift loading crews across Bhiwandi.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "2 Hours (Immediate response across Bhiwandi, Taloja & Navi Mumbai)",
      benchStrength: "800+ Vetted Logistics Associates & Armed Marine shift technicians",
      supervisoryRatio: "1:10 Field Officer Ratio with 24x7 Control Room Monitoring",
      safetyAndOpsSystem: "AI-Enabled CCTV Thermal Perimeter Monitoring & GPS Roving supervisory inspection",
    },
    faqs: [
      {
        question: "Do you provide TAPA FSR compliant workforce operations for warehouses in Bhiwandi?",
        answer:
          "Yes. OperateServices designs and executes TAPA FSR Level-A and Level-B compliant workforce operations programs for 3PL and e-commerce warehouses in Bhiwandi, including high-workforce operations dock controls, CCTV coverage, vehicle undercarriage mirrors, and dual-sentry gate inspections.",
      },
      {
        question: "Are OperateServices chemical plant workers trained for Hazchem safety in Taloja?",
        answer:
          "Yes. All workforce members deployed to Taloja and Tarapur chemical estates undergo certified industrial safety induction covering chemical splash response, eye-wash stations, gas detection awareness, and Factory Rule 73 EHS procedures.",
      },
    ],
  },
  {
    slug: "aurangabad-auric-dmic-corridor",
    name: "Chhatrapati Sambhajinagar (Aurangabad) – AURIC Smart City Corridor",
    tagline: "DMIC Greenfield Node, EV Manufacturing & Precision Tooling Workforce Hub",
    state: "Maharashtra",
    region: "Marathwada / Samruddhi Expressway Belt",
    heroHeadline: "Industrial Manpower Outsourcing & Enterprise Facility Management for AURIC Shendra-Bidkin & Waluj",
    description:
      "OperateServices delivers integrated blue-collar workforce solutions, precision machine operators, licensed substation electricians, and CLRA Form-VI & Factories Act workforce operations across AURIC (Shendra-Bidkin) and the Waluj auto manufacturing cluster.",
    strategicImportance:
      "As India first greenfield smart industrial city under the Delhi-Mumbai Industrial Corridor (DMIC) spanning 10,000 acres, Chhatrapati Sambhajinagar is a global hub for auto engineering, defense hardware, and pharmaceutical synthesis connected by the Samruddhi Mahamarg.",
    keyIndustrialZones: [
      {
        name: "AURIC Shendra Smart City Node",
        focus: "Electric Vehicles, Green Hydrogen, Electronics System Design (ESDM), Precision Auto Components",
        location: "Jalna Road / Samruddhi Mahamarg Access",
      },
      {
        name: "AURIC Bidkin Industrial Node",
        focus: "Mega Manufacturing, Heavy Metallurgy, Defense Hardware, Food Processing",
        location: "Bidkin-Paithan Highway Corridor",
      },
      {
        name: "Waluj Industrial Area (MIDC)",
        focus: "Automotive Two-Wheeler Cluster (Bajaj Ecosystem), White Goods, Foundry & Stamping",
        location: "Pune-Aurangabad Highway (SH-60)",
      },
      {
        name: "Chikalthana MIDC",
        focus: "Pharmaceutical Formulations, Bulk Drugs, Electrical Engineering",
        location: "Chhatrapati Sambhajinagar Urban Periphery",
      },
      {
        name: "Jalna MIDC & Steel Cluster",
        focus: "Steel Re-Rolling Mills, Heavy Ingot Furnaces, Seed Biotechnology",
        location: "Jalna Industrial Highway",
      },
    ],
    targetSectors: [
      "Electric Vehicles (EV) & Smart Mobility Infrastructure",
      "Two-Wheeler & Three-Wheeler Auto Component Stamping",
      "Heavy Steel Re-Rolling, Forging & Metallurgy",
      "Pharmaceutical Formulations & Biotechnology",
      "Electronics Manufacturing Services (EMS)",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Maharashtra Contract Labour (R&A) Act & Mathadi Board Rules (Chhatrapati Sambhajinagar Police Jurisdiction Labour Jurisdiction)",
      minimumWageAuthority: "Deputy Labour Commissioner Office, Aurangabad Division (Engineering Zone I/II Rates)",
      clraRequirements: "Form V principal verification, centralized wage register maintenance, and CLRA statutory licensing.",
      keyRegulations: [
        "DMIC Smart Industrial Township Life Safety & Environmental Regulations",
        "Maharashtra Factories Rules, 1963 — Occupier Liability Protection",
        "Industrial Employment (Standing Orders) Central / State Model",
        "Maharashtra Labour Welfare Fund (MLWF) Remittance",
      ],
      statutoryAssurance:
        "Comprehensive legal indemnity for plant heads and project managers through verified biometric muster rolls, direct bank salary credits, and zero-defect audit compliance.",
    },
    operationalCapabilities: [
      {
        title: "Smart City Utility & Substation Maintenance",
        description:
          "Turnkey deployment of licensed HT/LT electricians, underground utility line inspectors, DG set operators, and water treatment technicians for AURIC plug-and-play estates.",
      },
      {
        title: "Automotive Assembly & Stamping Blue-Collar Gangs",
        description:
          "Vetted machine helpers, press operators, robotic line loaders, and packaging associates trained for high-speed auto manufacturing in Waluj and Shendra.",
      },
      {
        title: "High-workforce operations Industrial Gate Logistics",
        description:
          "ANPR vehicle tracking, 100-ton weighbridge verification, visitor access control, and 24x7 motorized supervisory inspection networks.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "3 Hours (Rapid deployment across Shendra, Waluj & Chikalthana)",
      benchStrength: "450+ Certified Industrial Operators & deployed industrial workforce",
      supervisoryRatio: "1:8 Field Supervisor-to-Worker Ratio",
      safetyAndOpsSystem: "Smart City Integrated CCTV Monitoring & Geofenced RFID supervisory shift audit",
    },
    faqs: [
      {
        question: "Can OperateServices support greenfield industrial unit setups in AURIC Shendra-Bidkin?",
        answer:
          "Yes. OperateServices provides end-to-end workforce mobilization for greenfield plants in AURIC, starting with construction-phase workforce operations, machinery rigging and positioning labor, electrical substation commissioning, through to permanent operational workforce.",
      },
      {
        question: "What are the minimum wage rates applicable to industrial workers in Waluj MIDC?",
        answer:
          "Under the Maharashtra Minimum Wages Act (Engineering Schedule Zone I), unskilled workers earn a minimum basic+VDA of ₹16,800/mo, semi-skilled ₹17,815/mo, and skilled ₹19,240/mo (effective July–Dec 2026), complete with 13% EPF, 3.25% ESIC, and MLWF contributions.",
      },
    ],
  },
  {
    slug: "nagpur-vidarbha-heavy-logistics-corridor",
    name: "Nagpur – Vidarbha Heavy Industry, Steel & Multi-Modal Logistics Belt",
    tagline: "Central India Cargo Transit, 5-Star MIDC Metallurgy & Aerospace Workforce",
    state: "Maharashtra",
    region: "Vidarbha (Zero-Mile India Logistics Hub)",
    heroHeadline: "Enterprise skilled industrial workersing & Heavy Industrial Blue-Collar Staffing for Butibori & MIHAN SEZ",
    description:
      "OperateServices operates as an Integrated Industrial Workforce & Facility Partner across Central India, providing heavy metallurgy helpers, weighbridge skilled industrial workers, rail-siding cargo handlers, and aerospace facility staff in Nagpur.",
    strategicImportance:
      "Located at the geographical crossroads of India (North-South and East-West corridors), Nagpur is home to Butibori Five-Star MIDC (2,428 hectares), MIHAN SEZ (Boeing MRO, Dassault Reliance), and major multi-modal logistics terminals.",
    keyIndustrialZones: [
      {
        name: "Butibori Five-Star MIDC",
        focus: "Heavy Metallurgy, Transmission Towers, Paper Mills, Synthetic Textiles, Heavy Fabrication",
        location: "NH-44 (Nagpur-Hyderabad Highway)",
      },
      {
        name: "MIHAN SEZ & Multi-Modal Cargo Hub",
        focus: "Aerospace MRO (Boeing), Aviation Components (Dassault), Global IT/ITES Campuses",
        location: "Wardha Road / Nagpur Airport Corridor",
      },
      {
        name: "Hingna MIDC",
        focus: "Engineering, Foundry, Packaging, FMCG Manufacturing",
        location: "Nagpur Urban Western Belt",
      },
      {
        name: "Chandrapur Heavy Industrial Axis",
        focus: "Cement Plants (UltraTech, ACC), Thermal Power Generation, Coal Mining Support",
        location: "Nagpur-Chandrapur Corridor (SH-264)",
      },
    ],
    targetSectors: [
      "Heavy Metallurgy, Structural Steel & Transmission Towers",
      "Multi-Modal Logistics, Rail Rakes & Air Cargo Freight",
      "Aerospace Manufacturing, Maintenance & Defense SEZ",
      "Cement Manufacturing, Power Generation & Mining Services",
      "Synthetic Textiles & Industrial Packaging",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Maharashtra Contract Labour (R&A) Act & Mathadi Board Rules (Nagpur Police Commissionerate Labour Jurisdiction)",
      minimumWageAuthority: "Additional Labour Commissioner Office, Nagpur Division (Zone I / Group D+ Schedules)",
      clraRequirements: "Full CLRA registration with statutory Form V verification, computerized wage slip delivery.",
      keyRegulations: [
        "Factories Act, 1948 — High-Temperature Metallurgy Safety & EHS Rules",
        "MIDC Group D+ Special Incentive Compliance Regulations",
        "Bharatiya Nyaya Sanhita, 2023 — Section 303 Heavy Scrap Anti-Theft Protection",
        "Maharashtra Labour Welfare Fund (MLWF) Filings",
      ],
      statutoryAssurance:
        "Complete statutory protection with monthly proof of bank transfers, EPF/ESIC remittance, and safety indemnity protecting the factory Occupier from personal liability.",
    },
    operationalCapabilities: [
      {
        title: "Heavy Metallurgy & Foundry Workforce",
        description:
          "Deployment of furnace helpers, crane operators, structural fitters, and certified riggers with continuous high-temperature PPE enforcement.",
      },
      {
        title: "100-Ton Weighbridge & Rail-Rake Loading Manpower",
        description:
          "Strict gross/tare weighbridge inspection, rail-rake loading verification, scrap yard crane/rigger helpers, and automated batch-loading technicians.",
      },
      {
        title: "Aerospace & Tech Campus Facility Management",
        description:
          "Cleanroom maintenance, mechanized floor scrubbing, BMS control, and executive workforce operations for MIHAN aviation and software centers.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "3 Hours (Rapid mobilization across Butibori, Hingna & MIHAN)",
      benchStrength: "500+ Heavy Industry Workers & skilled industrial workers on Standby",
      supervisoryRatio: "1:8 Supervisory Ratio with Mobile supervisory inspection Command",
      safetyAndOpsSystem: "GPS Geofenced supervisory inspection & High-Mast Infrared Perimeter Cameras",
    },
    faqs: [
      {
        question: "Do you provide scrap pilferage protection for steel plants in Butibori?",
        answer:
          "Yes. OperateServices specializes in heavy metallurgy technical manpower across Butibori and Chandrapur, deploying certified 6G welders, millwright fitters, overhead crane riggers, and plant utilities technicians under Factories Act PTW compliance.",
      },
      {
        question: "Can OperateServices supply blue-collar labor under MIDC Group D+ incentive schemes in Vidarbha?",
        answer:
          "Yes. OperateServices manages full statutory compliance documentation required by industrial units to claim state government SGST reimbursements and electricity duty exemptions under Maharashtra Package Scheme of Incentives (PSI).",
      },
    ],
  },
  {
    slug: "nashik-ambad-precision-engineering-corridor",
    name: "Nashik – Ambad – Satpur Precision Engineering & Defense Cluster",
    tagline: "Aerospace Tooling, Electrical Switchgear & Agro-Industrial Workforce Network",
    state: "Maharashtra",
    region: "North Maharashtra (Khandesh Belt)",
    heroHeadline: "Specialized Technical Blue-Collar Contractors & Corporate workforce operations for Ambad, Satpur & Sinnar MIDC",
    description:
      "OperateServices is an Integrated B2B Industrial Workforce & Facility Partner across North Maharashtra, supplying certified CNC operators, high-voltage electrical switchgear technicians, agricultural processing manpower, and CLRA Form-VI & Factories Act workforce operations.",
    strategicImportance:
      "Nashik is a premier manufacturing triangle hosting Hindustan Aeronautics Limited (HAL Ozar), major defense aerospace suppliers, Bosch, ABB, Schneider Electric, and Mahindra & Mahindra, requiring high-precision technical talent and secure installations.",
    keyIndustrialZones: [
      {
        name: "Ambad MIDC Precision Cluster",
        focus: "Automotive Electricals, Tool & Die Making, Precision Machining, Starter Motors",
        location: "Mumbai-Agra Highway (NH-848)",
      },
      {
        name: "Satpur MIDC Heavy Fabrication Belt",
        focus: "Electrical Switchgear, Transmission Equipment, Heavy Auto Components",
        location: "Trimbak Road Axis",
      },
      {
        name: "Sinnar MIDC & SEZ",
        focus: "Textiles, Agro-Processing, Thermal Power Equipment, Light Engineering",
        location: "Nashik-Pune Highway (NH-60)",
      },
      {
        name: "Ozar Defense Aerospace Node",
        focus: "Fighter Aircraft Assembly (HAL), Avionics, Defense Research & Testing",
        location: "Nashik Airport Corridor",
      },
    ],
    targetSectors: [
      "Precision Tooling, Dies & Hydraulic Components",
      "High-Voltage Electrical Switchgear & Transformer Assembly",
      "Aerospace & Defense Hardware Manufacturing",
      "Automotive Tier-1 & Tier-2 Component Fabrication",
      "Winery, Beverage & Modern Agro-Food Processing",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Maharashtra Contract Labour (R&A) Act & Mathadi Board Rules (Nashik Police Commissionerate Labour Jurisdiction)",
      minimumWageAuthority: "Deputy Labour Commissioner Office, Nashik Division (Zone I / II Schedules)",
      clraRequirements: "Mandatory Form V principal employer validation, wage register Form B compliance.",
      keyRegulations: [
        "The Factories Act, 1948 & Maharashtra Factories Rules 1963",
        "Industrial Employment (Standing Orders) Framework",
        "Maharashtra Labour Welfare Fund (MLWF) Compliance",
      ],
      statutoryAssurance:
        "100% statutory transparency backed by computerized payroll registers, EPF ECRs, ESIC challans, and complete occupier indemnity.",
    },
    operationalCapabilities: [
      {
        title: "Precision CNC Operators & Tooling Technicians",
        description:
          "Provision of ITI-certified CNC lathe operators, VMC technicians, grinding specialists, and assembly line fitters with EHS induction.",
      },
      {
        title: "Industrial Electrical & Switchgear Maintenance",
        description:
          "Substation electricians, control panel wirers, and transformer maintenance technicians certified for industrial high-voltage facilities.",
      },
      {
        title: "Facility workforce operations & Precision CNC & MEP Plant Maintenance",
        description:
          "CLRA Form-VI statutory compliant perimeter shift technicians, access control, material inward/outward gate pass tracking, and 24x7 control room surveillance.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "3 Hours (Rapid mobilization across Ambad, Satpur & Sinnar)",
      benchStrength: "400+ Industrial Technicians & Maintenance & Fabrication Personnel",
      supervisoryRatio: "1:8 Supervisory Ratio",
      safetyAndOpsSystem: "RFID Checkpoint Logging & Mobile supervisory inspection Units",
    },
    faqs: [
      {
        question: "Do you provide skilled CNC machine operators in Ambad MIDC?",
        answer:
          "Yes. OperateServices supplies screened, trade-tested CNC and VMC machine operators, quality inspectors, and assembly line helpers in Ambad and Satpur MIDC with full statutory compliance under the Engineering Minimum Wage schedule.",
      },
      {
        question: "Can OperateServices provide defense-adjacent facility workforce operations near HAL Ozar?",
        answer:
          "Yes. OperateServices deploys ex-servicemen skilled industrial workers with rigorous background verification through Maharashtra Police for high-workforce operations defense engineering and aerospace ancillary installations.",
      },
    ],
  },
];



export const KARNATAKA_CORRIDORS: CorridorData[] = [
  {
    slug: "bengaluru-tumakuru-mega-manufacturing-axis",
    name: "Bengaluru – Tumakuru Mega Manufacturing & High-Tech Axis (NH-48)",
    tagline: "Machine Tools, CBIC Priority Nodes & Mega Logistics Workforce Shield",
    state: "Karnataka",
    region: "South-Central Karnataka (NH-48 Axis)",
    heroHeadline: "Integrated B2B Industrial Workforce, Technical MEP & CLRA Form-VI & Factories Act workforce operations for Peenya to Vasanthanarasapura",
    description:
      "OperateServices operates as an Integrated B2B Industrial Workforce & Facility Partner across NH-48, supplying factory assembly labor, licensed HT/LT electricians, container unloading hamali gangs, and CLRA Form-VI & Factories Act workforce operations from Peenya to Tumakuru.",
    strategicImportance:
      "The heaviest manufacturing and freight logistics spine in South India connecting Bengaluru to Mumbai along Asian Highway 47. Houses over 12,000 factories across Peenya (South Asia largest MSME estate), Nelamangala logistics parks, and the 8,484-acre CBIC node at Vasanthanarasapura.",
    keyIndustrialZones: [
      {
        name: "Peenya Industrial Area (Phases 1–4)",
        focus: "CNC Machine Tools, Hydraulic Valves, Electroplating, Precision Automotive Parts (40 Sq. Km)",
        location: "NH-48 / Tumkur Road, Bengaluru Urban",
      },
      {
        name: "Nelamangala Logistics & Warehousing Hub",
        focus: "3PL Mega Warehouses, E-Commerce Fulfillment, Container Freight Stations",
        location: "Bengaluru Rural Highway Junction",
      },
      {
        name: "Dobbaspet Industrial Area",
        focus: "Heavy Machine Fabrication, Pre-Engineered Buildings (PEB), Electrical Equipment",
        location: "NH-48 / NH-648 Junction",
      },
      {
        name: "Vasanthanarasapura Mega Industrial Park",
        focus: "Chennai-Bengaluru Industrial Corridor (CBIC) Mega Node, Food Park, Machine Tool Park (8,484 Acres)",
        location: "Tumakuru (120 km from Bengaluru)",
      },
    ],
    targetSectors: [
      "Machine Tools, CNC Machining & Precision Fabrication",
      "Automotive Stamping, Hydraulics & Electrical Switchgear",
      "Mega E-Commerce Warehousing & Logistics Fulfillment",
      "Pre-Engineered Steel Structures (PEB) & Heavy Engineering",
      "Food Processing, Cold Chains & Agricultural Packaging",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Karnataka Contract Labour (R&A) Rules & Factories Act 1948 Jurisdiction",
      minimumWageAuthority: "Government of Karnataka Labour Department (Notification No. KAE 411 LWA 2023 - May 2026 Consolidated Sched)",
      clraRequirements: "Mandatory registration under Contract Labour (Regulation & Abolition) Karnataka Rules with Form V principal verification.",
      keyRegulations: [
        "Karnataka Factories Rules, 1969 — Section 2(n) Occupier Strict Liability Protection & Rule 88/91 Safety Mandates",
        "Karnataka Industrial Employment (Standing Orders) Rules, 1961 (Fixed Term Employment Parity)",
        "Bharatiya Nyaya Sanhita, 2023 — Section 112 Cargo Theft Syndicate Suppression",
        "Karnataka Labour Welfare Fund (KLWF) Act (2025 Revised Rate: Employee ₹50 / Employer ₹100 Annual Remittance)",
        "Peenya Industrial Association (PIA) Labor Dispute & Unrest Mitigation SOPs",
      ],
      statutoryAssurance:
        "Guaranteed 7th-of-the-month bank wage payouts backed by OperateServices liquid float, monthly EPF ECRs, ESIC slips, and KLWF challans eliminating union strikes and occupier liability.",
    },
    operationalCapabilities: [
      {
        title: "Peenya Union-Mitigated Factory Staffing",
        description:
          "Turnkey supply of machine operators, assembly helpers, fitters, and welders with strict biometric attendance, 100% PF/ESI compliance, and local police station liaison.",
      },
      {
        title: "High-Capacity Warehouse Hamali & Dock Labor",
        description:
          "Dedicated crews for container stuffing/destuffing, pallet jack movement, godown stacking, and inventory putaway across Nelamangala and Dobbaspet warehouses.",
      },
      {
        title: "CLRA Form-VI & Factories Act enterprise industrial manpower & Weighbridge Audit",
        description:
          "Licensed deployed industrial workforce, automated boom barrier gate passes, weighbridge gross/tare audit, and roving highway Night-Shift Utility & Safety Oversights.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "2 Hours (Immediate response across Peenya, Nelamangala & Dobbaspet)",
      benchStrength: "700+ Vetted Industrial Workers & shift technicians on Active Roster",
      supervisoryRatio: "1:8 Field Supervisor-to-shift technicians Ratio",
      safetyAndOpsSystem: "RFID Geofenced Checkpoints & Mobile QR supervisory inspection System",
    },
    faqs: [
      {
        question: "How does OperateServices prevent labor disputes and union friction in Peenya Industrial Area?",
        answer:
          "OperateServices mitigates labor friction through strict 7th-of-the-month direct bank wage transfers, biometric muster verification, complete EPF/ESIC transparency delivered directly to the plant HR, and active coordination with Peenya and Nelamangala police stations.",
      },
      {
        question: "What are the statutory minimum wage rates in Karnataka Zone 1 for workforce operations and factory workers?",
        answer:
          "Under Karnataka May 2026 unified notification, Zone 1 (Greater Bengaluru Authority) prescribes minimum monthly wages of ₹24,407 for unskilled workers, ₹26,745 for semi-skilled/skilled industrial workers, ₹29,316 for skilled electricians, and ₹32,145 for highly skilled supervisors, inclusive of ₹1,030.80 monthly VDA.",
      },
    ],
  },
  {
    slug: "bengaluru-airport-kolar-aerospace-corridor",
    name: "Bengaluru Airport, Aerospace & Defense Corridor (NH-44 / NH-75)",
    tagline: "Cleanroom Aerospace Janitorial, Avionics workforce operations & Two-Wheeler OEM Manpower",
    state: "Karnataka",
    region: "Eastern Karnataka (Bengaluru Rural & Kolar)",
    heroHeadline: "High-Precision Technical Workforce & AS9100/ISO-Compliant Facility Services for Devanahalli to Narasapura",
    description:
      "OperateServices is an Integrated B2B Workforce & Facility Partner across eastern Karnataka, delivering cleanroom sanitization, avionics facility workforce operations, automotive assembly line staffing, and mega-warehouse pickers from Devanahalli to Narasapura.",
    strategicImportance:
      "India premier aerospace, defense electronics, and automobile manufacturing belt. Hosts Kempegowda International Airport (BLR), the 3,000-acre Devanahalli Aerospace Park (Boeing, Airbus Tier-1s, Collins), and massive automotive plants in Narasapura (Honda, Scania).",
    keyIndustrialZones: [
      {
        name: "Devanahalli KIADB Aerospace Park & SEZ",
        focus: "Avionics R&D, Aircraft Components, Defense Electronics, Aviation Logistics (3,000+ Acres)",
        location: "Adjacent to BLR Airport / NH-44",
      },
      {
        name: "Hoskote Industrial Area",
        focus: "Automotive OEMs, Commercial Trucks, Heavy Auto Stamping, 3PL Warehousing",
        location: "Old Madras Road (NH-75)",
      },
      {
        name: "Narasapura Industrial Area",
        focus: "Two-Wheeler OEM (Honda), Commercial Vehicles (Scania), Auto Ancillaries (1,800 Acres)",
        location: "NH-75 / Bengaluru-Tirupati Highway",
      },
      {
        name: "Vemgal Industrial Area",
        focus: "Aerospace Machining, Defense Components, Electric Vehicles",
        location: "Kolar Industrial Belt",
      },
      {
        name: "Malur Logistics & Industrial Hub",
        focus: "Warehousing, FMCG Packaging, Food Processing, Cold Storage Units",
        location: "Kolar-Bengaluru Border Axis",
      },
    ],
    targetSectors: [
      "Aerospace, Defense Electronics & Avionics Hardware",
      "Automotive OEMs & Tier-1 Stamping Suppliers",
      "Air Cargo Warehousing & Cold Chain Logistics",
      "Electronics System Design & Manufacturing (ESDM)",
      "Cleanroom Pharmaceutical Formulations & Medical Devices",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Karnataka Contract Labour (R&A) Rules & KIADB Industrial Area Compliance",
      minimumWageAuthority: "Labour Department Karnataka (Zone 1 Devanahalli / Zone 2 Hoskote & Narasapura Schedules)",
      clraRequirements: "Mandatory Form V principal employer issuance, computerized wage registers, and digital ECRs.",
      keyRegulations: [
        "AS9100 / ISO 27001 Physical workforce operations & Cleanroom Hygiene Standards",
        "Karnataka Factories Rules, 1969 & Hazardous Process Disclosure (Sec 41B)",
        "Bharatiya Nyaya Sanhita, 2023 — Section 303 & Section 112 Cargo Theft Suppression",
        "Karnataka Labour Welfare Fund (KLWF) Remittance",
      ],
      statutoryAssurance:
        "100% background-verified staff with police clearance, digital attendance, and comprehensive Workmen Compensation / ESIC coverage protecting enterprise occupiers.",
    },
    operationalCapabilities: [
      {
        title: "Aerospace Cleanroom Janitorial & Facility Management",
        description:
          "ISO Class 7 and Class 8 cleanroom sanitization, anti-static ESD floor care, Diversey-certified chemical protocols, and BMS technician support.",
      },
      {
        title: "Automotive OEM Assembly Line Workforce",
        description:
          "Turnkey deployment of assembly helpers, CNC operators, quality sorters, and high-voltage maintenance electricians across Hoskote and Narasapura.",
      },
      {
        title: "Airport-Adjacent High workforce operations & Air Cargo Escorts",
        description:
          "Biometric shift attendance terminals, LOTO isolation tagging, dock loading coordination, and automated conveyor telemetry support.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "2 Hours (Immediate response across Devanahalli, Hoskote & Narasapura)",
      benchStrength: "600+ Screened Industrial Technicians & Site Safety & Operations Supervisor",
      supervisoryRatio: "1:8 Dedicated Field Officer Ratio",
      safetyAndOpsSystem: "Automated ANPR Boom Barriers & Real-Time GPS supervisory shift audit Tracking",
    },
    faqs: [
      {
        question: "Do you provide cleanroom janitorial services for aerospace facilities in Devanahalli?",
        answer:
          "Yes. OperateServices supplies trained cleanroom housekeeping personnel certified in particle-control protocols, lint-free wiping procedures, ESD grounding, and hospital/aviation-grade disinfectant standards.",
      },
      {
        question: "Can OperateServices handle assembly workforce scaling for automotive OEMs in Narasapura?",
        answer:
          "Yes. OperateServices has mobilised 100 to 500+ semi-skilled assembly helpers, material handlers, and packaging associates within 48 to 72 hours for automotive plants in Narasapura and Hoskote.",
      },
    ],
  },
  {
    slug: "mysuru-bidadi-auto-precision-corridor",
    name: "Mysuru – Bidadi Automotive & Precision Engineering Corridor (NH-275)",
    tagline: "10-Lane Expressway Auto Cluster, JIT Dock Labor & Biopharma Facility Support",
    state: "Karnataka",
    region: "Southern Karnataka (Bengaluru-Mysuru Expressway)",
    heroHeadline: "Just-In-Time Assembly Helpers, Wastewater STP/ETP Techs & Plant workforce operations for Bidadi & Mysuru",
    description:
      "OperateServices operates as an Integrated Industrial Workforce & Facility Partner along the 10-lane expressway, providing Toyota-ecosystem dock labor, biopharma ETP operators, and CLRA Form-VI & Factories Act workforce operations from Bidadi to Nanjangud.",
    strategicImportance:
      "Home to Toyota Kirloskar Motor (TKM), Bosch, Coca-Cola, specialty plastics in Harohalli, and large pharmaceutical formulation plants in Nanjangud (Jubilant, Nestlé), connected by the high-speed NH-275 expressway.",
    keyIndustrialZones: [
      {
        name: "Bidadi Industrial Area (Phases 1 & 2)",
        focus: "Automotive OEMs (Toyota), Powertrains, Stamping, Auto Electronics, Beverages (1,410 Acres)",
        location: "Bengaluru-Mysuru Expressway (NH-275), Ramanagara",
      },
      {
        name: "Harohalli Industrial Area (Phases 1–5)",
        focus: "Polymers, Rubber Molding, Electrical Equipment & Packaging (3,500 Acres)",
        location: "Kanakapura Road (NH-948)",
      },
      {
        name: "Hebbal & Koorgalli Industrial Areas (Mysuru)",
        focus: "Precision Automotive Components, Pharmaceuticals, Optics & IT SEZ",
        location: "Mysuru Ring Road Industrial Belt",
      },
      {
        name: "Nanjangud Industrial Area",
        focus: "Bulk Drug APIs, Formulations, FMCG Bottling & Specialty Chemicals",
        location: "Mysuru-Ooty Highway (NH-766)",
      },
    ],
    targetSectors: [
      "Automotive OEMs, Powertrains & Press Stamping",
      "Polymers, Rubber Injection Molding & Packaging Materials",
      "Pharmaceutical Bulk Drugs, APIs & Formulations",
      "Precision Optics, Heavy Hydraulics & Electrical Machinery",
      "FMCG Beverage Bottling & Food Processing Plants",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Karnataka Contract Labour (R&A) Rules & Ramanagara/Mysuru Labour Jurisdiction",
      minimumWageAuthority: "Labour Department Karnataka (Zone 2 Mysuru & Ramanagara Municipal Schedules)",
      clraRequirements: "Complete CLRA contractor licensing with Form V principal validation and digital muster rolls.",
      keyRegulations: [
        "Karnataka Factories Rules, 1969 — Rule 88 (Safety Committee) & Rule 91 (Safety Officers)",
        "Karnataka State Pollution Control Board (KSPCB) Environmental Operator Standards",
        "Payment of Wages Act — Mandatory 7th-of-the-Month Direct Bank Credit",
        "Karnataka Labour Welfare Fund (KLWF) Remittance",
      ],
      statutoryAssurance:
        "Zero liability for plant directors through monthly delivery of bank transfer receipts, EPF ECRs, and comprehensive Workmen Compensation insurance policies.",
    },
    operationalCapabilities: [
      {
        title: "Just-In-Time (JIT) Automotive Dock Staffing",
        description:
          "Synchronized dock loading/unloading gangs, sequencing helpers, and forklift drivers trained to maintain zero buffer-stock delays for Toyota suppliers.",
      },
      {
        title: "Wastewater STP, WTP & ETP Plant Operations",
        description:
          "Certified environmental technicians managing chemical dosing, clarifiers, filter press dewatering, and KSPCB log compliance for biopharma units in Nanjangud.",
      },
      {
        title: "Plant Maintenance & Emergency Shutdown Technical Crew",
        description:
          "CLRA Form-VI statutory compliant skilled industrial workers, fire safety wardens, vehicle inspection mirrors, and quick reaction motorized supervisory inspection along the expressway.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "3 Hours (Rapid deployment across Bidadi, Harohalli & Mysuru)",
      benchStrength: "500+ Industrial Associates & deployed industrial workforce on Standby",
      supervisoryRatio: "1:8 Field Officer Ratio with Centralized Operations Desk",
      safetyAndOpsSystem: "Biometric Gate Turnstiles & GPS Geofenced supervisory inspection Logging",
    },
    faqs: [
      {
        question: "Can OperateServices provide ETP and STP operators for pharmaceutical factories in Nanjangud?",
        answer:
          "Yes. OperateServices provides trained, certified wastewater operators for industrial Effluent Treatment Plants (ETP) and Sewage Treatment Plants (STP), ensuring continuous biological monitoring, chemical dosing, and compliance with KSPCB discharge standards.",
      },
      {
        question: "How fast can OperateServices scale blue-collar manpower for automotive suppliers in Bidadi?",
        answer:
          "With our regional command hub in Bidadi, OperateServices deploys 50 to 200+ trained assembly helpers, material handlers, and press operators within 24 to 48 hours, fully covered under statutory EPF, ESIC, and safety PPE.",
      },
    ],
  },
  {
    slug: "bmic-dharwad-belagavi-economic-node",
    name: "Bengaluru–Mumbai Industrial Corridor (BMIC) Dharwad Anchor Node (NH-48)",
    tagline: "Commercial Vehicles, Foundries & Precision Hydraulics Industrial Workforce",
    state: "Karnataka",
    region: "North Karnataka (Hubballi-Dharwad & Belagavi)",
    heroHeadline: "Bulk Blue-Collar Factory Labor, Riggers & Heavy Engineering Technicians for Dharwad & Belagavi Foundries",
    description:
      "OperateServices operates as an Integrated B2B Workforce Partner across North Karnataka, supplying commercial vehicle assembly helpers, foundry molders, heavy machinery riggers, and CLRA Form-VI & Factories Act workforce operations across the 6,042-acre BMIC Dharwad node.",
    strategicImportance:
      "A flagship national manufacturing hub under the Bengaluru-Mumbai Industrial Corridor (NICDC/KIADB). Anchored by Tata Motors Commercial Vehicles, Marcopolo bus body building, precision foundries in Belagavi, and multi-modal freight logistics.",
    keyIndustrialZones: [
      {
        name: "Belur & Mummigatti Industrial Area (Dharwad BMIC Node)",
        focus: "Commercial Vehicles (Tata Motors), Heavy Engineering, Consumer Durables (6,042 Acres)",
        location: "NH-48 / Hubballi-Dharwad Twin Cities",
      },
      {
        name: "Belagavi Foundry & Precision Engineering Cluster",
        focus: "Cast Iron Foundries, Hydraulic Cylinders, Machining, Aerospace Forgings",
        location: "Machhe & Udyambag Industrial Estates, Belagavi",
      },
      {
        name: "Tarihal & Rayapur Industrial Estates",
        focus: "MSME Fabrication, Food Processing, Agricultural Machinery",
        location: "Hubballi Urban Industrial Belt",
      },
      {
        name: "Davangere Industrial Estate",
        focus: "Textiles, Agro-Processing, Light Engineering Units",
        location: "NH-48 Central Axis",
      },
    ],
    targetSectors: [
      "Commercial Vehicle & Automotive Bus Body Assembly",
      "Cast Iron Foundries, Heavy Forging & Metallurgy",
      "Precision Hydraulic Cylinders & Valves Manufacturing",
      "Multi-Modal Logistics Parks & Freight Terminals",
      "Agro-Machinery & Textile Manufacturing",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Karnataka Contract Labour (R&A) Rules & Dharwad/Belagavi Labour Jurisdiction",
      minimumWageAuthority: "Labour Department Karnataka (Zone 2 Municipal Corporation Schedules)",
      clraRequirements: "Comprehensive CLRA contractor licensing with Form V principal validation.",
      keyRegulations: [
        "Karnataka Factories Rules, 1969 — Foundry & High-Heat Metallurgy Safety EHS",
        "Industrial Employment (Standing Orders) Rules",
        "Bharatiya Nyaya Sanhita, 2023 — Section 303 Scrap Anti-Pilferage Enforcement",
        "Karnataka Labour Welfare Fund (KLWF) Remittance",
      ],
      statutoryAssurance:
        "100% statutory transparency backed by direct bank salary credits, EPF ECRs, ESIC challans, and full occupier legal indemnity.",
    },
    operationalCapabilities: [
      {
        title: "Heavy Foundry & Commercial Vehicle Blue-Collar Labor",
        description:
          "Screened foundry molders, coremakers, robotic welding helpers, and chassis assembly line workers equipped with heavy-duty PPE.",
      },
      {
        title: "Heavy Machinery Rigging & Equipment Relocation",
        description:
          "Certified riggers, crane operators, and hydraulic jack crews executing safe machinery positioning, press dismantling, and line re-erection.",
      },
      {
        title: "Industrial Plant Operations & Rigging Crew Supply",
        description:
          "CLRA Form-VI statutory compliant shift technicians, material gate pass verification, certified rigger crews, and multi-shift mechanical maintenance supervision.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "3 Hours (Rapid deployment across Belur, Mummigatti & Belagavi)",
      benchStrength: "450+ Skilled Industrial Laborers & deployed industrial workforce",
      supervisoryRatio: "1:8 Supervisory Ratio",
      safetyAndOpsSystem: "RFID Digital Shift Audit & DPR Log System & High-Definition CCTV Gate Logging",
    },
    faqs: [
      {
        question: "Do you supply foundry helpers and furnace laborers in Belagavi?",
        answer:
          "Yes. OperateServices provides screened, medically fit foundry workers, molders, fettling helpers, and furnace crews trained in high-heat PPE, molten metal safety, and continuous EHS protocols across Belagavi industrial estates.",
      },
      {
        question: "Can OperateServices handle heavy machinery rigging in Dharwad BMIC node?",
        answer:
          "Yes. Our specialized rigging division executes turnkey factory machine positioning, CNC lathe leveling, and heavy hydraulic press relocation with certified rigging foremen, crane operators, and load-tested slings.",
      },
    ],
  },
  {
    slug: "ballari-chitradurga-steel-minerals-belt",
    name: "Ballari – Chitradurga Steel, Metallurgy & Mineral Belt (NH-67 / NH-50)",
    tagline: "Extreme-Environment Integrated Steel technical shift operations & Rail-Rake Loading Gangs",
    state: "Karnataka",
    region: "Central & Northern Mining Corridor",
    heroHeadline: "High-Temperature Metallurgy Workforce, Weighbridge Audit & workforce operations for Toranagallu JSW & Ballari",
    description:
      "OperateServices is an Integrated Industrial Workforce Partner across Karnataka mineral belt, supplying high-temperature blast furnace helpers, rail-rake loading gangs, weighbridge workforce operations, and scrap anti-pilferage shift technicians in Ballari.",
    strategicImportance:
      "Home to JSW Steel Toranagallu complex (one of the world largest integrated steel plants at 12+ MTPA), major sponge iron clusters, iron ore handling rail yards, and heavy cement manufacturing along NH-67 and NH-50.",
    keyIndustrialZones: [
      {
        name: "Toranagallu JSW Integrated Steel Complex",
        focus: "Integrated Steel (12+ MTPA), Blast Furnaces, Hot Strip Mills, Pellet Plants",
        location: "NH-67 between Ballari and Hosapete",
      },
      {
        name: "Ballari Industrial Area & Sponge Iron Belt",
        focus: "Sponge Iron Plants, Induction Furnaces, Steel Rolling Mills, Mining Equipment",
        location: "Ballari Urban & Rural Belt",
      },
      {
        name: "Hosapete Freight & Mineral Yard Axis",
        focus: "Railway Freight Sidings, Iron Ore Beneficiation, Mineral Logistics",
        location: "Vijayanagara District Corridor",
      },
      {
        name: "Chitradurga Mining & Cement Cluster",
        focus: "Cement Plants, Mining Machinery, Renewable Energy Equipment",
        location: "NH-48 / NH-50 Junction",
      },
    ],
    targetSectors: [
      "Integrated Steel Manufacturing & Continuous Casting",
      "Sponge Iron, Direct Reduced Iron (DRI) & Pelletization",
      "Railway Rake Bulk Freight Loading & Unloading",
      "Heavy Mining Equipment Maintenance & Transport",
      "Cement Manufacturing & Mineral Extraction",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Karnataka Contract Labour (R&A) Rules & Factories Act (Ballari / Vijayanagara District)",
      minimumWageAuthority: "Labour Department Karnataka (Zone 2 District Headquarters / Metallurgy Schedules)",
      clraRequirements: "Mandatory Form V principal issuance, computerized wage slips, and ESI/WC coverage.",
      keyRegulations: [
        "The Mines Act, 1952 & Factories Act, 1948 High-Temperature Safety Protocols",
        "Workmen Compensation Act, 1923 & Heavy Equipment Rigging Safety Norms",
        "ESIC 3.25% Medical Coverage & Monthly UAN EPF ECR Remittances",
        "Karnataka Labour Welfare Fund (KLWF) Remittance",
      ],
      statutoryAssurance:
        "100% legal compliance with documented safety inductions, high-heat PPE supply, and zero-default payroll management protecting plant management.",
    },
    operationalCapabilities: [
      {
        title: "Extreme-Environment Steel & Furnace Labor",
        description:
          "Provision of furnace helpers, tundish preparers, slag rakers, and billet handling crews with mandatory high-heat aluminized PPE.",
      },
      {
        title: "Rail-Rake Bulk Loading & Unloading Gangs",
        description:
          "24x7 heavy cargo labor gangs for box-wagon iron ore destuffing, coal unloading, and finished steel coil lashing onto freight rakes.",
      },
      {
        title: "Weighbridge Integrity & Scrap Anti-Pilferage Shift Technicians",
        description:
          "Randomized tare weighbridge checks, CCTV monitoring of scrap dumping bays, under-vehicle scanning, and anti-shrinkage supervisory inspection.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "4 Hours (Emergency deployment across Toranagallu, Ballari & Hosapete)",
      benchStrength: "400+ Metallurgy Laborers & Certified Furnace & Rigging Crews",
      supervisoryRatio: "1:8 Dedicated Field Officer Ratio",
      safetyAndOpsSystem: "Long-Range Thermal Cameras & Geofenced Sentry Checkpoints",
    },
    faqs: [
      {
        question: "How does OperateServices prevent scrap metal theft in integrated steel plants in Ballari?",
        answer:
          "OperateServices enforces compliant dispatch workflows: dual-scale gross and tare weighbridge reconciliation, digital gate pass logging, certified operator supervision, and audit coordination under BNS Section 303.",
      },
      {
        question: "Do you provide high-temperature PPE trained labor for induction furnaces?",
        answer:
          "Yes. All workforce personnel assigned to blast furnaces and rolling mills in Ballari and Toranagallu are certified in heat exhaustion prevention, wear mandatory Kevlar/aluminized protective gear, and undergo daily EHS tool-box talks.",
      },
    ],
  },
  {
    slug: "rourkela-kalinganagar-angul-steel-belt",
    name: "Rourkela – Kalinga Nagar – Angul Heavy Steel & Smelter Corridor",
    tagline: "India's Premier Steel, Sponge Iron & Aluminium Smelter Manpower Belt",
    state: "Odisha",
    region: "Northern & Central Odisha Heavy Metallurgy Belt",
    heroHeadline: "Certified MIG/TIG Welders, MW Fitters, Riggers & Khalasis for Rourkela, Kalinga Nagar & Angul",
    description:
      "OperateServices deploys coupon-tested 6G/MIG welders, Millwright Fitters, SWL-certified riggers, AC-TIG aluminium welders, and 50–100+ Khalasi crews for steel plants, potlines, and rolling mills across Odisha.",
    strategicImportance:
      "Hosting SAIL Rourkela Steel Plant, Tata Kalinga Nagar, JSPL Angul, Vedanta Jharsuguda, and NALCO, this industrial belt drives India's primary metal production. Plant expansions and annual kiln turnarounds require immediate synchronization of trade-tested welders, rotary equipment fitters, and Form 35 cleared Khalasi gangs.",
    keyIndustrialZones: [
      {
        name: "Rourkela Steel & Kalunga Industrial Estate",
        focus: "Blast Furnaces, Rolling Mills, Engineering Foundries & Refractory Works",
        location: "Sundargarh District, Odisha",
      },
      {
        name: "Kalinga Nagar Integrated Steel Hub (Jajpur)",
        focus: "Integrated Steel Complexes, Ferroalloys, Slag Cement & Heavy Fabrication",
        location: "Jajpur Road NH-20 / NH-53",
      },
      {
        name: "Angul – Jharsuguda Smelter & Power Axis",
        focus: "Primary Aluminium Potlines, CPP Thermal Units & Pellet Plants",
        location: "Angul & Jharsuguda Corridors",
      },
    ],
    targetSectors: [
      "Integrated Steel & Rolling Mills",
      "Aluminium Smelters & Potlines",
      "Captive Thermal Power Stations",
      "Heavy Structural Fabrication & Erection",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Odisha CLRA Form-VI Rules + Factories Act Hazardous Heat & Smelter Compliance",
      minimumWageAuthority: "Labour & ESI Department, Government of Odisha (Skilled / Semi-Skilled / Highly Skilled Schedules)",
      clraRequirements: "State/Central CLRA Licensing, ISMW Registration, Form V Principal Employer Issuance & Form 35 Medicals.",
      keyRegulations: [
        "The Factories Act, 1948 (Odisha High-Heat & Confined Space Rules)",
        "IBR / ASME Sec IX Welder Qualification & IS 13367 Rigging Codes",
        "100% EPF TRRN, ESIC Pehchan & Workmen Compensation Coverage",
      ],
      statutoryAssurance:
        "Complete monthly bank wage reconciliation, EPF ECR uploads, and DISH safety supervision protecting Odisha plant heads from Section 7A liability.",
    },
    operationalCapabilities: [
      {
        title: "232-Crew Scale Turnaround Mobilization",
        description:
          "Proven capacity to deploy balanced 30+ Welder, 19+ Fitter/MW Fitter, 25+ Rigger, and 75+ Khalasi squads led by Foremen and Safety Supervisors within 48–72 hours.",
      },
      {
        title: "Aluminium AC-TIG & Rolling Mill Millwright Talent Bench",
        description:
          "Regional talent pools screened for smelter busbar AC-TIG welding, turbine alignment, and hot rolling stand maintenance.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "48–72 Hours Multi-Trade Gang Mobilization",
      benchStrength: "450+ Pre-Tested Welders, MW Fitters, Riggers & Khalasis",
      supervisoryRatio: "1 Foreman / Safety Officer per 15–18 Workmen",
      safetyAndOpsSystem: "Digital Biometric Muster + Coupon Test Matrix + Factories Act OH&S PTW Logs",
    },
    faqs: [
      {
        question: "Can OperateServices deploy IBR welders and 50+ Khalasis quickly in Angul or Rourkela?",
        answer:
          "Yes. Our Odisha trade benches pre-screen 6G IBR/MIG welders, Millwright Fitters, SWL Riggers, and Form 35 cleared Khalasis ready for 48–72 hour mobilization across Rourkela, Kalinga Nagar, Angul, and Jharsuguda.",
      },
    ],
  },
  {
    slug: "paradip-refinery-port-belt",
    name: "Paradip Refinery, Port & Fertilizer Heavy Industrial Belt",
    tagline: "Coastal Refinery Piping, Marine Hull Welding & Port Rigging Manpower",
    state: "Odisha",
    region: "Jagatsinghpur Coastal Industrial Zone",
    heroHeadline: "SS/Alloy Pipe Welders, Tankage Fabricators & Port Riggers for Paradip",
    description:
      "Turnaround piping, tank farm maintenance, fertilizer bagging, and marine fabrication manpower across Paradip Port Trust and petrochemical complexes.",
    strategicImportance:
      "Paradip serves as Eastern India's deep-draft hydrocarbon and fertilizer gateway. Turnaround shutdowns demand OISD-trained SS 316 TIG pipe welders, heat-exchanger fitters, dockside riggers, and full Central CLRA / Port-pass compliance.",
    keyIndustrialZones: [
      {
        name: "Paradip Oil Refinery & Petrochemical Corridor",
        focus: "Process Piping Turnarounds, Tank Terminals & Exchanger Overhauls",
        location: "Jagatsinghpur NH-53",
      },
      {
        name: "Paradip Port & Fertilizer Complex Belt",
        focus: "Bulk Cargo Handling, Urea/DAP Ammonia Utilities & Dry Dock Marine Fabrication",
        location: "Paradip Port Trust Axis",
      },
    ],
    targetSectors: [
      "Refineries & Petrochemicals",
      "Fertilizers & Ammonia Utilities",
      "Ports, Shipyards & Marine Fabrication",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Central CLRA Form-VI + OISD Hydrocarbon Hot-Work & Dock Safety Compliance",
      minimumWageAuthority: "Chief Labour Commissioner (Central) / Govt of Odisha Scheduled Rates",
      clraRequirements: "Port-pass biometric clearance, Form 35 medicals, ESIC & Marine/Workmen Compensation.",
      keyRegulations: [
        "OISD Hot-Work Permit, Argon-Purge Confined Space & LOTO Controls",
        "Dock Workers (Safety, Health and Welfare) Regulations",
        "ASME B31.3 Process Piping & Factories Act OH&S & PTW",
      ],
      statutoryAssurance:
        "Zero-rework radiography focus (<2% RT fail SLA) paired with transparent Central/State EPF and ESIC challans.",
    },
    operationalCapabilities: [
      {
        title: "OISD Hydrocarbon Shutdown Crews",
        description:
          "Pre-qualified SS/Alloy 6G TIG+ARC pipe welders, isometric fitters, and NEBOSH/DISH Safety Supervisors.",
      },
      {
        title: "Marine Hull & Port Heavy Rigging",
        description:
          "FCAW marine structural welders, shipfitters, and tandem crane riggers cleared for port gate entry.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "48 Hours Pre-Cleared Refinery & Port Entry",
      benchStrength: "280+ Pipe Welders, Exchanger Fitters & Riggers",
      supervisoryRatio: "1 QA/QC & Safety Supervisor per 15 Technicians",
      safetyAndOpsSystem: "OISD PTW Readiness + Form 35 Medical Portal + Digital DPR",
    },
    faqs: [
      {
        question: "Are your Paradip pipe welders tested on SS 304/316 and alloy steels?",
        answer:
          "Yes. Every refinery pipe welder completes argon-purge 6G SS/CS coupon tests verified via RT/DP prior to Paradip deployment.",
      },
    ],
  },
  {
    slug: "raipur-bhilai-korba-raigarh-power-steel-belt",
    name: "Raipur – Bhilai – Korba – Raigarh Steel, Cement & Power Corridor",
    tagline: "Chhattisgarh Heavy Metallurgy, Rotary Kiln & Super-Thermal Power Manpower",
    state: "Chhattisgarh",
    region: "Central India Industrial Belt",
    heroHeadline: "Rolling Mill Fitters, Kiln Hardfacing Welders & Khalasi Gangs for Raipur, Korba & Raigarh",
    description:
      "High-heat steel melting, sponge iron kiln, cement VRM overhaul, and thermal power boiler maintenance crews across Chhattisgarh.",
    strategicImportance:
      "Encompassing Urla-Siltara Raipur, Bhilai Steel corridor, Korba's thermal power cluster, and Raigarh's sponge-iron/rolling mill belt, Chhattisgarh requires rugged shutdown maintenance gangs and continuous shift helpers.",
    keyIndustrialZones: [
      {
        name: "Siltara & Urla Industrial Areas (Raipur)",
        focus: "Rolling Mills, Sponge Iron Kilns, Heavy Structural Fabrication & Wire Drawing",
        location: "Raipur NH-30 / NH-53",
      },
      {
        name: "Bhilai Heavy Steel & Fabrication Belt",
        focus: "Rail & Plate Mills, Refractory Relining, Blast Furnace Overhauls",
        location: "Durg–Bhilai Axis",
      },
      {
        name: "Korba Thermal Power & Aluminium Hub / Raigarh Sponge Belt",
        focus: "High-Pressure Boiler IBR Maintenance, CHP Conveyors & Kiln Hardfacing",
        location: "Korba & Raigarh",
      },
    ],
    targetSectors: [
      "Steel & Sponge Iron Kilns",
      "Thermal Power & Captive Co-Generation",
      "Cement Clinker & VRM Plants",
      "Heavy Structural Fabrication",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Chhattisgarh CLRA Form-VI + Factories Act High-Heat & IBR Shutdown Compliance",
      minimumWageAuthority: "Labour Department, Government of Chhattisgarh (Zone A/B/C Industrial Schedules)",
      clraRequirements: "Form V Principal Employer registration, ISMW tracking, EPF/ESIC & Form 35 fitness.",
      keyRegulations: [
        "Indian Boiler Regulations (IBR) & Chhattisgarh Factories Rules",
        "Factories Act OH&S & PTW Height Work, Confined Space & Hot-Work PTW",
        "100% EPF, ESIC & Workmen Compensation Policy",
      ],
      statutoryAssurance:
        "Complete monthly statutory compliance binder shielding steel, cement, and power plants from principal employer risks.",
    },
    operationalCapabilities: [
      {
        title: "Hardfacing Welders & Rotary Kiln MW Fitters",
        description:
          "VRM roller, crusher liner, and kiln tyre/trunnion alignment teams backed by heavy Khalasi riggers.",
      },
      {
        title: "Boiler Tube IBR & Rolling Stand Turnarounds",
        description:
          "Rapid 48-hour mobilization for forced outages and planned annual maintenance across Korba & Raigarh.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "48–72 Hours Emergency & Scheduled Outage Readiness",
      benchStrength: "350+ Welders, Millwright Fitters & Furnace Khalasis",
      supervisoryRatio: "1 Foreman / Safety Officer per 16 Workmen",
      safetyAndOpsSystem: "Biometric Muster + Heat/Dust PPE Enforcement + Daily DPR",
    },
    faqs: [
      {
        question: "Do you support hardfacing welding and kiln alignment for Chhattisgarh cement and sponge iron units?",
        answer:
          "Yes. We deploy specialized FCAW/MIG hardfacing welders, Rotary Kiln MW Fitters, structural fabricators, and furnace Khalasis across Raipur, Baloda Bazar, Raigarh, and Korba.",
      },
    ],
  },
  {
    slug: "jamnagar-hazira-dahej-petrochemical-belt",
    name: "Jamnagar – Hazira – Dahej – Ankleshwar Petrochemical & Shipyard Belt",
    tagline: "Western India Mega-Refinery, Chemical & Heavy Fabrication Manpower Corridor",
    state: "Gujarat",
    region: "Saurashtra & South Gujarat Industrial Spine",
    heroHeadline: "6G SS/Alloy TIG Welders, Pipe Fitters & Turnaround Crews across Gujarat",
    description:
      "Precision petrochemical shutdown piping, LNG/tankage erection, offshore/shipyard structural fabrication, and chemical plant utility operators.",
    strategicImportance:
      "Home to the world's largest refining complex (Jamnagar), heavy fabrication yards (Hazira), and GIDC PCPIR estates (Dahej, Ankleshwar, Sanand), Gujarat commands the highest welding QA/QC standards and strict GIDC/DISH safety inspections.",
    keyIndustrialZones: [
      {
        name: "Jamnagar Refining & Petrochemical Zone",
        focus: "Mega Refinery Turnarounds, Coker & FCC Unit Pipe Welding, Heavy Rigging",
        location: "Jamnagar District",
      },
      {
        name: "Hazira Heavy Engineering & Marine Corridor",
        focus: "Pressure Vessels, Offshore Modules, Shipyard Hull Fabrication & Heavy Erection",
        location: "Surat–Hazira Belt",
      },
      {
        name: "Dahej PCPIR & Ankleshwar Chemical Estates / Sanand Auto Hub",
        focus: "SS/Duplex Chemical Piping, Reactor Maintenance & Automotive Press/Welding",
        location: "Bharuch & Ahmedabad Belts",
      },
    ],
    targetSectors: [
      "Refineries & Petrochemicals",
      "Process Chemicals & Fertilizers",
      "Heavy Engineering, Shipyards & Fabrication",
      "Automotive & EV Manufacturing",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Gujarat CLRA Rules, BOCW Act, DISH Safety Officers & OISD / GPCB Utility Standards",
      minimumWageAuthority: "Labour & Employment Dept, Govt of Gujarat (Zone I & Zone II Schedules)",
      clraRequirements: "ISMW registration for specialized turnaround welders, ESIC/WC coverage & Form 35 checkups.",
      keyRegulations: [
        "Gujarat Factories Rules & DISH Accredited Safety Officer Mandates",
        "ASME Sec IX / API 1104 / AWS D1.1 Trade Testing Standards",
        "100% Bank NEFT Payroll, EPF ECR & Gujarat LWF Compliance",
      ],
      statutoryAssurance:
        "Audited monthly payroll binders, pre-verified gate-pass packs, and <2% radiography rework SLA across Western India turnarounds.",
    },
    operationalCapabilities: [
      {
        title: "Exotic Alloy & SS 6G TIG/ARC Turnaround Gangs",
        description:
          "Certified welders, isometric pipe fitters, and heavy exchanger pull riggers for compressed shutdown timelines.",
      },
      {
        title: "Pressure Vessel & Marine Fabrication Teams",
        description:
          "Code-compliant SAW/FCAW/MIG structural fabricators and fitters ready for Hazira and Bharuch EPC yards.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "48–72 Hours Pre-Screened Shutdown Deployment",
      benchStrength: "400+ ASME/IBR Welders, Pipe Fitters & DISH Safety Officers",
      supervisoryRatio: "1 QA/QC & HSE Supervisor per 15 Crew",
      safetyAndOpsSystem: "NDT Rework Tracker + PTW Clearance Logs + Biometric Shift Control",
    },
    faqs: [
      {
        question: "Can OperateServices mobilize inter-state 6G TIG welders and fitters into Jamnagar or Dahej?",
        answer:
          "Yes. We mobilize coupon-tested CS, SS, and alloy 6G welders alongside isometric pipe fitters with complete ISMW registration, ESIC/WC cover, and Form 35 medical clearance.",
      },
    ],
  },
  {
    slug: "sriperumbudur-oragadam-ennore-auto-power-belt",
    name: "Sriperumbudur – Oragadam – Ennore Automotive, EV & Port Belt",
    tagline: "Southern India OEM Manufacturing, CNC Shopfloor & Coastal Power Manpower",
    state: "Tamil Nadu",
    region: "Chennai Metropolitan Manufacturing Spine",
    heroHeadline: "CO2 MIG Welders, ITI Fitters, CNC Hands & Power Plant Crews in Chennai Belt",
    description:
      "Supplying IATF-ready automotive assembly operators, CO2 tack welders, port fabrication hands, and thermal power maintenance crews across SIPCOT corridors.",
    strategicImportance:
      "Encompassing Oragadam, Sriperumbudur, Maraimalai Nagar, Ambattur, and Ennore Port/Power clusters, Chennai's industrial corridor demands disciplined ITI production teams alongside heavy fabrication & port logistics trades.",
    keyIndustrialZones: [
      {
        name: "Oragadam & Sriperumbudur SIPCOT Auto/EV Corridor",
        focus: "OEM Chassis Welding, Press Shops, CNC Machining & EV Battery Assembly",
        location: "Kancheepuram NH-48 / SH-48",
      },
      {
        name: "Ennore – Manali Petrochemical & Thermal Hub",
        focus: "Thermal Power Boiler Overhaul, Petrochemical Piping & Bulk Port Cargo Handling",
        location: "North Chennai Coastal Axis",
      },
    ],
    targetSectors: [
      "Automotive & EV Manufacturing",
      "Thermal Power & Refineries",
      "Heavy Engineering & CNC Machining",
      "3PL Warehousing & Port Terminals",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Tamil Nadu CLRA Act, IATF 16949 Competency Records & TN Factories Act Compliance",
      minimumWageAuthority: "Commissioner of Labour, Govt of Tamil Nadu (Engineering & Auto Zone Schedules)",
      clraRequirements: "Form V Principal Employer verification, TN LWF compliance, EPF TRRN & ESIC.",
      keyRegulations: [
        "Tamil Nadu Factories Act & ESD / HV EV Safety Protocols",
        "IBR & Structural Welding Codes for Ennore Power/Port Sites",
        "100% Statutory Minimum Wage, Bonus & Leave-With-Wages Compliance",
      ],
      statutoryAssurance:
        "Audit-proof Tamil Nadu wage registers, 1/6th reliever pools preventing takt-time disruption, and bilingual site supervisors.",
    },
    operationalCapabilities: [
      {
        title: "ITI Assembly, CO2 Welder & CNC Production Lines",
        description:
          "5S-inducted press operators, robotic cell loaders, and quality inspectors sustaining 99%+ daily fill-rates.",
      },
      {
        title: "Coastal Power & Petrochemical Maintenance",
        description:
          "IBR/pipe welders, MW fitters, and heavy riggers supporting Ennore & Manali scheduled shutdowns.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "48 Hours SIPCOT Cluster Staffing & Shutdown Readiness",
      benchStrength: "320+ ITI Technicians, MIG Welders, MW Fitters & Riggers",
      supervisoryRatio: "1 Tamil/English Site Coordinator per 18 Staff",
      safetyAndOpsSystem: "IATF Skill Matrix + Digital Biometric Shift Attendance",
    },
    faqs: [
      {
        question: "Do you supply ITI CO2 welders and CNC machine operators in Oragadam and Sriperumbudur?",
        answer:
          "Yes. OperateServices supplies ITI-qualified MIG/CO2 welders, CNC/VMC machine tenders, forklift drivers, and QC helpers on fully compliant third-party CLRA payroll.",
      },
    ],
  },
  {
    slug: "vizag-kakinada-steel-shipyard-belt",
    name: "Visakhapatnam – Kakinada Steel, Shipyard & Petro-Corridor",
    tagline: "Coastal Steel, Naval Dry-Dock Marine Fabrication & Pharma Hub Staffing",
    state: "Andhra Pradesh",
    region: "North Coastal AP Heavy Industry & Pharma Spine",
    heroHeadline: "Shipyard Hull Welders, Steel Mill Fitters & Pharma Utility Staff for Vizag-Kakinada",
    description:
      "Deploy marine FCAW/MIG welders, steel blast-furnace fitters, heavy dock riggers, and Parawada pharma AHU/HVAC technicians across AP.",
    strategicImportance:
      "Visakhapatnam (RINL Vizag Steel, Hindustan Shipyard, Parawada Pharma City) and Kakinada Deepwater Port combine heavy steel metallurgy, shipbuilding fabrication, and cleanroom pharma manufacturing.",
    keyIndustrialZones: [
      {
        name: "Vizag Steel Plant & Shipbuilding Marine Belt",
        focus: "Blast Furnace Maintenance, Marine Hull Fabrication & Heavy Quay Rigging",
        location: "Gajuwaka–HSL Axis",
      },
      {
        name: "Parawada Jawaharlal Nehru Pharma City & Kakinada Port",
        focus: "SS Process Piping, Cleanroom Utilities/AHU MEP & Deepwater Cargo Handling",
        location: "Anakapalli & Kakinada Corridors",
      },
    ],
    targetSectors: [
      "Integrated Steel & Shipyards",
      "Pharmaceuticals & Process Chemicals",
      "Ports & Deepwater Offshore Terminals",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Andhra Pradesh CLRA Form-VI, Dock Workers Safety Act & Central CLC Norms",
      minimumWageAuthority: "Commissioner of Labour, Govt of Andhra Pradesh (Engineering/Pharma Schedules)",
      clraRequirements: "Port/Shipyard gate clearances, Form 35 medicals & 100% EPF/ESIC digital ECRs.",
      keyRegulations: [
        "ABS/IRS Marine Hull Welding & Confined-Space Gas Monitoring",
        "WHO-GMP Pharma Cleanroom Utility Hygiene Standards",
        "Factories Act 1948 & AP Labour Welfare Fund Compliance",
      ],
      statutoryAssurance:
        "Zero Principal Employer audit defects with verified port-pass rosters and Form 35 clearances.",
    },
    operationalCapabilities: [
      {
        title: "Marine Hull Fabrication & Offshore Piping",
        description:
          "Dry-dock hull plate welders, shipfitters, and heavy-lift riggers tested on UT/RT standards.",
      },
      {
        title: "Pharma Process Piping & Cleanroom Utilities",
        description:
          "SS 316 orbital/TIG welders, chiller/AHU technicians, and WHO-GMP process helpers.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "48–72 Hours Dry-Dock & Shutdown Mobilization",
      benchStrength: "260+ Marine Welders, Fitters, Riggers & MEP Techs",
      supervisoryRatio: "1 Marine/Plant Supervisor per 15 Staff",
      safetyAndOpsSystem: "Confined-Space Gas Logs + UT Weld Tracking + Biometric Muster",
    },
    faqs: [
      {
        question: "Can OperateServices deploy dry-dock marine welders and shipfitters in Visakhapatnam?",
        answer:
          "Yes. We deploy marine-class FCAW/MIG hull welders, shipfitters, and heavy port riggers experienced in confined-space double-bottom shipyard operations.",
      },
    ],
  },
  {
    slug: "singrauli-sonbhadra-thermal-power-belt",
    name: "Singrauli – Sonbhadra Super-Thermal Power & Smelter Corridor",
    tagline: "India's Energy Capital: Boiler IBR Turnaround, CHP & Smelter Manpower",
    state: "Uttar Pradesh",
    region: "Sonbhadra–Singrauli Energy Hub",
    heroHeadline: "IBR 6G Boiler Welders, Turbine Fitters & Smelter Crews for Singrauli-Sonbhadra",
    description:
      "48-hour mobilization of high-pressure IBR pipe welders, turbine Millwright Fitters, CHP conveyor mechanics, and aluminium potline crews in Obra, Anpara, Rihand, and Renukoot.",
    strategicImportance:
      "Known as India's Energy Capital, the Sonbhadra–Singrauli belt hosts mega thermal stations (Vindhyachal, Rihand, Anpara, Obra, Singrauli) and Renukoot aluminium smelters requiring rapid AOH turnaround shutdown squads.",
    keyIndustrialZones: [
      {
        name: "Anpara – Obra – Rihand Thermal Power Cluster",
        focus: "High-Pressure Boiler Tube Welding, Turbine Overhaul & CHP Conveyor Fit-Up",
        location: "Sonbhadra District, UP",
      },
      {
        name: "Renukoot Aluminium Smelter & Captive Power Belt",
        focus: "Potline Fabrication, AC-TIG Busbar Welding & Heavy Millwright Maintenance",
        location: "Renukoot / Shaktinagar Corridor",
      },
    ],
    targetSectors: [
      "Thermal Power Stations",
      "Aluminium Smelters & Non-Ferrous Plants",
      "Coal Handling & Cement Kilns",
    ],
    stateComplianceFramework: {
      clraAndSafetyRule: "Central CLC & UP CLRA Form-VI Rules + IBR / CEA Electrical Safety Compliance",
      minimumWageAuthority: "Chief Labour Commissioner (Central) & UP Labour Dept Schedules",
      clraRequirements: "Central CLC PSU clearance packets, GeM 3.85% floor compliance & Form 35 medicals.",
      keyRegulations: [
        "Indian Boiler Regulations (IBR) & CEA LOTO Power Station Protocols",
        "ISMW & BOCW Registration for Inter-State Outage Specialists",
        "100% EPF, ESIC, Workmen Compensation & Biometric Wage Tracking",
      ],
      statutoryAssurance:
        "Complete PSU & private-utility gate-pass readiness reducing AOH critical-path mobilization delays.",
    },
    operationalCapabilities: [
      {
        title: "Emergency Boiler Tube & Turbine AOH Teams",
        description:
          "IBR 6G alloy/CS welders, turbine MW fitters, riggers & Khalasis on 24x7 overhaul shifts.",
      },
      {
        title: "CHP Conveyor, ID/FD Fan & Smelter Fabrication",
        description:
          "Mechanical maintenance gangs with DISH/NEBOSH Safety Supervisors.",
      },
    ],
    deploymentMetrics: {
      turnaroundHours: "48–72 Hours Emergency AOH Mobilization",
      benchStrength: "300+ IBR Welders, MW Fitters, Khalasis & Utility Techs",
      supervisoryRatio: "1 Engineer / Safety Supervisor per 15 Workmen",
      safetyAndOpsSystem: "Pre-Cleared Gate-Pass Dossier + Digital LOTO & Hydrotest DPR",
    },
    faqs: [
      {
        question: "Can OperateServices deploy IBR welders and turbine fitters for emergency power shutdowns in Sonbhadra or Singrauli?",
        answer:
          "Yes. Our Singrauli-Sonbhadra desk maintains pre-cleared Form 35 and KYC rosters for 6G IBR welders, Millwright Fitters, CHP mechanics, and heavy riggers enabling 48-hour emergency AOH entry.",
      },
    ],
  }
];

export const ALL_CORRIDORS: CorridorData[] = [
  ...EASTERN_CORRIDORS,
  ...MAHARASHTRA_CORRIDORS,
  ...KARNATAKA_CORRIDORS,
];

export const CORRIDORS = ALL_CORRIDORS;

export function getAllCorridors(): CorridorData[] {
  return ALL_CORRIDORS;
}

export function getCorridorBySlug(slug: string): CorridorData | undefined {
  return ALL_CORRIDORS.find((c) => c.slug === slug);
}
