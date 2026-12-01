// src/lib/metromitraB2B.ts
// Auto-ported B2B Workforce, Contractor & Blue-Collar Hub Data from MetroMitra Ecosystem (Strictly B2B Filtered)
// Covers West Bengal Industrial Belts, Micro-Localities, & Pan-India Commercial Hubs

export interface B2BWorkforceService {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  roles: string[];
  useCases: string[];
  whatThisCovers: string[];
  faqs: { q: string; a: string }[];
  indexabilityStatus: string;
}

export interface B2BWorkerRole {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  responsibilities: string[];
  requirements: string[];
  workEnvironment: string;
  category: string;
  relatedRoles: string[];
  indexabilityStatus: string;
}

export interface B2BLocationHub {
  id: string;
  slug: string;
  name: string;
  state: string;
  region: string;
  districtId: string;
  minShiftRate: number;
  indexabilityStatus: string;
  context: string;
}

export const B2B_WORKFORCE_SERVICES: B2BWorkforceService[] = [
  {
    "id": "srv-elec",
    "slug": "electrician",
    "name": "Electrician",
    "shortName": "Electrician",
    "category": "Commercial & Industrial Maintenance",
    "tagline": "Wiring, repairs & installations",
    "description": "Professional electricians for wiring, switch repairs, appliance installation, and troubleshooting.",
    "longDescription": "Hire certified electricians for all your industrial, warehouse, and commercial facility needs. From minor repairs like fixing switches and replacing lights to major installations and wiring troubleshooting, our professionals ensure safety and quality.",
    "roles": [
      "electrician"
    ],
    "useCases": [
      "Switch Repair",
      "Fan Installation",
      "Wiring",
      "Inverter Setup"
    ],
    "whatThisCovers": [
      "Diagnosing electrical faults",
      "Repairing or replacing switches/sockets",
      "Installing fans and light fixtures",
      "Wiring replacements"
    ],
    "faqs": [
      {
        "q": "Are materials included?",
        "a": "No, cost of parts like wires or switches is extra."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-paint",
    "slug": "painter",
    "name": "Painter",
    "shortName": "Painter",
    "category": "Commercial & Industrial Maintenance",
    "tagline": "Professional painting for home & office",
    "description": "Skilled painters for interior, exterior, and touch-up painting jobs.",
    "longDescription": "Refresh your space with our professional painting services. Whether you need a single room touched up or a full house exterior painted, our skilled painters deliver a flawless finish.",
    "roles": [
      "painter"
    ],
    "useCases": [
      "Interior Painting",
      "Exterior Painting",
      "Touch-ups",
      "Waterproofing"
    ],
    "whatThisCovers": [
      "Surface preparation",
      "Applying primer and paint",
      "Clean-up after painting"
    ],
    "faqs": [
      {
        "q": "Do I buy the paint?",
        "a": "You can provide the paint, or the painter can procure it for you at cost."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-plumb",
    "slug": "plumber",
    "name": "Plumber",
    "shortName": "Plumber",
    "category": "Commercial & Industrial Maintenance",
    "tagline": "Pipes, leaks & fittings",
    "description": "Expert plumbers for fixing leaks, installing fixtures, and unblocking drains.",
    "longDescription": "Resolve water and drainage issues quickly with our plumbing services. Our network includes experienced plumbers capable of handling everything from minor leaks to major pipe installations.",
    "roles": [
      "plumber"
    ],
    "useCases": [
      "Leak Repair",
      "Drain Cleaning",
      "Fixture Installation",
      "Pipe Maintenance"
    ],
    "whatThisCovers": [
      "Leak detection and repair",
      "Clearing blocked drains and toilets",
      "Installing taps, sinks, and showers",
      "Pipe repair and replacement"
    ],
    "faqs": [
      {
        "q": "What if emergency parts are needed?",
        "a": "The plumber will provide an estimate for the parts."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-clean",
    "slug": "cleaning",
    "name": "Cleaning",
    "shortName": "Cleaning",
    "category": "Commercial & Industrial Maintenance",
    "tagline": "Deep cleaning & sweeping",
    "description": "Professional cleaning staff for routine maintenance, deep cleaning, or post-construction clearing.",
    "longDescription": "Maintain a pristine environment with our cleaning and sanitation services. We provide trained cleaners for residential deep cleaning, daily office upkeep, and heavy-duty post-construction site clearing.",
    "roles": [
      "cleaner"
    ],
    "useCases": [
      "Office Cleaning",
      "Residential Deep Clean",
      "Post-Construction Clearing",
      "Event Cleanup"
    ],
    "whatThisCovers": [
      "Sweeping, mopping, and vacuuming",
      "Restroom and kitchen sanitation",
      "Dusting and surface wiping",
      "Waste removal and disposal"
    ],
    "faqs": [
      {
        "q": "Do I provide supplies?",
        "a": "You can opt for cleaners to bring their own supplies or use yours."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-ac",
    "slug": "ac-repair",
    "name": "AC Repair",
    "shortName": "AC Repair",
    "category": "Commercial & Industrial Maintenance",
    "tagline": "AC servicing, installation & repair",
    "description": "Expert technicians for split and window AC servicing and gas refilling.",
    "longDescription": "Stay cool with our comprehensive AC repair and servicing. Whether you need a standard foam-jet cleaning, gas refill, or fixing a cooling issue, our experts handle all major brands.",
    "roles": [
      "ac-technician"
    ],
    "useCases": [
      "AC Servicing",
      "Gas Refill",
      "Installation",
      "Cooling Fix"
    ],
    "whatThisCovers": [
      "Filter cleaning",
      "Gas level check",
      "Coil cleaning",
      "Fault diagnosis"
    ],
    "faqs": [
      {
        "q": "Do you service all brands?",
        "a": "Yes, we service all major brands."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-appliance",
    "slug": "appliance-repair",
    "name": "Appliance Repair",
    "shortName": "Appliance",
    "category": "Commercial & Industrial Maintenance",
    "tagline": "Fast repair for household appliances",
    "description": "Diagnose and fix issues with washing machines, refrigerators, microwaves, and more.",
    "longDescription": "Get your essential appliances back in working order. Our technicians specialize in diagnosing and repairing major white goods, ensuring your home runs smoothly.",
    "roles": [
      "appliance-technician"
    ],
    "useCases": [
      "Washing Machine Repair",
      "Refrigerator Repair",
      "Microwave Repair"
    ],
    "whatThisCovers": [
      "Fault diagnosis",
      "Part replacement",
      "Safety testing"
    ],
    "faqs": [
      {
        "q": "Are parts genuine?",
        "a": "Technicians source OEM or high-quality compatible parts."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-welder-fitter",
    "slug": "welder-fitter",
    "name": "MIG/TIG Welders & Millwright Fitters",
    "shortName": "Welders & Fitters",
    "category": "Industrial Fabrication & Shutdown",
    "tagline": "3G/4G/6G IBR welders, MW fitters & pipe fitters",
    "description": "Hire trade-tested MIG, TIG, ARC 6G welders, Millwright Fitters, and Isometric Pipe Fitters for continuous factories, refineries & turnarounds.",
    "longDescription": "Mobilize coupon-tested MIG/TIG/6G Welders, Millwright Fitters, Mechanical Fitters, and Structural Fabricators for heavy erection, turbine/pump alignment, boiler maintenance, and fabrication yards under full CLRA Form-VI, EPF, ESIC, and Workmen Compensation coverage.",
    "roles": [
      "certified-welder",
      "millwright-fitter",
      "structural-fabricator"
    ],
    "useCases": [
      "Plant Shutdown & Boiler Tube Welding",
      "Rotating Equipment Shaft Alignment",
      "Heavy Structural & Conveyor Fabrication"
    ],
    "whatThisCovers": [
      "3G/4G/6G test-coupon qualification",
      "Isometric P&ID fit-up & flange torqueing",
      "FR leather PPE, helmets & ESIC/WC cover"
    ],
    "faqs": [
      {
        "q": "Are welders and millwright fitters trade-tested prior to plant deployment?",
        "a": "Yes. All welders complete 3G/4G/6G coupon testing (DP/RT ready) and millwright fitters undergo dial-gauge & alignment screening prior to gate pass issue."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-khalasi-rigger",
    "slug": "khalasi-rigger",
    "name": "Khalasi & Certified Rigger Crews",
    "shortName": "Khalasi & Riggers",
    "category": "Heavy Erection & Machinery Shifting",
    "tagline": "Heavy erection, mill house gangs & crane rigging",
    "description": "Deploy seasoned Khalasi gangs, Certified Riggers, and Crane Signalmen for machinery shifting, chain-pulley lifting & steel plant erection.",
    "longDescription": "Mobilize 15 to 150+ Khalasi workmen and SWL-certified Riggers led by Erection Foremen and Safety Supervisors for mill stand maintenance, crane rigging, heavy machinery skidding, and structural erection.",
    "roles": [
      "khalasi-erection-crew",
      "certified-rigger",
      "safety-supervisor"
    ],
    "useCases": [
      "Mill House & Blast Furnace Rigging",
      "1T–20T Chain-Pulley Machinery Shifting",
      "Hydra & EOT Crane Heavy Lift Signaling"
    ],
    "whatThisCovers": [
      "Foreman & Safety Supervisor coordination",
      "SWL sling inspection & barricading",
      "Form 35 medical & ESIC/EPF compliance"
    ],
    "faqs": [
      {
        "q": "How quickly can a 25–75 Khalasi and Rigger gang be mobilized?",
        "a": "Regional hubs across Durgapur, Haldia, Howrah, Dankuni, Jamnagar, and Pan-India steel belts mobilize verified crews within 24–72 hours."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-carpenter",
    "slug": "carpenter",
    "name": "Carpenter",
    "shortName": "Carpenter",
    "category": "Commercial & Industrial Maintenance",
    "tagline": "Woodwork, furniture repair & assembly",
    "description": "Skilled carpenters for repairing furniture, making custom woodwork, and fixing doors.",
    "longDescription": "From fixing a broken chair to building custom cabinets, our skilled carpenters provide quality woodwork and furniture assembly services for your home or office.",
    "roles": [
      "carpenter"
    ],
    "useCases": [
      "Furniture Assembly",
      "Door Repair",
      "Custom Woodwork",
      "Lock Replacement"
    ],
    "whatThisCovers": [
      "Assembling flat-pack furniture",
      "Fixing door hinges/locks",
      "Minor woodwork repairs"
    ],
    "faqs": [
      {
        "q": "Do you provide materials?",
        "a": "Wood and hardware costs are extra."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-loading",
    "slug": "loading-unloading",
    "name": "Loading/Unloading",
    "shortName": "Loading",
    "category": "Logistics & Labor",
    "tagline": "Helpers for loading goods",
    "description": "Physical labor for loading and unloading trucks, shifting materials, and heavy lifting.",
    "longDescription": "Need extra hands to move heavy items? Hire strong, verified helpers for loading and unloading goods from trucks, shifting materials across floors, or general heavy lifting.",
    "roles": [
      "loader-unloader"
    ],
    "useCases": [
      "Truck Loading",
      "Material Shifting",
      "Heavy Lifting"
    ],
    "whatThisCovers": [
      "Loading goods into vehicles",
      "Unloading and placing goods",
      "Carrying items up stairs"
    ],
    "faqs": [
      {
        "q": "Can I hire them for a full day?",
        "a": "Yes, hourly and daily rates are available."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-helper",
    "slug": "general-helper",
    "name": "General Helper",
    "shortName": "Helper",
    "category": "Logistics & Labor",
    "tagline": "Multi-purpose labour",
    "description": "Versatile helpers for site work, event setup, arranging items, and generic labor tasks.",
    "longDescription": "Hire reliable multi-purpose laborers to assist you with a variety of generic tasks. Whether you need an extra pair of hands for event setup, arranging a store, or basic site work, our general helpers are ready.",
    "roles": [
      "general-helper"
    ],
    "useCases": [
      "Event Setup",
      "Store Arrangement",
      "Basic Site Labor"
    ],
    "whatThisCovers": [
      "Moving light items",
      "Assisting skilled workers",
      "General arrangement"
    ],
    "faqs": [
      {
        "q": "Do they bring tools?",
        "a": "No, general helpers do not bring specialized tools."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-furniture",
    "slug": "furniture-moving",
    "name": "Furniture Moving",
    "shortName": "Furniture",
    "category": "Logistics & Labor",
    "tagline": "Shifting and arranging furniture",
    "description": "Specialized helpers for safely moving, shifting, and rearranging large furniture.",
    "longDescription": "Moving house or rearranging your office? Our furniture moving specialists know how to safely lift, maneuver, and place heavy couches, beds, and cabinets without damaging them or the walls.",
    "roles": [
      "furniture-mover"
    ],
    "useCases": [
      "Room Rearrangement",
      "In-house shifting",
      "Office Relocation"
    ],
    "whatThisCovers": [
      "Lifting heavy furniture",
      "Navigating stairs",
      "Placing furniture"
    ],
    "faqs": [
      {
        "q": "Do they disassemble furniture?",
        "a": "Basic disassembly is possible, but complex modular furniture requires a carpenter."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-packer",
    "slug": "packer",
    "name": "Packer",
    "shortName": "Packer",
    "category": "Logistics & Labor",
    "tagline": "Packing boxes safely",
    "description": "Experienced packers for boxing up household goods, office files, or commercial items securely.",
    "longDescription": "Ensure your belongings survive the move. Our professional packers use the right techniques and materials to securely box up everything from fragile glassware to bulky files.",
    "roles": [
      "packer"
    ],
    "useCases": [
      "House Relocation",
      "Office Move",
      "E-commerce Packaging"
    ],
    "whatThisCovers": [
      "Wrapping fragile items",
      "Boxing and taping",
      "Labeling boxes"
    ],
    "faqs": [
      {
        "q": "Do you provide packing materials?",
        "a": "Packing materials like bubble wrap and boxes are charged additionally."
      }
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "srv-last-mile",
    "slug": "last-mile-delivery",
    "name": "Last-Mile Delivery",
    "shortName": "Delivery",
    "category": "Logistics & Labor",
    "tagline": "Delivery associates for your local logistics needs",
    "description": "Hire delivery personnel for package, food, or grocery distribution.",
    "longDescription": "Scale your delivery operations with on-demand delivery associates. Perfect for e-commerce, local retail, and food businesses needing reliable last-mile fulfillment support.",
    "roles": [
      "delivery-associate"
    ],
    "useCases": [
      "E-commerce Delivery",
      "Food Delivery",
      "Grocery Fulfillment"
    ],
    "whatThisCovers": [
      "Route-based package delivery",
      "Proof of delivery capture",
      "COD handling"
    ],
    "faqs": [
      {
        "q": "Do they bring vehicles?",
        "a": "Yes, typically two-wheelers."
      }
    ],
    "indexabilityStatus": "eligible"
  }
];

export const B2B_WORKER_ROLES: B2BWorkerRole[] = [
  {
    "id": "role-elec",
    "slug": "electrician",
    "name": "Electrician",
    "tagline": "Skilled electrical installation and repair",
    "description": "Provide certified electrical services, repairs, and installations for commercial, factory, and logistics facilities.",
    "longDescription": "Electricians on OperateServices handle everything from simple switch repairs to complex wiring and installations. You will receive jobs directly based on your location and expertise.",
    "responsibilities": [
      "Installing and repairing electrical systems",
      "Troubleshooting faults",
      "Switch and socket installations"
    ],
    "requirements": [
      "Relevant electrician certification",
      "Minimum 1 year experience",
      "Own basic tool kit"
    ],
    "workEnvironment": "Industrial plants, warehouses, and commercial complexes and small commercial spaces.",
    "category": "Home Services",
    "relatedRoles": [
      "plumber",
      "ac-technician"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-paint",
    "slug": "painter",
    "name": "Painter",
    "tagline": "Professional interior and exterior painting",
    "description": "Provide painting services, touch-ups, and finishing for homes and offices.",
    "longDescription": "As a Painter, you will take on jobs ranging from single-room touch-ups to full house painting, ensuring quality finish and customer satisfaction.",
    "responsibilities": [
      "Surface preparation and priming",
      "Interior and exterior painting",
      "Cleanup and finishing"
    ],
    "requirements": [
      "Experience in residential painting",
      "Knowledge of different paint types",
      "Attention to detail"
    ],
    "workEnvironment": "Indoor and outdoor residential environments.",
    "category": "Home Services",
    "relatedRoles": [
      "carpenter",
      "cleaner"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-plumb",
    "slug": "plumber",
    "name": "Plumber",
    "tagline": "Expert plumbing repairs and installations",
    "description": "Handle tap repairs, leakages, pipeline clearing, and sanitary installations.",
    "longDescription": "Plumbers handle a variety of tasks including leak repairs, basin installations, and unblocking drains, responding to on-demand requests in their service area.",
    "responsibilities": [
      "Fixing leaks and blockages",
      "Installing taps and showers",
      "Pipe maintenance"
    ],
    "requirements": [
      "Plumbing experience",
      "Basic tools",
      "Ability to handle emergency repairs"
    ],
    "workEnvironment": "Bathrooms, kitchens, and residential utility areas.",
    "category": "Home Services",
    "relatedRoles": [
      "electrician"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-clean",
    "slug": "cleaner",
    "name": "Cleaner",
    "tagline": "Deep cleaning and daily hygiene services",
    "description": "Perform deep cleaning, dusting, mopping, and sanitation for homes.",
    "longDescription": "Cleaners provide meticulous deep cleaning for houses, apartments, and bathrooms, ensuring a highly hygienic environment for customers.",
    "responsibilities": [
      "Floor sweeping and mopping",
      "Bathroom deep cleaning",
      "Dusting and sanitizing"
    ],
    "requirements": [
      "Previous cleaning experience",
      "Knowledge of cleaning chemicals",
      "Physical stamina"
    ],
    "workEnvironment": "Industrial plants, warehouses, and commercial complexes and apartments.",
    "category": "Home Services",
    "relatedRoles": [
      "general-helper"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-ac",
    "slug": "ac-technician",
    "name": "AC Technician",
    "tagline": "Air conditioner servicing and repair",
    "description": "Provide foam-jet and power-jet AC servicing, gas refills, and cooling repair.",
    "longDescription": "AC Technicians take on seasonal and emergency repair jobs, maintaining split and window ACs to ensure optimal cooling performance.",
    "responsibilities": [
      "AC filter cleaning",
      "Gas pressure check and refill",
      "Component repair"
    ],
    "requirements": [
      "HVAC certification or equivalent experience",
      "Own AC repair kit"
    ],
    "workEnvironment": "Customer homes, requiring some work at heights.",
    "category": "Home Services",
    "relatedRoles": [
      "appliance-technician"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-appliance",
    "slug": "appliance-technician",
    "name": "Appliance Technician",
    "tagline": "Washing machine and refrigerator repair",
    "description": "Diagnose and repair common household appliances.",
    "longDescription": "Appliance technicians troubleshoot issues with top/front load washing machines and single/double door refrigerators, providing on-the-spot fixes.",
    "responsibilities": [
      "Diagnose appliance faults",
      "Replace spare parts",
      "Test appliance performance"
    ],
    "requirements": [
      "Experience with major appliance brands",
      "Electrical safety knowledge"
    ],
    "workEnvironment": "Indoor residential environments.",
    "category": "Home Services",
    "relatedRoles": [
      "ac-technician",
      "electrician"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-welder",
    "slug": "certified-welder",
    "name": "Certified MIG / TIG / 6G Welder",
    "tagline": "3G/4G/6G structural, piping & IBR boiler welding",
    "description": "Execute MIG, TIG (GTAW), and SMAW arc welds across structural steel, pressure vessels, and alloy piping.",
    "longDescription": "Trade-tested MIG, TIG, and 6G pipe welders verified for RT/DP weld quality, hot-work permit discipline, and continuous plant or shutdown shifts.",
    "responsibilities": [
      "Execute 3G/4G/6G CS/SS structural and piping welds",
      "Follow WPS parameters and pre-heat/interpass controls",
      "Adhere strictly to hot-work permits and FR PPE"
    ],
    "requirements": [
      "3G/4G/6G trade test coupon pass",
      "Form 35 medical fitness & Aadhaar KYC",
      "Zero-alcohol site discipline"
    ],
    "workEnvironment": "Steel plants, fabrication yards, refineries, boiler bays & EPC erection sites.",
    "category": "Industrial Fabrication",
    "relatedRoles": [
      "millwright-fitter",
      "structural-fabricator",
      "khalasi-erection-crew"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-mw-fitter",
    "slug": "millwright-fitter",
    "name": "Millwright Fitter (MW Fitter)",
    "tagline": "Precision rotary equipment & turbine alignment",
    "description": "Perform dial-gauge/laser shaft alignment, pump/compressor overhaul & bearing fitment.",
    "longDescription": "Specialist Millwright Fitters experienced in centrifugal compressors, steam turbines, gearboxes, ID/FD fans, and steel rolling mill stands.",
    "responsibilities": [
      "Execute dial/laser shaft coupling alignment",
      "Overhaul pumps, gearboxes & industrial blowers",
      "Follow strict LOTO mechanical isolation procedures"
    ],
    "requirements": [
      "ITI / NCVT Mechanical Fitter + 4+ yrs rotary plant experience",
      "Precision micrometer & dial-indicator proficiency",
      "Medical & ESIC/WC clearance"
    ],
    "workEnvironment": "Captive power houses, steel mills, petrochemical & paper plants.",
    "category": "Industrial Fabrication",
    "relatedRoles": [
      "certified-welder",
      "mechanical-pipe-fitter"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-khalasi",
    "slug": "khalasi-erection-crew",
    "name": "Khalasi & Heavy Erection Crew",
    "tagline": "Chain-pulley lifting, machinery shifting & mill house support",
    "description": "Execute heavy equipment shifting, rigging assist, and structural erection across industrial sites.",
    "longDescription": "Experienced Khalasi gangs supporting heavy steel erection, rolling mill stand changes, kiln repairs, and warehouse machinery relocation.",
    "responsibilities": [
      "Operate chain-pulley blocks, tirfors & hydraulic skates",
      "Assist riggers & fitters with heavy flange/column placement",
      "Maintain strict barricading & SWL safety zones"
    ],
    "requirements": [
      "Prior factory/steel/erection gang experience",
      "Form 35 physical fitness & ESIC Pehchan enrollment"
    ],
    "workEnvironment": "Steel plants, fabrication workshops, heavy EPC sites & ports.",
    "category": "Heavy Erection & Rigging",
    "relatedRoles": [
      "certified-rigger",
      "general-helper"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-rigger",
    "slug": "certified-rigger",
    "name": "Certified Rigger & Signalman",
    "tagline": "Safe load slinging & crane signaling under IS 13367",
    "description": "Rig heavy vessels, transformers & structural steel safely for EOT and hydra cranes.",
    "longDescription": "Certified industrial riggers trained in D-shackle inspection, center-of-gravity sling calculation, and standard crane signaling.",
    "responsibilities": [
      "Inspect wire ropes, D-shackles & belts pre-lift",
      "Communicate precise IS 13367 crane signals",
      "Control tag lines during heavy vessel lifts"
    ],
    "requirements": [
      "Rigger trade certification & load-chart knowledge",
      "Height-work medical & harness clearance"
    ],
    "workEnvironment": "Refinery turnarounds, heavy fabrication yards & power projects.",
    "category": "Heavy Erection & Rigging",
    "relatedRoles": [
      "khalasi-erection-crew",
      "safety-supervisor"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-safety-sup",
    "slug": "safety-supervisor",
    "name": "Safety Supervisor (HSE) & Foreman",
    "tagline": "Permit-to-Work, Toolbox Talks & shift crew supervision",
    "description": "Enforce hot-work, confined space, and LOTO permits alongside shift erection tracking.",
    "longDescription": "NEBOSH/IOSH Safety Supervisors, Engineer/Diploma Supervisors, and Mechanical Foremen managing site execution and zero-incident safety compliance.",
    "responsibilities": [
      "Conduct daily Toolbox Talks (TBT) & PPE audits",
      "Issue Hot-Work, Height-Work & Confined Space checks",
      "Coordinate welder/fitter shift execution & DPRs"
    ],
    "requirements": [
      "NEBOSH / IOSH / Industrial Safety Diploma or BE/Diploma Engg",
      "3+ yrs steel, refinery or EPC project supervision"
    ],
    "workEnvironment": "Refineries, power stations, factories & turnaround sites.",
    "category": "Site Supervision & HSE",
    "relatedRoles": [
      "certified-welder",
      "millwright-fitter"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-carpenter",
    "slug": "carpenter",
    "name": "Carpenter",
    "tagline": "Furniture assembly and wood repairs",
    "description": "Handle bed assemblies, wardrobe fittings, and general wooden repairs.",
    "longDescription": "Carpenters assist customers with assembling new furniture, fixing broken hinges, and performing minor woodwork modifications in the home.",
    "responsibilities": [
      "Assemble flat-pack furniture",
      "Repair wooden doors/chairs",
      "Install locks"
    ],
    "requirements": [
      "Carpentry tools",
      "Experience with common furniture brands"
    ],
    "workEnvironment": "Residential living spaces.",
    "category": "Home Services",
    "relatedRoles": [
      "painter"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-loader",
    "slug": "loader-unloader",
    "name": "Loader / Unloader",
    "tagline": "Heavy lifting and truck loading",
    "description": "Assist in loading and unloading goods for shifting and logistics.",
    "longDescription": "Loaders take on physically demanding jobs, helping businesses and individuals move heavy boxes and materials in and out of transport vehicles.",
    "responsibilities": [
      "Safely lift heavy boxes",
      "Stack items securely in trucks",
      "Unload goods at destination"
    ],
    "requirements": [
      "Physical strength to lift 20-40kg safely",
      "Stamina for manual labor"
    ],
    "workEnvironment": "Warehouses, streets, and loading docks.",
    "category": "Logistics & Labor",
    "relatedRoles": [
      "packer",
      "furniture-mover"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-helper",
    "slug": "general-helper",
    "name": "General Helper",
    "tagline": "Flexible manual labor and assistance",
    "description": "Provide general physical assistance for a variety of tasks on an hourly basis.",
    "longDescription": "General Helpers are highly versatile, taking on basic manual tasks ranging from event setup to site cleanup and simple lifting assistance.",
    "responsibilities": [
      "Assist skilled tradesmen",
      "Move items around site",
      "General site cleanup"
    ],
    "requirements": [
      "Willingness to do manual labor",
      "Punctuality"
    ],
    "workEnvironment": "Varies widely; can be indoor or outdoor.",
    "category": "Logistics & Labor",
    "relatedRoles": [
      "loader-unloader",
      "cleaner"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-mover",
    "slug": "furniture-mover",
    "name": "Furniture Mover",
    "tagline": "In-house shifting and relocation support",
    "description": "Carefully transport and shift large furniture items within buildings.",
    "longDescription": "Furniture movers specialize in safely carrying bulky items up and down stairs or between rooms without causing damage to the items or walls.",
    "responsibilities": [
      "Lift heavy furniture safely",
      "Navigate tight corridors/stairs",
      "Coordinate with partner movers"
    ],
    "requirements": [
      "Proper lifting techniques",
      "High physical stamina"
    ],
    "workEnvironment": "Stairwells, apartments, and residential buildings.",
    "category": "Logistics & Labor",
    "relatedRoles": [
      "loader-unloader"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-packer",
    "slug": "packer",
    "name": "Packer",
    "tagline": "Careful carton packing and wrapping",
    "description": "Securely pack fragile items, household goods, and electronics for transport.",
    "longDescription": "Packers ensure that all items are safely wrapped, boxed, and sealed using materials like bubble wrap and cartons to prevent transit damage.",
    "responsibilities": [
      "Wrap fragile items",
      "Seal and label boxes",
      "Organize items for loading"
    ],
    "requirements": [
      "Attention to detail",
      "Speed and efficiency"
    ],
    "workEnvironment": "Inside customer homes prior to shifting.",
    "category": "Logistics & Labor",
    "relatedRoles": [
      "loader-unloader"
    ],
    "indexabilityStatus": "eligible"
  },
  {
    "id": "role-delivery",
    "slug": "delivery-associate",
    "name": "Delivery Associate",
    "tagline": "Last-mile bike and e-rickshaw delivery",
    "description": "Deliver goods quickly and safely across local neighborhoods.",
    "longDescription": "Delivery Associates run point-to-point courier jobs or full-day delivery routes using their own bikes or commercial e-rickshaws.",
    "responsibilities": [
      "Pick up parcels on time",
      "Navigate efficiently via GPS",
      "Ensure safe handover of goods"
    ],
    "requirements": [
      "Valid driving license",
      "Own smartphone",
      "Familiarity with local routes"
    ],
    "workEnvironment": "Outdoors, traveling city streets.",
    "category": "Logistics & Labor",
    "relatedRoles": [
      "general-helper"
    ],
    "indexabilityStatus": "eligible"
  }
];

export const B2B_LOCATION_HUBS: B2BLocationHub[] = [
  {
    "id": "loc-kolkata",
    "slug": "kolkata",
    "name": "Kolkata",
    "state": "West Bengal",
    "region": "Kolkata Metropolitan Area",
    "districtId": "d-KOL",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kolkata has high daily demand for on-demand home services (electricians, plumbers, carpenters, deep cleaning) and commercial staffing for retail, logistics hubs, e-commerce dispatch centers, and warehouses."
  },
  {
    "id": "loc-barrackpore",
    "slug": "barrackpore",
    "name": "Barrackpore",
    "state": "West Bengal",
    "region": "North 24 Parganas",
    "districtId": "d-N24P",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Barrackpore combines manufacturing units, defense establishments, logistics warehouses, and residential neighborhoods needing reliable, verified local service professionals."
  },
  {
    "id": "loc-dankuni",
    "slug": "dankuni",
    "name": "Dankuni",
    "state": "West Bengal",
    "region": "Hooghly",
    "districtId": "d-HGLY",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Dankuni is Eastern India's freight capital hosting FMCG, retail, and 3PL fulfillment centers with continuous demand for loaders, warehouse helpers, packers, and maintenance technicians."
  },
  {
    "id": "loc-howrah",
    "slug": "howrah",
    "name": "Howrah",
    "state": "West Bengal",
    "region": "Howrah",
    "districtId": "d-HWR",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Connecting heavy foundry, engineering units, packaging plants, and dense urban residences across Shibpur, Bally, and Santragachi."
  },
  {
    "id": "loc-salt-lake",
    "slug": "salt-lake",
    "name": "Salt Lake",
    "state": "West Bengal",
    "region": "Bidhannagar",
    "districtId": "d-N24P",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Encompassing Sector I to V, corporate tech parks, and residential sectors requiring background-verified, high-standard on-demand home technicians."
  },
  {
    "id": "loc-new-town",
    "slug": "new-town",
    "name": "New Town",
    "state": "West Bengal",
    "region": "Rajarhat-New Town",
    "districtId": "d-N24P",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Spanning Action Areas I, II, III and Rajarhat with high-rise gated communities and financial hubs."
  },
  {
    "id": "loc-hooghly",
    "slug": "hooghly",
    "name": "Hooghly",
    "state": "West Bengal",
    "region": "Hooghly District",
    "districtId": "d-HGLY",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Covers Chinsurah, Chandannagar, and Bandel with heavy demand for skilled trade and manual labor."
  },
  {
    "id": "loc-dhulagarh",
    "slug": "dhulagarh",
    "name": "Dhulagarh",
    "state": "West Bengal",
    "region": "Howrah Logistics Belt",
    "districtId": "d-HWR",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Heavy truck loading, unloading, container stuffing, and warehouse sorting facilities."
  },
  {
    "id": "loc-sankrail",
    "slug": "sankrail",
    "name": "Sankrail",
    "state": "West Bengal",
    "region": "Howrah Industrial Zone",
    "districtId": "d-HWR",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Consistent demand for general helpers, packaging staff, and shift technicians."
  },
  {
    "id": "loc-uluberia",
    "slug": "uluberia",
    "name": "Uluberia",
    "state": "West Bengal",
    "region": "Howrah Industrial Belt",
    "districtId": "d-HWR",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Staffing for assembly lines, logistics loading bays, and factory operations."
  },
  {
    "id": "loc-durgapur",
    "slug": "durgapur",
    "name": "Durgapur",
    "state": "West Bengal",
    "region": "Paschim Bardhaman",
    "districtId": "d-PASB",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Heavy industrial shift workers, certified electricians, mechanics, and residential home services."
  },
  {
    "id": "loc-asansol",
    "slug": "asansol",
    "name": "Asansol",
    "state": "West Bengal",
    "region": "Paschim Bardhaman",
    "districtId": "d-PASB",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "High requirement for trade technicians, heavy vehicle helpers, and domestic repair specialists."
  },
  {
    "id": "loc-siliguri",
    "slug": "siliguri",
    "name": "Siliguri",
    "state": "West Bengal",
    "region": "North Bengal & Northeast Gateway",
    "districtId": "d-DARJ",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Warehousing, tea packaging, transshipment loading, and high residential demand for home services."
  },
  {
    "id": "loc-haldia",
    "slug": "haldia",
    "name": "Haldia",
    "state": "West Bengal",
    "region": "Purba Medinipur Port City",
    "districtId": "d-PURM",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Port cargo handling, factory maintenance, container stuffing, and petrochemical plant manpower."
  },
  {
    "id": "loc-kharagpur",
    "slug": "kharagpur",
    "name": "Kharagpur",
    "state": "West Bengal",
    "region": "Paschim Medinipur",
    "districtId": "d-PURM",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Manufacturing workforce, loading operators, and residential repair specialists."
  },
  {
    "id": "loc-malda",
    "slug": "malda",
    "name": "Malda",
    "state": "West Bengal",
    "region": "Malda",
    "districtId": "d-DARJ",
    "minShiftRate": 225,
    "indexabilityStatus": "eligible",
    "context": "Agro-processing, distribution staffing, and regional home services."
  },
  {
    "id": "loc-kalyani",
    "slug": "kalyani",
    "name": "Kalyani",
    "state": "West Bengal",
    "region": "Nadia District",
    "districtId": "d-N24P",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Pharma manufacturing, packaging, and residential maintenance."
  },
  {
    "id": "loc-burrabazar",
    "slug": "burrabazar",
    "name": "Burrabazar",
    "state": "West Bengal",
    "region": "Central Kolkata Commercial Core",
    "districtId": "d-KOL",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Dense trading lanes requiring experienced loaders, handcart operators, and packaging personnel."
  },
  {
    "id": "loc-new-delhi",
    "slug": "new-delhi",
    "name": "New Delhi",
    "state": "Delhi",
    "region": "National Capital Territory",
    "districtId": "d-DEL",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "High-density residential and commercial areas needing verified electricians, plumbers, appliance technicians, and office helpers."
  },
  {
    "id": "loc-gurugram",
    "slug": "gurugram",
    "name": "Gurugram",
    "state": "Haryana",
    "region": "NCR Cyber City & Industrial Belt",
    "districtId": "d-GUR",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Cyber City, Golf Course Road, and industrial zones needing background-verified AC technicians, cleaners, movers, and corporate support staff."
  },
  {
    "id": "loc-manesar",
    "slug": "manesar",
    "name": "Manesar",
    "state": "Haryana",
    "region": "IMT Manesar Industrial Belt",
    "districtId": "d-GUR",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Assembly lines, logistics warehouses, and industrial electrical maintenance."
  },
  {
    "id": "loc-faridabad",
    "slug": "faridabad",
    "name": "Faridabad",
    "state": "Haryana",
    "region": "Industrial NCR",
    "districtId": "d-GUR",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Trade workers, mechanics, factory labor, and residential appliance repairs."
  },
  {
    "id": "loc-noida",
    "slug": "noida",
    "name": "Noida",
    "state": "Uttar Pradesh",
    "region": "Gautam Buddha Nagar NCR",
    "districtId": "d-GBN",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Heavy demand for home cleaning, AC repair, electricians, furniture moving, and office maintenance."
  },
  {
    "id": "loc-greater-noida",
    "slug": "greater-noida",
    "name": "Greater Noida",
    "state": "Uttar Pradesh",
    "region": "Gautam Buddha Nagar",
    "districtId": "d-GBN",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Warehousing, construction labor, and residential technician services."
  },
  {
    "id": "loc-ghaziabad",
    "slug": "ghaziabad",
    "name": "Ghaziabad",
    "state": "Uttar Pradesh",
    "region": "Western UP NCR",
    "districtId": "d-GBN",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Home repair, factory technicians, loading workforce, and moving services."
  },
  {
    "id": "loc-mumbai",
    "slug": "mumbai",
    "name": "Mumbai",
    "state": "Maharashtra",
    "region": "Mumbai Metropolitan Region (MMR)",
    "districtId": "d-MUM",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Serving South Mumbai, Bandra, Andheri, Borivali, and eastern suburbs with on-demand electricians, plumbers, carpenters, deep cleaning, and delivery associates."
  },
  {
    "id": "loc-navi-mumbai",
    "slug": "navi-mumbai",
    "name": "Navi Mumbai",
    "state": "Maharashtra",
    "region": "MMR East",
    "districtId": "d-THN",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Vashi, Belapur, Mahape IT parks, and Taloja industrial belt."
  },
  {
    "id": "loc-bhiwandi",
    "slug": "bhiwandi",
    "name": "Bhiwandi",
    "state": "Maharashtra",
    "region": "Thane Logistics Capital",
    "districtId": "d-THN",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Massive requirement for warehouse helpers, loaders, container packers, forklift drivers, and facility supervisors."
  },
  {
    "id": "loc-thane",
    "slug": "thane",
    "name": "Thane",
    "state": "Maharashtra",
    "region": "MMR North",
    "districtId": "d-THN",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Ghodbunder Road, Majiwada, and Wagle Estate industrial area."
  },
  {
    "id": "loc-pune",
    "slug": "pune",
    "name": "Pune",
    "state": "Maharashtra",
    "region": "Pune Metropolitan Region",
    "districtId": "d-PUN",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Hinjawadi, Kharadi tech parks, Kothrud, and Baner residential corridors."
  },
  {
    "id": "loc-chakan",
    "slug": "chakan",
    "name": "Chakan",
    "state": "Maharashtra",
    "region": "Pune Industrial Belt",
    "districtId": "d-PUN",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Assembly technicians, industrial electricians, packaging specialists, and loading labor."
  },
  {
    "id": "loc-nagpur",
    "slug": "nagpur",
    "name": "Nagpur",
    "state": "Maharashtra",
    "region": "Vidarbha Zero Mile Logistics",
    "districtId": "d-PUN",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Warehousing, airport cargo, cross-docking, and residential trade services."
  },
  {
    "id": "loc-ahmedabad",
    "slug": "ahmedabad",
    "name": "Ahmedabad",
    "state": "Gujarat",
    "region": "Ahmedabad Urban Area",
    "districtId": "d-AHM",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Serving SG Highway, Prahlad Nagar, Naroda, and Changodar with on-demand electricians, plumbers, painters, and industrial shift staff."
  },
  {
    "id": "loc-sanand",
    "slug": "sanand",
    "name": "Sanand",
    "state": "Gujarat",
    "region": "Ahmedabad Auto Hub",
    "districtId": "d-AHM",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Factory staffing, assembly workers, and industrial maintenance."
  },
  {
    "id": "loc-surat",
    "slug": "surat",
    "name": "Surat",
    "state": "Gujarat",
    "region": "South Gujarat Commercial Core",
    "districtId": "d-SUR",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Textile mills, diamond processing units, and high residential demand for on-demand home maintenance."
  },
  {
    "id": "loc-vadodara",
    "slug": "vadodara",
    "name": "Vadodara",
    "state": "Gujarat",
    "region": "Central Gujarat Industrial Zone",
    "districtId": "d-AHM",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Industrial technicians, plant maintenance, and domestic repair services."
  },
  {
    "id": "loc-bengaluru",
    "slug": "bengaluru",
    "name": "Bengaluru",
    "state": "Karnataka",
    "region": "Bengaluru Urban",
    "districtId": "d-BLR",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Whitefield, Electronic City, Koramangala, Indiranagar, HSR Layout, and Hebbal corridors."
  },
  {
    "id": "loc-peenya",
    "slug": "peenya",
    "name": "Peenya",
    "state": "Karnataka",
    "region": "Bengaluru Industrial Zone",
    "districtId": "d-BLR",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Factory operators, machine technicians, packaging labor, and loading crews."
  },
  {
    "id": "loc-chennai",
    "slug": "chennai",
    "name": "Chennai",
    "state": "Tamil Nadu",
    "region": "Chennai Metropolitan Area",
    "districtId": "d-CHN",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "OMR IT corridor, Guindy, Anna Nagar, and Ambattur industrial zone."
  },
  {
    "id": "loc-coimbatore",
    "slug": "coimbatore",
    "name": "Coimbatore",
    "state": "Tamil Nadu",
    "region": "Kongu Nadu Industrial Region",
    "districtId": "d-CHN",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Engineering technicians, textile staff, and residential services."
  },
  {
    "id": "loc-hosur",
    "slug": "hosur",
    "name": "Hosur",
    "state": "Tamil Nadu",
    "region": "TN-KA Border Industrial Corridor",
    "districtId": "d-CHN",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "EV assembly labor, warehouse helpers, and factory technicians."
  },
  {
    "id": "loc-hyderabad",
    "slug": "hyderabad",
    "name": "Hyderabad",
    "state": "Telangana",
    "region": "Hyderabad Metropolitan Area",
    "districtId": "d-HYD",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Hitec City, Gachibowli, Madhapur, Kukatpally, and Genome Valley pharma corridor."
  },
  {
    "id": "loc-medchal",
    "slug": "medchal",
    "name": "Medchal",
    "state": "Telangana",
    "region": "North Hyderabad Logistics Hub",
    "districtId": "d-HYD",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Heavy warehousing, container loading, packaging, and sorting staff."
  },
  {
    "id": "loc-visakhapatnam",
    "slug": "visakhapatnam",
    "name": "Visakhapatnam",
    "state": "Andhra Pradesh",
    "region": "Coastal AP Seaport Hub",
    "districtId": "d-HYD",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Port cargo handling, steel plant technicians, and residential repair services."
  },
  {
    "id": "loc-vijayawada",
    "slug": "vijayawada",
    "name": "Vijayawada",
    "state": "Andhra Pradesh",
    "region": "Amaravati Commercial Capital",
    "districtId": "d-HYD",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Commercial trade helpers, loading staff, and domestic service professionals."
  },
  {
    "id": "loc-jaipur",
    "slug": "jaipur",
    "name": "Jaipur",
    "state": "Rajasthan",
    "region": "Pink City Metropolitan Area",
    "districtId": "d-JAI",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mansarovar, Vaishali Nagar, Sitapura industrial area, and heritage hotels."
  },
  {
    "id": "loc-indore",
    "slug": "indore",
    "name": "Indore",
    "state": "Madhya Pradesh",
    "region": "Malwa Commercial Core",
    "districtId": "d-JAI",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Vijay Nagar, Super Corridor, and Pithampur industrial cluster."
  },
  {
    "id": "loc-pithampur",
    "slug": "pithampur",
    "name": "Pithampur",
    "state": "Madhya Pradesh",
    "region": "Indore Auto & Pharma SEZ",
    "districtId": "d-JAI",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Industrial electricians, plant operators, packaging crews, and shift labor."
  },
  {
    "id": "loc-bhopal",
    "slug": "bhopal",
    "name": "Bhopal",
    "state": "Madhya Pradesh",
    "region": "Central MP Capital",
    "districtId": "d-JAI",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mandideep industrial area and dense urban residential sectors."
  },
  {
    "id": "loc-lucknow",
    "slug": "lucknow",
    "name": "Lucknow",
    "state": "Uttar Pradesh",
    "region": "Awadh Capital Region",
    "districtId": "d-GBN",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gomti Nagar, Hazratganj, Alambagh, and Transport Nagar logistics hub."
  },
  {
    "id": "loc-kanpur",
    "slug": "kanpur",
    "name": "Kanpur",
    "state": "Uttar Pradesh",
    "region": "Central UP Industrial Capital",
    "districtId": "d-GBN",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Industrial factory workers, trade technicians, and home maintenance."
  },
  {
    "id": "loc-agra",
    "slug": "agra",
    "name": "Agra",
    "state": "Uttar Pradesh",
    "region": "Western UP Heritage Hub",
    "districtId": "d-GBN",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hospitality staffing, footwear factory labor, and residential repair services."
  },
  {
    "id": "loc-ludhiana",
    "slug": "ludhiana",
    "name": "Ludhiana",
    "state": "Punjab",
    "region": "Malwa Industrial Capital",
    "districtId": "d-GBN",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Textile factory labor, machine technicians, loading workers, and residential services."
  },
  {
    "id": "loc-patna",
    "slug": "patna",
    "name": "Patna",
    "state": "Bihar",
    "region": "Patna Metropolitan Area",
    "districtId": "d-PAT",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bailey Road, Kankarbagh, Danapur, and Fatuha industrial area."
  },
  {
    "id": "loc-ranchi",
    "slug": "ranchi",
    "name": "Ranchi",
    "state": "Jharkhand",
    "region": "Chota Nagpur Capital",
    "districtId": "d-RAN",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Trade technicians, industrial maintenance, and residential repairs."
  },
  {
    "id": "loc-jamshedpur",
    "slug": "jamshedpur",
    "name": "Jamshedpur",
    "state": "Jharkhand",
    "region": "East Singhbhum Industrial Core",
    "districtId": "d-RAN",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Automotive, steel plant maintenance, electricians, and residential home services."
  },
  {
    "id": "loc-dhanbad",
    "slug": "dhanbad",
    "name": "Dhanbad",
    "state": "Jharkhand",
    "region": "Coal Capital of India",
    "districtId": "d-RAN",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Heavy machinery operators, loading labor, and commercial support."
  },
  {
    "id": "loc-bhubaneswar",
    "slug": "bhubaneswar",
    "name": "Bhubaneswar",
    "state": "Odisha",
    "region": "Smart Capital City",
    "districtId": "d-BHU",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chandrasekharpur IT park, Infocity, Nayapalli, and Patia residential belts."
  },
  {
    "id": "loc-cuttack",
    "slug": "cuttack",
    "name": "Cuttack",
    "state": "Odisha",
    "region": "Twin City Commercial Hub",
    "districtId": "d-BHU",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Wholesale distribution helpers, trade mechanics, and home repairs."
  },
  {
    "id": "loc-paradeep",
    "slug": "paradeep",
    "name": "Paradeep",
    "state": "Odisha",
    "region": "Deepwater Port City",
    "districtId": "d-BHU",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Port cargo handling, container lashing, industrial maintenance, and heavy plant staffing."
  },
  {
    "id": "loc-raipur",
    "slug": "raipur",
    "name": "Raipur",
    "state": "Chhattisgarh",
    "region": "Chhattisgarh Capital Region",
    "districtId": "d-BHU",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Urla and Bhanpuri industrial zones and residential maintenance."
  },
  {
    "id": "loc-guwahati",
    "slug": "guwahati",
    "name": "Guwahati",
    "state": "Assam",
    "region": "Northeast Commercial Capital",
    "districtId": "d-GUW",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tea trading, FMCG distribution, transshipment loading, and urban home services across GS Road and Dispur."
  },
  {
    "id": "loc-kochi",
    "slug": "kochi",
    "name": "Kochi",
    "state": "Kerala",
    "region": "Ernakulam Commercial Capital",
    "districtId": "d-CHN",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Marine engineering, port logistics, InfoPark IT corridor, and high-demand home services."
  },
  {
    "id": "loc-rajiv-chowk",
    "slug": "rajiv-chowk",
    "name": "Rajiv Chowk Metro",
    "state": "Delhi",
    "region": "Central Delhi Yellow & Blue Line Interchange",
    "districtId": "d-DEL",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Delhi Metro Yellow and Blue Line interchange serving Connaught Place, Janpath, Barakhamba, and central commercial districts."
  },
  {
    "id": "loc-kashmere-gate",
    "slug": "kashmere-gate",
    "name": "Kashmere Gate Metro",
    "state": "Delhi",
    "region": "North Delhi Triple Metro & ISBT Interchange",
    "districtId": "d-DEL",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Triple metro interchange connecting Old Delhi, ISBT bus terminals, and wholesale markets."
  },
  {
    "id": "loc-huda-city-centre",
    "slug": "huda-city-centre",
    "name": "HUDA City Centre Metro",
    "state": "Haryana",
    "region": "Gurugram Cyber City & Millennium City Centre",
    "districtId": "d-GUR",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Key terminus for Golf Course Road, Cyber City, and South NCR corporate logistics."
  },
  {
    "id": "loc-majestic",
    "slug": "majestic",
    "name": "Majestic Kempegowda Metro",
    "state": "Karnataka",
    "region": "Bengaluru Central Purple & Green Line Interchange",
    "districtId": "d-BLR",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Primary transit node connecting Chickpet wholesale mandi, railway parcel offices, and central Bengaluru businesses."
  },
  {
    "id": "loc-indiranagar",
    "slug": "indiranagar",
    "name": "Indiranagar Metro",
    "state": "Karnataka",
    "region": "East Bengaluru Purple Line Corridor",
    "districtId": "d-BLR",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Bustling retail, hospitality, and tech residential neighborhood with non-stop demand for doorstep electricians, plumbers, cleaners, and delivery."
  },
  {
    "id": "loc-whitefield",
    "slug": "whitefield",
    "name": "Whitefield Metro",
    "state": "Karnataka",
    "region": "Bengaluru Tech Park & Export Promotion Corridor",
    "districtId": "d-BLR",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Large gated communities, tech campus facilities, packers and movers, and residential home maintenance."
  },
  {
    "id": "loc-dadar",
    "slug": "dadar",
    "name": "Dadar Station Metro",
    "state": "Maharashtra",
    "region": "Mumbai Central & Western Railway Interchange",
    "districtId": "d-MUM",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Massive commuter interchange with high demand for loaders, porters, electricians, carpenters, and rapid parcel transfers."
  },
  {
    "id": "loc-andheri",
    "slug": "andheri",
    "name": "Andheri Metro",
    "state": "Maharashtra",
    "region": "Western Suburbs Metro Line 1 & Railway Hub",
    "districtId": "d-MUM",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Commercial office parks, film and media studios, dense residential buildings, and MIDC industrial units."
  },
  {
    "id": "loc-ghatkopar",
    "slug": "ghatkopar",
    "name": "Ghatkopar Metro",
    "state": "Maharashtra",
    "region": "Eastern Suburbs Metro Line 1 Terminus",
    "districtId": "d-MUM",
    "minShiftRate": 300,
    "indexabilityStatus": "eligible",
    "context": "Dense trading hubs, residential housing societies, and industrial transit routes."
  },
  {
    "id": "loc-esplanade",
    "slug": "esplanade",
    "name": "Esplanade Metro",
    "state": "West Bengal",
    "region": "Central Kolkata Blue & Green Line Underwater Metro Interchange",
    "districtId": "d-KOL",
    "minShiftRate": 275,
    "indexabilityStatus": "eligible",
    "context": "Historic commercial shopping core (New Market, Chandni Chowk electronics mandi) and state government administrative zone."
  },
  {
    "id": "loc-dum-dum",
    "slug": "dum-dum",
    "name": "Dum Dum Metro",
    "state": "West Bengal",
    "region": "North Kolkata Blue Line & Suburban Railway Interchange",
    "districtId": "d-N24P",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dense suburban commuter zone with huge demand for home technicians, packers and movers, and parcel dispatch."
  },
  {
    "id": "loc-port-blair",
    "slug": "port-blair",
    "name": "Port Blair",
    "state": "Andaman and Nicobar Islands",
    "region": "Port Blair District",
    "districtId": "d-port-blair",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Port Blair is an active urban economic center in Andaman and Nicobar Islands with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sri-city",
    "slug": "sri-city",
    "name": "Sri City",
    "state": "Andhra Pradesh",
    "region": "Sri City District",
    "districtId": "d-sri-city",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sri City is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-guntur",
    "slug": "guntur",
    "name": "Guntur",
    "state": "Andhra Pradesh",
    "region": "Guntur District",
    "districtId": "d-guntur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Guntur is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-warangal",
    "slug": "warangal",
    "name": "Warangal",
    "state": "Andhra Pradesh",
    "region": "Warangal District",
    "districtId": "d-warangal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Warangal is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nellore",
    "slug": "nellore",
    "name": "Nellore",
    "state": "Andhra Pradesh",
    "region": "Nellore District",
    "districtId": "d-nellore",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nellore is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kurnool",
    "slug": "kurnool",
    "name": "Kurnool",
    "state": "Andhra Pradesh",
    "region": "Kurnool District",
    "districtId": "d-kurnool",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kurnool is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kadapa",
    "slug": "kadapa",
    "name": "Kadapa",
    "state": "Andhra Pradesh",
    "region": "Kadapa District",
    "districtId": "d-kadapa",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kadapa is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rajahmundry",
    "slug": "rajahmundry",
    "name": "Rajahmundry",
    "state": "Andhra Pradesh",
    "region": "Rajahmundry District",
    "districtId": "d-rajahmundry",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rajahmundry is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kakinada",
    "slug": "kakinada",
    "name": "Kakinada",
    "state": "Andhra Pradesh",
    "region": "Kakinada District",
    "districtId": "d-kakinada",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kakinada is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nizamabad",
    "slug": "nizamabad",
    "name": "Nizamabad",
    "state": "Andhra Pradesh",
    "region": "Nizamabad District",
    "districtId": "d-nizamabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nizamabad is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tirupati",
    "slug": "tirupati",
    "name": "Tirupati",
    "state": "Andhra Pradesh",
    "region": "Tirupati District",
    "districtId": "d-tirupati",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tirupati is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-karimnagar",
    "slug": "karimnagar",
    "name": "Karimnagar",
    "state": "Andhra Pradesh",
    "region": "Karimnagar District",
    "districtId": "d-karimnagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Karimnagar is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-anantapur",
    "slug": "anantapur",
    "name": "Anantapur",
    "state": "Andhra Pradesh",
    "region": "Anantapur District",
    "districtId": "d-anantapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Anantapur is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ramagundam",
    "slug": "ramagundam",
    "name": "Ramagundam",
    "state": "Andhra Pradesh",
    "region": "Ramagundam District",
    "districtId": "d-ramagundam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ramagundam is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-vizianagaram",
    "slug": "vizianagaram",
    "name": "Vizianagaram",
    "state": "Andhra Pradesh",
    "region": "Vizianagaram District",
    "districtId": "d-vizianagaram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Vizianagaram is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-secunderabad",
    "slug": "secunderabad",
    "name": "Secunderabad",
    "state": "Andhra Pradesh",
    "region": "Secunderabad District",
    "districtId": "d-secunderabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Secunderabad is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ongole",
    "slug": "ongole",
    "name": "Ongole",
    "state": "Andhra Pradesh",
    "region": "Ongole District",
    "districtId": "d-ongole",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ongole is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-eluru",
    "slug": "eluru",
    "name": "Eluru",
    "state": "Andhra Pradesh",
    "region": "Eluru District",
    "districtId": "d-eluru",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Eluru is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nandyal",
    "slug": "nandyal",
    "name": "Nandyal",
    "state": "Andhra Pradesh",
    "region": "Nandyal District",
    "districtId": "d-nandyal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nandyal is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-khammam",
    "slug": "khammam",
    "name": "Khammam",
    "state": "Andhra Pradesh",
    "region": "Khammam District",
    "districtId": "d-khammam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Khammam is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-machilipatnam",
    "slug": "machilipatnam",
    "name": "Machilipatnam",
    "state": "Andhra Pradesh",
    "region": "Machilipatnam District",
    "districtId": "d-machilipatnam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Machilipatnam is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-adoni",
    "slug": "adoni",
    "name": "Adoni",
    "state": "Andhra Pradesh",
    "region": "Adoni District",
    "districtId": "d-adoni",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Adoni is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tenali",
    "slug": "tenali",
    "name": "Tenali",
    "state": "Andhra Pradesh",
    "region": "Tenali District",
    "districtId": "d-tenali",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tenali is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-proddatur",
    "slug": "proddatur",
    "name": "Proddatur",
    "state": "Andhra Pradesh",
    "region": "Proddatur District",
    "districtId": "d-proddatur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Proddatur is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mahbubnagar",
    "slug": "mahbubnagar",
    "name": "Mahbubnagar",
    "state": "Andhra Pradesh",
    "region": "Mahbubnagar District",
    "districtId": "d-mahbubnagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mahbubnagar is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chittoor",
    "slug": "chittoor",
    "name": "Chittoor",
    "state": "Andhra Pradesh",
    "region": "Chittoor District",
    "districtId": "d-chittoor",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chittoor is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hindupur",
    "slug": "hindupur",
    "name": "Hindupur",
    "state": "Andhra Pradesh",
    "region": "Hindupur District",
    "districtId": "d-hindupur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hindupur is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhimavaram",
    "slug": "bhimavaram",
    "name": "Bhimavaram",
    "state": "Andhra Pradesh",
    "region": "Bhimavaram District",
    "districtId": "d-bhimavaram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhimavaram is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-madanapalle",
    "slug": "madanapalle",
    "name": "Madanapalle",
    "state": "Andhra Pradesh",
    "region": "Madanapalle District",
    "districtId": "d-madanapalle",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Madanapalle is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nalgonda",
    "slug": "nalgonda",
    "name": "Nalgonda",
    "state": "Andhra Pradesh",
    "region": "Nalgonda District",
    "districtId": "d-nalgonda",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nalgonda is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-guntakal",
    "slug": "guntakal",
    "name": "Guntakal",
    "state": "Andhra Pradesh",
    "region": "Guntakal District",
    "districtId": "d-guntakal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Guntakal is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-srikakulam",
    "slug": "srikakulam",
    "name": "Srikakulam",
    "state": "Andhra Pradesh",
    "region": "Srikakulam District",
    "districtId": "d-srikakulam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Srikakulam is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dharmavaram",
    "slug": "dharmavaram",
    "name": "Dharmavaram",
    "state": "Andhra Pradesh",
    "region": "Dharmavaram District",
    "districtId": "d-dharmavaram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dharmavaram is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gudivada",
    "slug": "gudivada",
    "name": "Gudivada",
    "state": "Andhra Pradesh",
    "region": "Gudivada District",
    "districtId": "d-gudivada",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gudivada is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-adilabad",
    "slug": "adilabad",
    "name": "Adilabad",
    "state": "Andhra Pradesh",
    "region": "Adilabad District",
    "districtId": "d-adilabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Adilabad is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-narasaraopet",
    "slug": "narasaraopet",
    "name": "Narasaraopet",
    "state": "Andhra Pradesh",
    "region": "Narasaraopet District",
    "districtId": "d-narasaraopet",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Narasaraopet is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tadpatri",
    "slug": "tadpatri",
    "name": "Tadpatri",
    "state": "Andhra Pradesh",
    "region": "Tadpatri District",
    "districtId": "d-tadpatri",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tadpatri is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-suryapet",
    "slug": "suryapet",
    "name": "Suryapet",
    "state": "Andhra Pradesh",
    "region": "Suryapet District",
    "districtId": "d-suryapet",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Suryapet is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tadepalligudem",
    "slug": "tadepalligudem",
    "name": "Tadepalligudem",
    "state": "Andhra Pradesh",
    "region": "Tadepalligudem District",
    "districtId": "d-tadepalligudem",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tadepalligudem is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-miryalaguda",
    "slug": "miryalaguda",
    "name": "Miryalaguda",
    "state": "Andhra Pradesh",
    "region": "Miryalaguda District",
    "districtId": "d-miryalaguda",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Miryalaguda is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chilakaluripet",
    "slug": "chilakaluripet",
    "name": "Chilakaluripet",
    "state": "Andhra Pradesh",
    "region": "Chilakaluripet District",
    "districtId": "d-chilakaluripet",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chilakaluripet is an active urban economic center in Andhra Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-silchar",
    "slug": "silchar",
    "name": "Silchar",
    "state": "Assam",
    "region": "Silchar District",
    "districtId": "d-silchar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Silchar is an active urban economic center in Assam with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dibrugarh",
    "slug": "dibrugarh",
    "name": "Dibrugarh",
    "state": "Assam",
    "region": "Dibrugarh District",
    "districtId": "d-dibrugarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dibrugarh is an active urban economic center in Assam with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nagaon",
    "slug": "nagaon",
    "name": "Nagaon",
    "state": "Assam",
    "region": "Nagaon District",
    "districtId": "d-nagaon",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nagaon is an active urban economic center in Assam with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hajipur",
    "slug": "hajipur",
    "name": "Hajipur",
    "state": "Bihar",
    "region": "Hajipur District",
    "districtId": "d-hajipur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hajipur is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-raxaul",
    "slug": "raxaul",
    "name": "Raxaul",
    "state": "Bihar",
    "region": "Raxaul District",
    "districtId": "d-raxaul",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Raxaul is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gaya",
    "slug": "gaya",
    "name": "Gaya",
    "state": "Bihar",
    "region": "Gaya District",
    "districtId": "d-gaya",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gaya is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhagalpur",
    "slug": "bhagalpur",
    "name": "Bhagalpur",
    "state": "Bihar",
    "region": "Bhagalpur District",
    "districtId": "d-bhagalpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhagalpur is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-muzaffarpur",
    "slug": "muzaffarpur",
    "name": "Muzaffarpur",
    "state": "Bihar",
    "region": "Muzaffarpur District",
    "districtId": "d-muzaffarpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Muzaffarpur is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-biharsharif",
    "slug": "biharsharif",
    "name": "Biharsharif",
    "state": "Bihar",
    "region": "Biharsharif District",
    "districtId": "d-biharsharif",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Biharsharif is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-darbhanga",
    "slug": "darbhanga",
    "name": "Darbhanga",
    "state": "Bihar",
    "region": "Darbhanga District",
    "districtId": "d-darbhanga",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Darbhanga is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-purnia",
    "slug": "purnia",
    "name": "Purnia",
    "state": "Bihar",
    "region": "Purnia District",
    "districtId": "d-purnia",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Purnia is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-arrah",
    "slug": "arrah",
    "name": "Arrah",
    "state": "Bihar",
    "region": "Arrah District",
    "districtId": "d-arrah",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Arrah is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-begusarai",
    "slug": "begusarai",
    "name": "Begusarai",
    "state": "Bihar",
    "region": "Begusarai District",
    "districtId": "d-begusarai",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Begusarai is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-katihar",
    "slug": "katihar",
    "name": "Katihar",
    "state": "Bihar",
    "region": "Katihar District",
    "districtId": "d-katihar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Katihar is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-munger",
    "slug": "munger",
    "name": "Munger",
    "state": "Bihar",
    "region": "Munger District",
    "districtId": "d-munger",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Munger is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chapra",
    "slug": "chapra",
    "name": "Chapra",
    "state": "Bihar",
    "region": "Chapra District",
    "districtId": "d-chapra",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chapra is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dinapur-nizamat",
    "slug": "dinapur-nizamat",
    "name": "Dinapur Nizamat",
    "state": "Bihar",
    "region": "Dinapur Nizamat District",
    "districtId": "d-dinapur-nizamat",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dinapur Nizamat is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-saharsa",
    "slug": "saharsa",
    "name": "Saharsa",
    "state": "Bihar",
    "region": "Saharsa District",
    "districtId": "d-saharsa",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Saharsa is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sasaram",
    "slug": "sasaram",
    "name": "Sasaram",
    "state": "Bihar",
    "region": "Sasaram District",
    "districtId": "d-sasaram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sasaram is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dehri",
    "slug": "dehri",
    "name": "Dehri",
    "state": "Bihar",
    "region": "Dehri District",
    "districtId": "d-dehri",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dehri is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-siwan",
    "slug": "siwan",
    "name": "Siwan",
    "state": "Bihar",
    "region": "Siwan District",
    "districtId": "d-siwan",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Siwan is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bettiah",
    "slug": "bettiah",
    "name": "Bettiah",
    "state": "Bihar",
    "region": "Bettiah District",
    "districtId": "d-bettiah",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bettiah is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-motihari",
    "slug": "motihari",
    "name": "Motihari",
    "state": "Bihar",
    "region": "Motihari District",
    "districtId": "d-motihari",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Motihari is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bagaha",
    "slug": "bagaha",
    "name": "Bagaha",
    "state": "Bihar",
    "region": "Bagaha District",
    "districtId": "d-bagaha",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bagaha is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kishanganj",
    "slug": "kishanganj",
    "name": "Kishanganj",
    "state": "Bihar",
    "region": "Kishanganj District",
    "districtId": "d-kishanganj",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kishanganj is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jamalpur",
    "slug": "jamalpur",
    "name": "Jamalpur",
    "state": "Bihar",
    "region": "Jamalpur District",
    "districtId": "d-jamalpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jamalpur is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jehanabad",
    "slug": "jehanabad",
    "name": "Jehanabad",
    "state": "Bihar",
    "region": "Jehanabad District",
    "districtId": "d-jehanabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jehanabad is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-buxar",
    "slug": "buxar",
    "name": "Buxar",
    "state": "Bihar",
    "region": "Buxar District",
    "districtId": "d-buxar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Buxar is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-aurangabad-bihar",
    "slug": "aurangabad-bihar",
    "name": "Aurangabad",
    "state": "Bihar",
    "region": "Aurangabad District",
    "districtId": "d-aurangabad-bihar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Aurangabad is an active urban economic center in Bihar with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chandigarh",
    "slug": "chandigarh",
    "name": "Chandigarh",
    "state": "Chandigarh",
    "region": "Chandigarh District",
    "districtId": "d-chandigarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chandigarh is an active urban economic center in Chandigarh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhilai-nagar",
    "slug": "bhilai-nagar",
    "name": "Bhilai Nagar",
    "state": "Chhattisgarh",
    "region": "Bhilai Nagar District",
    "districtId": "d-bhilai-nagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhilai Nagar is an active urban economic center in Chhattisgarh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-korba",
    "slug": "korba",
    "name": "Korba",
    "state": "Chhattisgarh",
    "region": "Korba District",
    "districtId": "d-korba",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Korba is an active urban economic center in Chhattisgarh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bilaspur",
    "slug": "bilaspur",
    "name": "Bilaspur",
    "state": "Chhattisgarh",
    "region": "Bilaspur District",
    "districtId": "d-bilaspur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bilaspur is an active urban economic center in Chhattisgarh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-durg",
    "slug": "durg",
    "name": "Durg",
    "state": "Chhattisgarh",
    "region": "Durg District",
    "districtId": "d-durg",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Durg is an active urban economic center in Chhattisgarh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rajnandgaon",
    "slug": "rajnandgaon",
    "name": "Rajnandgaon",
    "state": "Chhattisgarh",
    "region": "Rajnandgaon District",
    "districtId": "d-rajnandgaon",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rajnandgaon is an active urban economic center in Chhattisgarh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-raigarh",
    "slug": "raigarh",
    "name": "Raigarh",
    "state": "Chhattisgarh",
    "region": "Raigarh District",
    "districtId": "d-raigarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Raigarh is an active urban economic center in Chhattisgarh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jagdalpur",
    "slug": "jagdalpur",
    "name": "Jagdalpur",
    "state": "Chhattisgarh",
    "region": "Jagdalpur District",
    "districtId": "d-jagdalpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jagdalpur is an active urban economic center in Chhattisgarh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ambikapur",
    "slug": "ambikapur",
    "name": "Ambikapur",
    "state": "Chhattisgarh",
    "region": "Ambikapur District",
    "districtId": "d-ambikapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ambikapur is an active urban economic center in Chhattisgarh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kirari-suleman-nagar",
    "slug": "kirari-suleman-nagar",
    "name": "Kirari Suleman Nagar",
    "state": "Delhi",
    "region": "Kirari Suleman Nagar District",
    "districtId": "d-kirari-suleman-nagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kirari Suleman Nagar is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ndmc",
    "slug": "ndmc",
    "name": "NDMC",
    "state": "Delhi",
    "region": "NDMC District",
    "districtId": "d-ndmc",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "NDMC is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-karawal-nagar",
    "slug": "karawal-nagar",
    "name": "Karawal Nagar",
    "state": "Delhi",
    "region": "Karawal Nagar District",
    "districtId": "d-karawal-nagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Karawal Nagar is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nangloi-jat",
    "slug": "nangloi-jat",
    "name": "Nangloi Jat",
    "state": "Delhi",
    "region": "Nangloi Jat District",
    "districtId": "d-nangloi-jat",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nangloi Jat is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhalswa-jahangir-pur",
    "slug": "bhalswa-jahangir-pur",
    "name": "Bhalswa Jahangir Pur",
    "state": "Delhi",
    "region": "Bhalswa Jahangir Pur District",
    "districtId": "d-bhalswa-jahangir-pur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhalswa Jahangir Pur is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sultan-pur-majra",
    "slug": "sultan-pur-majra",
    "name": "Sultan Pur Majra",
    "state": "Delhi",
    "region": "Sultan Pur Majra District",
    "districtId": "d-sultan-pur-majra",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sultan Pur Majra is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hastsal",
    "slug": "hastsal",
    "name": "Hastsal",
    "state": "Delhi",
    "region": "Hastsal District",
    "districtId": "d-hastsal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hastsal is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-deoli",
    "slug": "deoli",
    "name": "Deoli",
    "state": "Delhi",
    "region": "Deoli District",
    "districtId": "d-deoli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Deoli is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dallo-pura",
    "slug": "dallo-pura",
    "name": "Dallo Pura",
    "state": "Delhi",
    "region": "Dallo Pura District",
    "districtId": "d-dallo-pura",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dallo Pura is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-burari",
    "slug": "burari",
    "name": "Burari",
    "state": "Delhi",
    "region": "Burari District",
    "districtId": "d-burari",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Burari is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mustafabad",
    "slug": "mustafabad",
    "name": "Mustafabad",
    "state": "Delhi",
    "region": "Mustafabad District",
    "districtId": "d-mustafabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mustafabad is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gokal-pur",
    "slug": "gokal-pur",
    "name": "Gokal Pur",
    "state": "Delhi",
    "region": "Gokal Pur District",
    "districtId": "d-gokal-pur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gokal Pur is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mandoli",
    "slug": "mandoli",
    "name": "Mandoli",
    "state": "Delhi",
    "region": "Mandoli District",
    "districtId": "d-mandoli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mandoli is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-delhi-cantonment",
    "slug": "delhi-cantonment",
    "name": "Delhi Cantonment",
    "state": "Delhi",
    "region": "Delhi Cantonment District",
    "districtId": "d-delhi-cantonment",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Delhi Cantonment is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bharuch",
    "slug": "bharuch",
    "name": "Bharuch",
    "state": "Gujarat",
    "region": "Bharuch District",
    "districtId": "d-bharuch",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bharuch is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ankleshwar",
    "slug": "ankleshwar",
    "name": "Ankleshwar",
    "state": "Gujarat",
    "region": "Ankleshwar District",
    "districtId": "d-ankleshwar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ankleshwar is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-vapi",
    "slug": "vapi",
    "name": "Vapi",
    "state": "Gujarat",
    "region": "Vapi District",
    "districtId": "d-vapi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Vapi is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gandhidham",
    "slug": "gandhidham",
    "name": "Gandhidham",
    "state": "Gujarat",
    "region": "Gandhidham District",
    "districtId": "d-gandhidham",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gandhidham is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mundra",
    "slug": "mundra",
    "name": "Mundra",
    "state": "Gujarat",
    "region": "Mundra District",
    "districtId": "d-mundra",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mundra is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rajkot",
    "slug": "rajkot",
    "name": "Rajkot",
    "state": "Gujarat",
    "region": "Rajkot District",
    "districtId": "d-rajkot",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rajkot is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhavnagar",
    "slug": "bhavnagar",
    "name": "Bhavnagar",
    "state": "Gujarat",
    "region": "Bhavnagar District",
    "districtId": "d-bhavnagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhavnagar is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jamnagar",
    "slug": "jamnagar",
    "name": "Jamnagar",
    "state": "Gujarat",
    "region": "Jamnagar District",
    "districtId": "d-jamnagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jamnagar is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-junagadh",
    "slug": "junagadh",
    "name": "Junagadh",
    "state": "Gujarat",
    "region": "Junagadh District",
    "districtId": "d-junagadh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Junagadh is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nadiad",
    "slug": "nadiad",
    "name": "Nadiad",
    "state": "Gujarat",
    "region": "Nadiad District",
    "districtId": "d-nadiad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nadiad is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gandhinagar",
    "slug": "gandhinagar",
    "name": "Gandhinagar",
    "state": "Gujarat",
    "region": "Gandhinagar District",
    "districtId": "d-gandhinagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gandhinagar is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-anand",
    "slug": "anand",
    "name": "Anand",
    "state": "Gujarat",
    "region": "Anand District",
    "districtId": "d-anand",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Anand is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-morvi",
    "slug": "morvi",
    "name": "Morvi",
    "state": "Gujarat",
    "region": "Morvi District",
    "districtId": "d-morvi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Morvi is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mahesana",
    "slug": "mahesana",
    "name": "Mahesana",
    "state": "Gujarat",
    "region": "Mahesana District",
    "districtId": "d-mahesana",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mahesana is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-surendranagar-dudhrej",
    "slug": "surendranagar-dudhrej",
    "name": "Surendranagar Dudhrej",
    "state": "Gujarat",
    "region": "Surendranagar Dudhrej District",
    "districtId": "d-surendranagar-dudhrej",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Surendranagar Dudhrej is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-navsari",
    "slug": "navsari",
    "name": "Navsari",
    "state": "Gujarat",
    "region": "Navsari District",
    "districtId": "d-navsari",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Navsari is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-veraval",
    "slug": "veraval",
    "name": "Veraval",
    "state": "Gujarat",
    "region": "Veraval District",
    "districtId": "d-veraval",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Veraval is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-porbandar",
    "slug": "porbandar",
    "name": "Porbandar",
    "state": "Gujarat",
    "region": "Porbandar District",
    "districtId": "d-porbandar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Porbandar is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-godhra",
    "slug": "godhra",
    "name": "Godhra",
    "state": "Gujarat",
    "region": "Godhra District",
    "districtId": "d-godhra",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Godhra is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhuj",
    "slug": "bhuj",
    "name": "Bhuj",
    "state": "Gujarat",
    "region": "Bhuj District",
    "districtId": "d-bhuj",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhuj is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-botad",
    "slug": "botad",
    "name": "Botad",
    "state": "Gujarat",
    "region": "Botad District",
    "districtId": "d-botad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Botad is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-patan",
    "slug": "patan",
    "name": "Patan",
    "state": "Gujarat",
    "region": "Patan District",
    "districtId": "d-patan",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Patan is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-palanpur",
    "slug": "palanpur",
    "name": "Palanpur",
    "state": "Gujarat",
    "region": "Palanpur District",
    "districtId": "d-palanpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Palanpur is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jetpur-navagadh",
    "slug": "jetpur-navagadh",
    "name": "Jetpur Navagadh",
    "state": "Gujarat",
    "region": "Jetpur Navagadh District",
    "districtId": "d-jetpur-navagadh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jetpur Navagadh is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-valsad",
    "slug": "valsad",
    "name": "Valsad",
    "state": "Gujarat",
    "region": "Valsad District",
    "districtId": "d-valsad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Valsad is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kalol",
    "slug": "kalol",
    "name": "Kalol",
    "state": "Gujarat",
    "region": "Kalol District",
    "districtId": "d-kalol",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kalol is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gondal",
    "slug": "gondal",
    "name": "Gondal",
    "state": "Gujarat",
    "region": "Gondal District",
    "districtId": "d-gondal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gondal is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-deesa",
    "slug": "deesa",
    "name": "Deesa",
    "state": "Gujarat",
    "region": "Deesa District",
    "districtId": "d-deesa",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Deesa is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-amreli",
    "slug": "amreli",
    "name": "Amreli",
    "state": "Gujarat",
    "region": "Amreli District",
    "districtId": "d-amreli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Amreli is an active urban economic center in Gujarat with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rohtak",
    "slug": "rohtak",
    "name": "Rohtak",
    "state": "Haryana",
    "region": "Rohtak District",
    "districtId": "d-rohtak",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rohtak is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hisar",
    "slug": "hisar",
    "name": "Hisar",
    "state": "Haryana",
    "region": "Hisar District",
    "districtId": "d-hisar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hisar is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-panipat",
    "slug": "panipat",
    "name": "Panipat",
    "state": "Haryana",
    "region": "Panipat District",
    "districtId": "d-panipat",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Panipat is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-karnal",
    "slug": "karnal",
    "name": "Karnal",
    "state": "Haryana",
    "region": "Karnal District",
    "districtId": "d-karnal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Karnal is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sonipat",
    "slug": "sonipat",
    "name": "Sonipat",
    "state": "Haryana",
    "region": "Sonipat District",
    "districtId": "d-sonipat",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sonipat is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-yamunanagar",
    "slug": "yamunanagar",
    "name": "Yamunanagar",
    "state": "Haryana",
    "region": "Yamunanagar District",
    "districtId": "d-yamunanagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Yamunanagar is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-panchkula",
    "slug": "panchkula",
    "name": "Panchkula",
    "state": "Haryana",
    "region": "Panchkula District",
    "districtId": "d-panchkula",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Panchkula is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhiwani",
    "slug": "bhiwani",
    "name": "Bhiwani",
    "state": "Haryana",
    "region": "Bhiwani District",
    "districtId": "d-bhiwani",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhiwani is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ambala",
    "slug": "ambala",
    "name": "Ambala",
    "state": "Haryana",
    "region": "Ambala District",
    "districtId": "d-ambala",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ambala is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sirsa",
    "slug": "sirsa",
    "name": "Sirsa",
    "state": "Haryana",
    "region": "Sirsa District",
    "districtId": "d-sirsa",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sirsa is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bahadurgarh",
    "slug": "bahadurgarh",
    "name": "Bahadurgarh",
    "state": "Haryana",
    "region": "Bahadurgarh District",
    "districtId": "d-bahadurgarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bahadurgarh is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jind",
    "slug": "jind",
    "name": "Jind",
    "state": "Haryana",
    "region": "Jind District",
    "districtId": "d-jind",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jind is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-thanesar",
    "slug": "thanesar",
    "name": "Thanesar",
    "state": "Haryana",
    "region": "Thanesar District",
    "districtId": "d-thanesar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Thanesar is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kaithal",
    "slug": "kaithal",
    "name": "Kaithal",
    "state": "Haryana",
    "region": "Kaithal District",
    "districtId": "d-kaithal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kaithal is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rewari",
    "slug": "rewari",
    "name": "Rewari",
    "state": "Haryana",
    "region": "Rewari District",
    "districtId": "d-rewari",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rewari is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-palwal",
    "slug": "palwal",
    "name": "Palwal",
    "state": "Haryana",
    "region": "Palwal District",
    "districtId": "d-palwal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Palwal is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jagadhri",
    "slug": "jagadhri",
    "name": "Jagadhri",
    "state": "Haryana",
    "region": "Jagadhri District",
    "districtId": "d-jagadhri",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jagadhri is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ambala-sadar",
    "slug": "ambala-sadar",
    "name": "Ambala Sadar",
    "state": "Haryana",
    "region": "Ambala Sadar District",
    "districtId": "d-ambala-sadar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ambala Sadar is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-shimla",
    "slug": "shimla",
    "name": "Shimla",
    "state": "Himachal Pradesh",
    "region": "Shimla District",
    "districtId": "d-shimla",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Shimla is an active urban economic center in Himachal Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-srinagar",
    "slug": "srinagar",
    "name": "Srinagar",
    "state": "Jammu and Kashmir",
    "region": "Srinagar District",
    "districtId": "d-srinagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Srinagar is an active urban economic center in Jammu and Kashmir with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jammu",
    "slug": "jammu",
    "name": "Jammu",
    "state": "Jammu and Kashmir",
    "region": "Jammu District",
    "districtId": "d-jammu",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jammu is an active urban economic center in Jammu and Kashmir with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-anantnag",
    "slug": "anantnag",
    "name": "Anantnag",
    "state": "Jammu and Kashmir",
    "region": "Anantnag District",
    "districtId": "d-anantnag",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Anantnag is an active urban economic center in Jammu and Kashmir with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bokaro-steel",
    "slug": "bokaro-steel",
    "name": "Bokaro Steel",
    "state": "Jharkhand",
    "region": "Bokaro Steel District",
    "districtId": "d-bokaro-steel",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bokaro Steel is an active urban economic center in Jharkhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mango",
    "slug": "mango",
    "name": "Mango",
    "state": "Jharkhand",
    "region": "Mango District",
    "districtId": "d-mango",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mango is an active urban economic center in Jharkhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-deoghar",
    "slug": "deoghar",
    "name": "Deoghar",
    "state": "Jharkhand",
    "region": "Deoghar District",
    "districtId": "d-deoghar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Deoghar is an active urban economic center in Jharkhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-adityapur",
    "slug": "adityapur",
    "name": "Adityapur",
    "state": "Jharkhand",
    "region": "Adityapur District",
    "districtId": "d-adityapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Adityapur is an active urban economic center in Jharkhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hazaribag",
    "slug": "hazaribag",
    "name": "Hazaribag",
    "state": "Jharkhand",
    "region": "Hazaribag District",
    "districtId": "d-hazaribag",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hazaribag is an active urban economic center in Jharkhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chas",
    "slug": "chas",
    "name": "Chas",
    "state": "Jharkhand",
    "region": "Chas District",
    "districtId": "d-chas",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chas is an active urban economic center in Jharkhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-giridih",
    "slug": "giridih",
    "name": "Giridih",
    "state": "Jharkhand",
    "region": "Giridih District",
    "districtId": "d-giridih",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Giridih is an active urban economic center in Jharkhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tumakuru",
    "slug": "tumakuru",
    "name": "Tumakuru",
    "state": "Karnataka",
    "region": "Tumakuru District",
    "districtId": "d-tumakuru",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tumakuru is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hubli-and-dharwad",
    "slug": "hubli-and-dharwad",
    "name": "Hubli and Dharwad",
    "state": "Karnataka",
    "region": "Hubli and Dharwad District",
    "districtId": "d-hubli-and-dharwad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hubli and Dharwad is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mysore",
    "slug": "mysore",
    "name": "Mysore",
    "state": "Karnataka",
    "region": "Mysore District",
    "districtId": "d-mysore",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mysore is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gulbarga",
    "slug": "gulbarga",
    "name": "Gulbarga",
    "state": "Karnataka",
    "region": "Gulbarga District",
    "districtId": "d-gulbarga",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gulbarga is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mangalore",
    "slug": "mangalore",
    "name": "Mangalore",
    "state": "Karnataka",
    "region": "Mangalore District",
    "districtId": "d-mangalore",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mangalore is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-belgaum",
    "slug": "belgaum",
    "name": "Belgaum",
    "state": "Karnataka",
    "region": "Belgaum District",
    "districtId": "d-belgaum",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Belgaum is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-davanagere",
    "slug": "davanagere",
    "name": "Davanagere",
    "state": "Karnataka",
    "region": "Davanagere District",
    "districtId": "d-davanagere",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Davanagere is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bellary",
    "slug": "bellary",
    "name": "Bellary",
    "state": "Karnataka",
    "region": "Bellary District",
    "districtId": "d-bellary",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bellary is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bijapur",
    "slug": "bijapur",
    "name": "Bijapur",
    "state": "Karnataka",
    "region": "Bijapur District",
    "districtId": "d-bijapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bijapur is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-shimoga",
    "slug": "shimoga",
    "name": "Shimoga",
    "state": "Karnataka",
    "region": "Shimoga District",
    "districtId": "d-shimoga",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Shimoga is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tumkur",
    "slug": "tumkur",
    "name": "Tumkur",
    "state": "Karnataka",
    "region": "Tumkur District",
    "districtId": "d-tumkur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tumkur is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-raichur",
    "slug": "raichur",
    "name": "Raichur",
    "state": "Karnataka",
    "region": "Raichur District",
    "districtId": "d-raichur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Raichur is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bidar",
    "slug": "bidar",
    "name": "Bidar",
    "state": "Karnataka",
    "region": "Bidar District",
    "districtId": "d-bidar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bidar is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hospet",
    "slug": "hospet",
    "name": "Hospet",
    "state": "Karnataka",
    "region": "Hospet District",
    "districtId": "d-hospet",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hospet is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gadag-and-betigeri",
    "slug": "gadag-and-betigeri",
    "name": "Gadag and Betigeri",
    "state": "Karnataka",
    "region": "Gadag and Betigeri District",
    "districtId": "d-gadag-and-betigeri",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gadag and Betigeri is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhadravati",
    "slug": "bhadravati",
    "name": "Bhadravati",
    "state": "Karnataka",
    "region": "Bhadravati District",
    "districtId": "d-bhadravati",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhadravati is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-robertson-pet",
    "slug": "robertson-pet",
    "name": "Robertson Pet",
    "state": "Karnataka",
    "region": "Robertson Pet District",
    "districtId": "d-robertson-pet",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Robertson Pet is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chitradurga",
    "slug": "chitradurga",
    "name": "Chitradurga",
    "state": "Karnataka",
    "region": "Chitradurga District",
    "districtId": "d-chitradurga",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chitradurga is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kolar",
    "slug": "kolar",
    "name": "Kolar",
    "state": "Karnataka",
    "region": "Kolar District",
    "districtId": "d-kolar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kolar is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mandya",
    "slug": "mandya",
    "name": "Mandya",
    "state": "Karnataka",
    "region": "Mandya District",
    "districtId": "d-mandya",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mandya is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hassan",
    "slug": "hassan",
    "name": "Hassan",
    "state": "Karnataka",
    "region": "Hassan District",
    "districtId": "d-hassan",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hassan is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-udupi",
    "slug": "udupi",
    "name": "Udupi",
    "state": "Karnataka",
    "region": "Udupi District",
    "districtId": "d-udupi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Udupi is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chikmagalur",
    "slug": "chikmagalur",
    "name": "Chikmagalur",
    "state": "Karnataka",
    "region": "Chikmagalur District",
    "districtId": "d-chikmagalur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chikmagalur is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bagalkot",
    "slug": "bagalkot",
    "name": "Bagalkot",
    "state": "Karnataka",
    "region": "Bagalkot District",
    "districtId": "d-bagalkot",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bagalkot is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ranibennur",
    "slug": "ranibennur",
    "name": "Ranibennur",
    "state": "Karnataka",
    "region": "Ranibennur District",
    "districtId": "d-ranibennur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ranibennur is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gangawati",
    "slug": "gangawati",
    "name": "Gangawati",
    "state": "Karnataka",
    "region": "Gangawati District",
    "districtId": "d-gangawati",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gangawati is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-thiruvananthapuram",
    "slug": "thiruvananthapuram",
    "name": "Thiruvananthapuram",
    "state": "Kerala",
    "region": "Thiruvananthapuram District",
    "districtId": "d-thiruvananthapuram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Thiruvananthapuram is an active urban economic center in Kerala with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kozhikode",
    "slug": "kozhikode",
    "name": "Kozhikode",
    "state": "Kerala",
    "region": "Kozhikode District",
    "districtId": "d-kozhikode",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kozhikode is an active urban economic center in Kerala with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kollam",
    "slug": "kollam",
    "name": "Kollam",
    "state": "Kerala",
    "region": "Kollam District",
    "districtId": "d-kollam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kollam is an active urban economic center in Kerala with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-thrissur",
    "slug": "thrissur",
    "name": "Thrissur",
    "state": "Kerala",
    "region": "Thrissur District",
    "districtId": "d-thrissur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Thrissur is an active urban economic center in Kerala with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-alappuzha",
    "slug": "alappuzha",
    "name": "Alappuzha",
    "state": "Kerala",
    "region": "Alappuzha District",
    "districtId": "d-alappuzha",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Alappuzha is an active urban economic center in Kerala with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-palakkad",
    "slug": "palakkad",
    "name": "Palakkad",
    "state": "Kerala",
    "region": "Palakkad District",
    "districtId": "d-palakkad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Palakkad is an active urban economic center in Kerala with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gwalior",
    "slug": "gwalior",
    "name": "Gwalior",
    "state": "Madhya Pradesh",
    "region": "Gwalior District",
    "districtId": "d-gwalior",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gwalior is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jabalpur",
    "slug": "jabalpur",
    "name": "Jabalpur",
    "state": "Madhya Pradesh",
    "region": "Jabalpur District",
    "districtId": "d-jabalpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jabalpur is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ujjain",
    "slug": "ujjain",
    "name": "Ujjain",
    "state": "Madhya Pradesh",
    "region": "Ujjain District",
    "districtId": "d-ujjain",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ujjain is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dewas",
    "slug": "dewas",
    "name": "Dewas",
    "state": "Madhya Pradesh",
    "region": "Dewas District",
    "districtId": "d-dewas",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dewas is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-satna",
    "slug": "satna",
    "name": "Satna",
    "state": "Madhya Pradesh",
    "region": "Satna District",
    "districtId": "d-satna",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Satna is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sagar",
    "slug": "sagar",
    "name": "Sagar",
    "state": "Madhya Pradesh",
    "region": "Sagar District",
    "districtId": "d-sagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sagar is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ratlam",
    "slug": "ratlam",
    "name": "Ratlam",
    "state": "Madhya Pradesh",
    "region": "Ratlam District",
    "districtId": "d-ratlam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ratlam is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rewa",
    "slug": "rewa",
    "name": "Rewa",
    "state": "Madhya Pradesh",
    "region": "Rewa District",
    "districtId": "d-rewa",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rewa is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-murwara",
    "slug": "murwara",
    "name": "Murwara",
    "state": "Madhya Pradesh",
    "region": "Murwara District",
    "districtId": "d-murwara",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Murwara is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-singrauli",
    "slug": "singrauli",
    "name": "Singrauli",
    "state": "Madhya Pradesh",
    "region": "Singrauli District",
    "districtId": "d-singrauli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Singrauli is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-burhanpur",
    "slug": "burhanpur",
    "name": "Burhanpur",
    "state": "Madhya Pradesh",
    "region": "Burhanpur District",
    "districtId": "d-burhanpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Burhanpur is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-khandwa",
    "slug": "khandwa",
    "name": "Khandwa",
    "state": "Madhya Pradesh",
    "region": "Khandwa District",
    "districtId": "d-khandwa",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Khandwa is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-morena",
    "slug": "morena",
    "name": "Morena",
    "state": "Madhya Pradesh",
    "region": "Morena District",
    "districtId": "d-morena",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Morena is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhind",
    "slug": "bhind",
    "name": "Bhind",
    "state": "Madhya Pradesh",
    "region": "Bhind District",
    "districtId": "d-bhind",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhind is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-guna",
    "slug": "guna",
    "name": "Guna",
    "state": "Madhya Pradesh",
    "region": "Guna District",
    "districtId": "d-guna",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Guna is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-shivpuri",
    "slug": "shivpuri",
    "name": "Shivpuri",
    "state": "Madhya Pradesh",
    "region": "Shivpuri District",
    "districtId": "d-shivpuri",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Shivpuri is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-vidisha",
    "slug": "vidisha",
    "name": "Vidisha",
    "state": "Madhya Pradesh",
    "region": "Vidisha District",
    "districtId": "d-vidisha",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Vidisha is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mandsaur",
    "slug": "mandsaur",
    "name": "Mandsaur",
    "state": "Madhya Pradesh",
    "region": "Mandsaur District",
    "districtId": "d-mandsaur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mandsaur is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chhindwara",
    "slug": "chhindwara",
    "name": "Chhindwara",
    "state": "Madhya Pradesh",
    "region": "Chhindwara District",
    "districtId": "d-chhindwara",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chhindwara is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chhattarpur",
    "slug": "chhattarpur",
    "name": "Chhattarpur",
    "state": "Madhya Pradesh",
    "region": "Chhattarpur District",
    "districtId": "d-chhattarpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chhattarpur is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-neemuch",
    "slug": "neemuch",
    "name": "Neemuch",
    "state": "Madhya Pradesh",
    "region": "Neemuch District",
    "districtId": "d-neemuch",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Neemuch is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-damoh",
    "slug": "damoh",
    "name": "Damoh",
    "state": "Madhya Pradesh",
    "region": "Damoh District",
    "districtId": "d-damoh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Damoh is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hoshangabad",
    "slug": "hoshangabad",
    "name": "Hoshangabad",
    "state": "Madhya Pradesh",
    "region": "Hoshangabad District",
    "districtId": "d-hoshangabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hoshangabad is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sehore",
    "slug": "sehore",
    "name": "Sehore",
    "state": "Madhya Pradesh",
    "region": "Sehore District",
    "districtId": "d-sehore",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sehore is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-khargone",
    "slug": "khargone",
    "name": "Khargone",
    "state": "Madhya Pradesh",
    "region": "Khargone District",
    "districtId": "d-khargone",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Khargone is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-betul",
    "slug": "betul",
    "name": "Betul",
    "state": "Madhya Pradesh",
    "region": "Betul District",
    "districtId": "d-betul",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Betul is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-seoni",
    "slug": "seoni",
    "name": "Seoni",
    "state": "Madhya Pradesh",
    "region": "Seoni District",
    "districtId": "d-seoni",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Seoni is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-datia",
    "slug": "datia",
    "name": "Datia",
    "state": "Madhya Pradesh",
    "region": "Datia District",
    "districtId": "d-datia",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Datia is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nagda",
    "slug": "nagda",
    "name": "Nagda",
    "state": "Madhya Pradesh",
    "region": "Nagda District",
    "districtId": "d-nagda",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nagda is an active urban economic center in Madhya Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jnpt",
    "slug": "jnpt",
    "name": "JNPT",
    "state": "Maharashtra",
    "region": "JNPT District",
    "districtId": "d-jnpt",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "JNPT is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-pimpri-chinchwad",
    "slug": "pimpri-chinchwad",
    "name": "Pimpri-Chinchwad",
    "state": "Maharashtra",
    "region": "Pimpri-Chinchwad District",
    "districtId": "d-pimpri-chinchwad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Pimpri-Chinchwad is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nashik",
    "slug": "nashik",
    "name": "Nashik",
    "state": "Maharashtra",
    "region": "Nashik District",
    "districtId": "d-nashik",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nashik is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kalyan-and-dombivali",
    "slug": "kalyan-and-dombivali",
    "name": "Kalyan and Dombivali",
    "state": "Maharashtra",
    "region": "Kalyan and Dombivali District",
    "districtId": "d-kalyan-and-dombivali",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kalyan and Dombivali is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-vasai-virar",
    "slug": "vasai-virar",
    "name": "Vasai Virar",
    "state": "Maharashtra",
    "region": "Vasai Virar District",
    "districtId": "d-vasai-virar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Vasai Virar is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-aurangabad",
    "slug": "aurangabad",
    "name": "Aurangabad",
    "state": "Maharashtra",
    "region": "Aurangabad District",
    "districtId": "d-aurangabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Aurangabad is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-solapur",
    "slug": "solapur",
    "name": "Solapur",
    "state": "Maharashtra",
    "region": "Solapur District",
    "districtId": "d-solapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Solapur is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mira-and-bhayander",
    "slug": "mira-and-bhayander",
    "name": "Mira and Bhayander",
    "state": "Maharashtra",
    "region": "Mira and Bhayander District",
    "districtId": "d-mira-and-bhayander",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mira and Bhayander is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-amravati",
    "slug": "amravati",
    "name": "Amravati",
    "state": "Maharashtra",
    "region": "Amravati District",
    "districtId": "d-amravati",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Amravati is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nanded-waghala",
    "slug": "nanded-waghala",
    "name": "Nanded Waghala",
    "state": "Maharashtra",
    "region": "Nanded Waghala District",
    "districtId": "d-nanded-waghala",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nanded Waghala is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kolapur",
    "slug": "kolapur",
    "name": "Kolapur",
    "state": "Maharashtra",
    "region": "Kolapur District",
    "districtId": "d-kolapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kolapur is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ulhasnagar",
    "slug": "ulhasnagar",
    "name": "Ulhasnagar",
    "state": "Maharashtra",
    "region": "Ulhasnagar District",
    "districtId": "d-ulhasnagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ulhasnagar is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sangli-miraj-kupwad",
    "slug": "sangli-miraj-kupwad",
    "name": "Sangli Miraj Kupwad",
    "state": "Maharashtra",
    "region": "Sangli Miraj Kupwad District",
    "districtId": "d-sangli-miraj-kupwad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sangli Miraj Kupwad is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-malegaon",
    "slug": "malegaon",
    "name": "Malegaon",
    "state": "Maharashtra",
    "region": "Malegaon District",
    "districtId": "d-malegaon",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Malegaon is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jalgaon",
    "slug": "jalgaon",
    "name": "Jalgaon",
    "state": "Maharashtra",
    "region": "Jalgaon District",
    "districtId": "d-jalgaon",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jalgaon is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-akola",
    "slug": "akola",
    "name": "Akola",
    "state": "Maharashtra",
    "region": "Akola District",
    "districtId": "d-akola",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Akola is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-latur",
    "slug": "latur",
    "name": "Latur",
    "state": "Maharashtra",
    "region": "Latur District",
    "districtId": "d-latur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Latur is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dhule",
    "slug": "dhule",
    "name": "Dhule",
    "state": "Maharashtra",
    "region": "Dhule District",
    "districtId": "d-dhule",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dhule is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ahmadnagar",
    "slug": "ahmadnagar",
    "name": "Ahmadnagar",
    "state": "Maharashtra",
    "region": "Ahmadnagar District",
    "districtId": "d-ahmadnagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ahmadnagar is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chandrapur",
    "slug": "chandrapur",
    "name": "Chandrapur",
    "state": "Maharashtra",
    "region": "Chandrapur District",
    "districtId": "d-chandrapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chandrapur is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-parbhani",
    "slug": "parbhani",
    "name": "Parbhani",
    "state": "Maharashtra",
    "region": "Parbhani District",
    "districtId": "d-parbhani",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Parbhani is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ichalkaranji",
    "slug": "ichalkaranji",
    "name": "Ichalkaranji",
    "state": "Maharashtra",
    "region": "Ichalkaranji District",
    "districtId": "d-ichalkaranji",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ichalkaranji is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jalna",
    "slug": "jalna",
    "name": "Jalna",
    "state": "Maharashtra",
    "region": "Jalna District",
    "districtId": "d-jalna",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jalna is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ambernath",
    "slug": "ambernath",
    "name": "Ambernath",
    "state": "Maharashtra",
    "region": "Ambernath District",
    "districtId": "d-ambernath",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ambernath is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-navi-mumbai-panvel-raigad",
    "slug": "navi-mumbai-panvel-raigad",
    "name": "Navi Mumbai Panvel Raigad",
    "state": "Maharashtra",
    "region": "Navi Mumbai Panvel Raigad District",
    "districtId": "d-navi-mumbai-panvel-raigad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Navi Mumbai Panvel Raigad is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhusawal",
    "slug": "bhusawal",
    "name": "Bhusawal",
    "state": "Maharashtra",
    "region": "Bhusawal District",
    "districtId": "d-bhusawal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhusawal is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-panvel",
    "slug": "panvel",
    "name": "Panvel",
    "state": "Maharashtra",
    "region": "Panvel District",
    "districtId": "d-panvel",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Panvel is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-badalapur",
    "slug": "badalapur",
    "name": "Badalapur",
    "state": "Maharashtra",
    "region": "Badalapur District",
    "districtId": "d-badalapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Badalapur is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bid",
    "slug": "bid",
    "name": "Bid",
    "state": "Maharashtra",
    "region": "Bid District",
    "districtId": "d-bid",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bid is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gondiya",
    "slug": "gondiya",
    "name": "Gondiya",
    "state": "Maharashtra",
    "region": "Gondiya District",
    "districtId": "d-gondiya",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gondiya is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-satara",
    "slug": "satara",
    "name": "Satara",
    "state": "Maharashtra",
    "region": "Satara District",
    "districtId": "d-satara",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Satara is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-barshi",
    "slug": "barshi",
    "name": "Barshi",
    "state": "Maharashtra",
    "region": "Barshi District",
    "districtId": "d-barshi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Barshi is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-yavatmal",
    "slug": "yavatmal",
    "name": "Yavatmal",
    "state": "Maharashtra",
    "region": "Yavatmal District",
    "districtId": "d-yavatmal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Yavatmal is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-achalpur",
    "slug": "achalpur",
    "name": "Achalpur",
    "state": "Maharashtra",
    "region": "Achalpur District",
    "districtId": "d-achalpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Achalpur is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-osmanabad",
    "slug": "osmanabad",
    "name": "Osmanabad",
    "state": "Maharashtra",
    "region": "Osmanabad District",
    "districtId": "d-osmanabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Osmanabad is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nandurbar",
    "slug": "nandurbar",
    "name": "Nandurbar",
    "state": "Maharashtra",
    "region": "Nandurbar District",
    "districtId": "d-nandurbar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nandurbar is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-wardha",
    "slug": "wardha",
    "name": "Wardha",
    "state": "Maharashtra",
    "region": "Wardha District",
    "districtId": "d-wardha",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Wardha is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-udgir",
    "slug": "udgir",
    "name": "Udgir",
    "state": "Maharashtra",
    "region": "Udgir District",
    "districtId": "d-udgir",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Udgir is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hinganghat",
    "slug": "hinganghat",
    "name": "Hinganghat",
    "state": "Maharashtra",
    "region": "Hinganghat District",
    "districtId": "d-hinganghat",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hinganghat is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-imphal",
    "slug": "imphal",
    "name": "Imphal",
    "state": "Manipur",
    "region": "Imphal District",
    "districtId": "d-imphal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Imphal is an active urban economic center in Manipur with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-shillong",
    "slug": "shillong",
    "name": "Shillong",
    "state": "Meghalaya",
    "region": "Shillong District",
    "districtId": "d-shillong",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Shillong is an active urban economic center in Meghalaya with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-aizawl",
    "slug": "aizawl",
    "name": "Aizawl",
    "state": "Mizoram",
    "region": "Aizawl District",
    "districtId": "d-aizawl",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Aizawl is an active urban economic center in Mizoram with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dimapur",
    "slug": "dimapur",
    "name": "Dimapur",
    "state": "Nagaland",
    "region": "Dimapur District",
    "districtId": "d-dimapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dimapur is an active urban economic center in Nagaland with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-brahmapur-town",
    "slug": "brahmapur-town",
    "name": "Brahmapur Town",
    "state": "Odisha",
    "region": "Brahmapur Town District",
    "districtId": "d-brahmapur-town",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Brahmapur Town is an active urban economic center in Odisha with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-raurkela",
    "slug": "raurkela",
    "name": "Raurkela",
    "state": "Odisha",
    "region": "Raurkela District",
    "districtId": "d-raurkela",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Raurkela is an active urban economic center in Odisha with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-raurkela-industrial-township",
    "slug": "raurkela-industrial-township",
    "name": "Raurkela Industrial Township",
    "state": "Odisha",
    "region": "Raurkela Industrial Township District",
    "districtId": "d-raurkela-industrial-township",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Raurkela Industrial Township is an active urban economic center in Odisha with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-puri-town",
    "slug": "puri-town",
    "name": "Puri Town",
    "state": "Odisha",
    "region": "Puri Town District",
    "districtId": "d-puri-town",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Puri Town is an active urban economic center in Odisha with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sambalpur",
    "slug": "sambalpur",
    "name": "Sambalpur",
    "state": "Odisha",
    "region": "Sambalpur District",
    "districtId": "d-sambalpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sambalpur is an active urban economic center in Odisha with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-baleshwar",
    "slug": "baleshwar",
    "name": "Baleshwar",
    "state": "Odisha",
    "region": "Baleshwar District",
    "districtId": "d-baleshwar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Baleshwar is an active urban economic center in Odisha with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-baripada",
    "slug": "baripada",
    "name": "Baripada",
    "state": "Odisha",
    "region": "Baripada District",
    "districtId": "d-baripada",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Baripada is an active urban economic center in Odisha with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhadrak",
    "slug": "bhadrak",
    "name": "Bhadrak",
    "state": "Odisha",
    "region": "Bhadrak District",
    "districtId": "d-bhadrak",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhadrak is an active urban economic center in Odisha with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ozhukarai",
    "slug": "ozhukarai",
    "name": "Ozhukarai",
    "state": "Puducherry",
    "region": "Ozhukarai District",
    "districtId": "d-ozhukarai",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ozhukarai is an active urban economic center in Puducherry with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-puducherry",
    "slug": "puducherry",
    "name": "Puducherry",
    "state": "Puducherry",
    "region": "Puducherry District",
    "districtId": "d-puducherry",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Puducherry is an active urban economic center in Puducherry with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jalandhar",
    "slug": "jalandhar",
    "name": "Jalandhar",
    "state": "Punjab",
    "region": "Jalandhar District",
    "districtId": "d-jalandhar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jalandhar is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rajpura",
    "slug": "rajpura",
    "name": "Rajpura",
    "state": "Punjab",
    "region": "Rajpura District",
    "districtId": "d-rajpura",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rajpura is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-amritsar",
    "slug": "amritsar",
    "name": "Amritsar",
    "state": "Punjab",
    "region": "Amritsar District",
    "districtId": "d-amritsar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Amritsar is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-patiala",
    "slug": "patiala",
    "name": "Patiala",
    "state": "Punjab",
    "region": "Patiala District",
    "districtId": "d-patiala",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Patiala is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bathinda",
    "slug": "bathinda",
    "name": "Bathinda",
    "state": "Punjab",
    "region": "Bathinda District",
    "districtId": "d-bathinda",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bathinda is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hoshiarpur",
    "slug": "hoshiarpur",
    "name": "Hoshiarpur",
    "state": "Punjab",
    "region": "Hoshiarpur District",
    "districtId": "d-hoshiarpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hoshiarpur is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-batala",
    "slug": "batala",
    "name": "Batala",
    "state": "Punjab",
    "region": "Batala District",
    "districtId": "d-batala",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Batala is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-moga",
    "slug": "moga",
    "name": "Moga",
    "state": "Punjab",
    "region": "Moga District",
    "districtId": "d-moga",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Moga is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-pathankot",
    "slug": "pathankot",
    "name": "Pathankot",
    "state": "Punjab",
    "region": "Pathankot District",
    "districtId": "d-pathankot",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Pathankot is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mohali",
    "slug": "mohali",
    "name": "Mohali",
    "state": "Punjab",
    "region": "Mohali District",
    "districtId": "d-mohali",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mohali is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-abohar",
    "slug": "abohar",
    "name": "Abohar",
    "state": "Punjab",
    "region": "Abohar District",
    "districtId": "d-abohar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Abohar is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-malerkotla",
    "slug": "malerkotla",
    "name": "Malerkotla",
    "state": "Punjab",
    "region": "Malerkotla District",
    "districtId": "d-malerkotla",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Malerkotla is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-khanna",
    "slug": "khanna",
    "name": "Khanna",
    "state": "Punjab",
    "region": "Khanna District",
    "districtId": "d-khanna",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Khanna is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-muktsar",
    "slug": "muktsar",
    "name": "Muktsar",
    "state": "Punjab",
    "region": "Muktsar District",
    "districtId": "d-muktsar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Muktsar is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-barnala",
    "slug": "barnala",
    "name": "Barnala",
    "state": "Punjab",
    "region": "Barnala District",
    "districtId": "d-barnala",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Barnala is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-firozpur",
    "slug": "firozpur",
    "name": "Firozpur",
    "state": "Punjab",
    "region": "Firozpur District",
    "districtId": "d-firozpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Firozpur is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kapurthala",
    "slug": "kapurthala",
    "name": "Kapurthala",
    "state": "Punjab",
    "region": "Kapurthala District",
    "districtId": "d-kapurthala",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kapurthala is an active urban economic center in Punjab with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-neemrana",
    "slug": "neemrana",
    "name": "Neemrana",
    "state": "Rajasthan",
    "region": "Neemrana District",
    "districtId": "d-neemrana",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Neemrana is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhiwadi",
    "slug": "bhiwadi",
    "name": "Bhiwadi",
    "state": "Rajasthan",
    "region": "Bhiwadi District",
    "districtId": "d-bhiwadi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhiwadi is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jodhpur",
    "slug": "jodhpur",
    "name": "Jodhpur",
    "state": "Rajasthan",
    "region": "Jodhpur District",
    "districtId": "d-jodhpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jodhpur is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kota",
    "slug": "kota",
    "name": "Kota",
    "state": "Rajasthan",
    "region": "Kota District",
    "districtId": "d-kota",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kota is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bikaner",
    "slug": "bikaner",
    "name": "Bikaner",
    "state": "Rajasthan",
    "region": "Bikaner District",
    "districtId": "d-bikaner",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bikaner is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ajmer",
    "slug": "ajmer",
    "name": "Ajmer",
    "state": "Rajasthan",
    "region": "Ajmer District",
    "districtId": "d-ajmer",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ajmer is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-udaipur",
    "slug": "udaipur",
    "name": "Udaipur",
    "state": "Rajasthan",
    "region": "Udaipur District",
    "districtId": "d-udaipur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Udaipur is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhilwara",
    "slug": "bhilwara",
    "name": "Bhilwara",
    "state": "Rajasthan",
    "region": "Bhilwara District",
    "districtId": "d-bhilwara",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhilwara is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-alwar",
    "slug": "alwar",
    "name": "Alwar",
    "state": "Rajasthan",
    "region": "Alwar District",
    "districtId": "d-alwar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Alwar is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bharatpur",
    "slug": "bharatpur",
    "name": "Bharatpur",
    "state": "Rajasthan",
    "region": "Bharatpur District",
    "districtId": "d-bharatpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bharatpur is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sikar",
    "slug": "sikar",
    "name": "Sikar",
    "state": "Rajasthan",
    "region": "Sikar District",
    "districtId": "d-sikar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sikar is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-pali",
    "slug": "pali",
    "name": "Pali",
    "state": "Rajasthan",
    "region": "Pali District",
    "districtId": "d-pali",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Pali is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ganganagar",
    "slug": "ganganagar",
    "name": "Ganganagar",
    "state": "Rajasthan",
    "region": "Ganganagar District",
    "districtId": "d-ganganagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ganganagar is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tonk",
    "slug": "tonk",
    "name": "Tonk",
    "state": "Rajasthan",
    "region": "Tonk District",
    "districtId": "d-tonk",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tonk is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kishangarh",
    "slug": "kishangarh",
    "name": "Kishangarh",
    "state": "Rajasthan",
    "region": "Kishangarh District",
    "districtId": "d-kishangarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kishangarh is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hanumangarh",
    "slug": "hanumangarh",
    "name": "Hanumangarh",
    "state": "Rajasthan",
    "region": "Hanumangarh District",
    "districtId": "d-hanumangarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hanumangarh is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-beawar",
    "slug": "beawar",
    "name": "Beawar",
    "state": "Rajasthan",
    "region": "Beawar District",
    "districtId": "d-beawar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Beawar is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dhaulpur",
    "slug": "dhaulpur",
    "name": "Dhaulpur",
    "state": "Rajasthan",
    "region": "Dhaulpur District",
    "districtId": "d-dhaulpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dhaulpur is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sawai-madhopur",
    "slug": "sawai-madhopur",
    "name": "Sawai Madhopur",
    "state": "Rajasthan",
    "region": "Sawai Madhopur District",
    "districtId": "d-sawai-madhopur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sawai Madhopur is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-churu",
    "slug": "churu",
    "name": "Churu",
    "state": "Rajasthan",
    "region": "Churu District",
    "districtId": "d-churu",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Churu is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gangapur",
    "slug": "gangapur",
    "name": "Gangapur",
    "state": "Rajasthan",
    "region": "Gangapur District",
    "districtId": "d-gangapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gangapur is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jhunjhunun",
    "slug": "jhunjhunun",
    "name": "Jhunjhunun",
    "state": "Rajasthan",
    "region": "Jhunjhunun District",
    "districtId": "d-jhunjhunun",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jhunjhunun is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-baran",
    "slug": "baran",
    "name": "Baran",
    "state": "Rajasthan",
    "region": "Baran District",
    "districtId": "d-baran",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Baran is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chittaurgarh",
    "slug": "chittaurgarh",
    "name": "Chittaurgarh",
    "state": "Rajasthan",
    "region": "Chittaurgarh District",
    "districtId": "d-chittaurgarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chittaurgarh is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hindaun",
    "slug": "hindaun",
    "name": "Hindaun",
    "state": "Rajasthan",
    "region": "Hindaun District",
    "districtId": "d-hindaun",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hindaun is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bundi",
    "slug": "bundi",
    "name": "Bundi",
    "state": "Rajasthan",
    "region": "Bundi District",
    "districtId": "d-bundi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bundi is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nagaur",
    "slug": "nagaur",
    "name": "Nagaur",
    "state": "Rajasthan",
    "region": "Nagaur District",
    "districtId": "d-nagaur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nagaur is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sujangarh",
    "slug": "sujangarh",
    "name": "Sujangarh",
    "state": "Rajasthan",
    "region": "Sujangarh District",
    "districtId": "d-sujangarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sujangarh is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-banswara",
    "slug": "banswara",
    "name": "Banswara",
    "state": "Rajasthan",
    "region": "Banswara District",
    "districtId": "d-banswara",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Banswara is an active urban economic center in Rajasthan with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gangtok",
    "slug": "gangtok",
    "name": "Gangtok",
    "state": "Sikkim",
    "region": "Gangtok District",
    "districtId": "d-gangtok",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gangtok is an active urban economic center in Sikkim with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sriperumbudur",
    "slug": "sriperumbudur",
    "name": "Sriperumbudur",
    "state": "Tamil Nadu",
    "region": "Sriperumbudur District",
    "districtId": "d-sriperumbudur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sriperumbudur is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-oragadam",
    "slug": "oragadam",
    "name": "Oragadam",
    "state": "Tamil Nadu",
    "region": "Oragadam District",
    "districtId": "d-oragadam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Oragadam is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tiruppur",
    "slug": "tiruppur",
    "name": "Tiruppur",
    "state": "Tamil Nadu",
    "region": "Tiruppur District",
    "districtId": "d-tiruppur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tiruppur is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-madurai",
    "slug": "madurai",
    "name": "Madurai",
    "state": "Tamil Nadu",
    "region": "Madurai District",
    "districtId": "d-madurai",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Madurai is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tiruchirappalli",
    "slug": "tiruchirappalli",
    "name": "Tiruchirappalli",
    "state": "Tamil Nadu",
    "region": "Tiruchirappalli District",
    "districtId": "d-tiruchirappalli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tiruchirappalli is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-salem",
    "slug": "salem",
    "name": "Salem",
    "state": "Tamil Nadu",
    "region": "Salem District",
    "districtId": "d-salem",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Salem is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tirunelveli",
    "slug": "tirunelveli",
    "name": "Tirunelveli",
    "state": "Tamil Nadu",
    "region": "Tirunelveli District",
    "districtId": "d-tirunelveli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tirunelveli is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ambattur",
    "slug": "ambattur",
    "name": "Ambattur",
    "state": "Tamil Nadu",
    "region": "Ambattur District",
    "districtId": "d-ambattur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ambattur is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-avadi",
    "slug": "avadi",
    "name": "Avadi",
    "state": "Tamil Nadu",
    "region": "Avadi District",
    "districtId": "d-avadi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Avadi is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tiruvottiyur",
    "slug": "tiruvottiyur",
    "name": "Tiruvottiyur",
    "state": "Tamil Nadu",
    "region": "Tiruvottiyur District",
    "districtId": "d-tiruvottiyur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tiruvottiyur is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-thoothukkudi",
    "slug": "thoothukkudi",
    "name": "Thoothukkudi",
    "state": "Tamil Nadu",
    "region": "Thoothukkudi District",
    "districtId": "d-thoothukkudi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Thoothukkudi is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nagercoil",
    "slug": "nagercoil",
    "name": "Nagercoil",
    "state": "Tamil Nadu",
    "region": "Nagercoil District",
    "districtId": "d-nagercoil",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nagercoil is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-thanjavur",
    "slug": "thanjavur",
    "name": "Thanjavur",
    "state": "Tamil Nadu",
    "region": "Thanjavur District",
    "districtId": "d-thanjavur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Thanjavur is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-pallavaram",
    "slug": "pallavaram",
    "name": "Pallavaram",
    "state": "Tamil Nadu",
    "region": "Pallavaram District",
    "districtId": "d-pallavaram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Pallavaram is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dindigul",
    "slug": "dindigul",
    "name": "Dindigul",
    "state": "Tamil Nadu",
    "region": "Dindigul District",
    "districtId": "d-dindigul",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dindigul is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-vellore",
    "slug": "vellore",
    "name": "Vellore",
    "state": "Tamil Nadu",
    "region": "Vellore District",
    "districtId": "d-vellore",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Vellore is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tambaram",
    "slug": "tambaram",
    "name": "Tambaram",
    "state": "Tamil Nadu",
    "region": "Tambaram District",
    "districtId": "d-tambaram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tambaram is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-cuddalore",
    "slug": "cuddalore",
    "name": "Cuddalore",
    "state": "Tamil Nadu",
    "region": "Cuddalore District",
    "districtId": "d-cuddalore",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Cuddalore is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-alandur",
    "slug": "alandur",
    "name": "Alandur",
    "state": "Tamil Nadu",
    "region": "Alandur District",
    "districtId": "d-alandur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Alandur is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kancheepuram",
    "slug": "kancheepuram",
    "name": "Kancheepuram",
    "state": "Tamil Nadu",
    "region": "Kancheepuram District",
    "districtId": "d-kancheepuram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kancheepuram is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-erode",
    "slug": "erode",
    "name": "Erode",
    "state": "Tamil Nadu",
    "region": "Erode District",
    "districtId": "d-erode",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Erode is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-tiruvannamalai",
    "slug": "tiruvannamalai",
    "name": "Tiruvannamalai",
    "state": "Tamil Nadu",
    "region": "Tiruvannamalai District",
    "districtId": "d-tiruvannamalai",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Tiruvannamalai is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kumbakonam",
    "slug": "kumbakonam",
    "name": "Kumbakonam",
    "state": "Tamil Nadu",
    "region": "Kumbakonam District",
    "districtId": "d-kumbakonam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kumbakonam is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rajapalayam",
    "slug": "rajapalayam",
    "name": "Rajapalayam",
    "state": "Tamil Nadu",
    "region": "Rajapalayam District",
    "districtId": "d-rajapalayam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rajapalayam is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kurichi",
    "slug": "kurichi",
    "name": "Kurichi",
    "state": "Tamil Nadu",
    "region": "Kurichi District",
    "districtId": "d-kurichi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kurichi is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-madavaram",
    "slug": "madavaram",
    "name": "Madavaram",
    "state": "Tamil Nadu",
    "region": "Madavaram District",
    "districtId": "d-madavaram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Madavaram is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-pudukkottai",
    "slug": "pudukkottai",
    "name": "Pudukkottai",
    "state": "Tamil Nadu",
    "region": "Pudukkottai District",
    "districtId": "d-pudukkottai",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Pudukkottai is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ambur",
    "slug": "ambur",
    "name": "Ambur",
    "state": "Tamil Nadu",
    "region": "Ambur District",
    "districtId": "d-ambur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ambur is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-karaikkudi",
    "slug": "karaikkudi",
    "name": "Karaikkudi",
    "state": "Tamil Nadu",
    "region": "Karaikkudi District",
    "districtId": "d-karaikkudi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Karaikkudi is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-neyveli",
    "slug": "neyveli",
    "name": "Neyveli",
    "state": "Tamil Nadu",
    "region": "Neyveli District",
    "districtId": "d-neyveli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Neyveli is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nagapattinam",
    "slug": "nagapattinam",
    "name": "Nagapattinam",
    "state": "Tamil Nadu",
    "region": "Nagapattinam District",
    "districtId": "d-nagapattinam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nagapattinam is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-zaheerabad",
    "slug": "zaheerabad",
    "name": "Zaheerabad",
    "state": "Telangana",
    "region": "Zaheerabad District",
    "districtId": "d-zaheerabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Zaheerabad is an active urban economic center in Telangana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-agartala",
    "slug": "agartala",
    "name": "Agartala",
    "state": "Tripura",
    "region": "Agartala District",
    "districtId": "d-agartala",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Agartala is an active urban economic center in Tripura with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dadri",
    "slug": "dadri",
    "name": "Dadri",
    "state": "Uttar Pradesh",
    "region": "Dadri District",
    "districtId": "d-dadri",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dadri is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jewar",
    "slug": "jewar",
    "name": "Jewar",
    "state": "Uttar Pradesh",
    "region": "Jewar District",
    "districtId": "d-jewar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jewar is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-meerut",
    "slug": "meerut",
    "name": "Meerut",
    "state": "Uttar Pradesh",
    "region": "Meerut District",
    "districtId": "d-meerut",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Meerut is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-varanasi",
    "slug": "varanasi",
    "name": "Varanasi",
    "state": "Uttar Pradesh",
    "region": "Varanasi District",
    "districtId": "d-varanasi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Varanasi is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-allahabad",
    "slug": "allahabad",
    "name": "Allahabad",
    "state": "Uttar Pradesh",
    "region": "Allahabad District",
    "districtId": "d-allahabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Allahabad is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bareilly",
    "slug": "bareilly",
    "name": "Bareilly",
    "state": "Uttar Pradesh",
    "region": "Bareilly District",
    "districtId": "d-bareilly",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bareilly is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-moradabad",
    "slug": "moradabad",
    "name": "Moradabad",
    "state": "Uttar Pradesh",
    "region": "Moradabad District",
    "districtId": "d-moradabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Moradabad is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-aligarh",
    "slug": "aligarh",
    "name": "Aligarh",
    "state": "Uttar Pradesh",
    "region": "Aligarh District",
    "districtId": "d-aligarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Aligarh is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-saharanpur",
    "slug": "saharanpur",
    "name": "Saharanpur",
    "state": "Uttar Pradesh",
    "region": "Saharanpur District",
    "districtId": "d-saharanpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Saharanpur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gorakhpur",
    "slug": "gorakhpur",
    "name": "Gorakhpur",
    "state": "Uttar Pradesh",
    "region": "Gorakhpur District",
    "districtId": "d-gorakhpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gorakhpur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-firozabad",
    "slug": "firozabad",
    "name": "Firozabad",
    "state": "Uttar Pradesh",
    "region": "Firozabad District",
    "districtId": "d-firozabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Firozabad is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-loni",
    "slug": "loni",
    "name": "Loni",
    "state": "Uttar Pradesh",
    "region": "Loni District",
    "districtId": "d-loni",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Loni is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jhansi",
    "slug": "jhansi",
    "name": "Jhansi",
    "state": "Uttar Pradesh",
    "region": "Jhansi District",
    "districtId": "d-jhansi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jhansi is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-muzaffarnagar",
    "slug": "muzaffarnagar",
    "name": "Muzaffarnagar",
    "state": "Uttar Pradesh",
    "region": "Muzaffarnagar District",
    "districtId": "d-muzaffarnagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Muzaffarnagar is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mathura",
    "slug": "mathura",
    "name": "Mathura",
    "state": "Uttar Pradesh",
    "region": "Mathura District",
    "districtId": "d-mathura",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mathura is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-shahjahanpur",
    "slug": "shahjahanpur",
    "name": "Shahjahanpur",
    "state": "Uttar Pradesh",
    "region": "Shahjahanpur District",
    "districtId": "d-shahjahanpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Shahjahanpur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rampur",
    "slug": "rampur",
    "name": "Rampur",
    "state": "Uttar Pradesh",
    "region": "Rampur District",
    "districtId": "d-rampur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rampur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-maunath-bhanjan",
    "slug": "maunath-bhanjan",
    "name": "Maunath Bhanjan",
    "state": "Uttar Pradesh",
    "region": "Maunath Bhanjan District",
    "districtId": "d-maunath-bhanjan",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Maunath Bhanjan is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-farrukhabad-and-fatehgarh",
    "slug": "farrukhabad-and-fatehgarh",
    "name": "Farrukhabad and Fatehgarh",
    "state": "Uttar Pradesh",
    "region": "Farrukhabad and Fatehgarh District",
    "districtId": "d-farrukhabad-and-fatehgarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Farrukhabad and Fatehgarh is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hapur",
    "slug": "hapur",
    "name": "Hapur",
    "state": "Uttar Pradesh",
    "region": "Hapur District",
    "districtId": "d-hapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hapur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-etawah",
    "slug": "etawah",
    "name": "Etawah",
    "state": "Uttar Pradesh",
    "region": "Etawah District",
    "districtId": "d-etawah",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Etawah is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mirzapur-and-vindhyachal",
    "slug": "mirzapur-and-vindhyachal",
    "name": "Mirzapur and Vindhyachal",
    "state": "Uttar Pradesh",
    "region": "Mirzapur and Vindhyachal District",
    "districtId": "d-mirzapur-and-vindhyachal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mirzapur and Vindhyachal is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bulandshahr",
    "slug": "bulandshahr",
    "name": "Bulandshahr",
    "state": "Uttar Pradesh",
    "region": "Bulandshahr District",
    "districtId": "d-bulandshahr",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bulandshahr is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sambhal",
    "slug": "sambhal",
    "name": "Sambhal",
    "state": "Uttar Pradesh",
    "region": "Sambhal District",
    "districtId": "d-sambhal",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sambhal is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-amroha",
    "slug": "amroha",
    "name": "Amroha",
    "state": "Uttar Pradesh",
    "region": "Amroha District",
    "districtId": "d-amroha",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Amroha is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-fatehpur",
    "slug": "fatehpur",
    "name": "Fatehpur",
    "state": "Uttar Pradesh",
    "region": "Fatehpur District",
    "districtId": "d-fatehpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Fatehpur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rae-bareli",
    "slug": "rae-bareli",
    "name": "Rae Bareli",
    "state": "Uttar Pradesh",
    "region": "Rae Bareli District",
    "districtId": "d-rae-bareli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rae Bareli is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-khora",
    "slug": "khora",
    "name": "Khora",
    "state": "Uttar Pradesh",
    "region": "Khora District",
    "districtId": "d-khora",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Khora is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-orai",
    "slug": "orai",
    "name": "Orai",
    "state": "Uttar Pradesh",
    "region": "Orai District",
    "districtId": "d-orai",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Orai is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bahraich",
    "slug": "bahraich",
    "name": "Bahraich",
    "state": "Uttar Pradesh",
    "region": "Bahraich District",
    "districtId": "d-bahraich",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bahraich is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jaunpur",
    "slug": "jaunpur",
    "name": "Jaunpur",
    "state": "Uttar Pradesh",
    "region": "Jaunpur District",
    "districtId": "d-jaunpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jaunpur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-unnao",
    "slug": "unnao",
    "name": "Unnao",
    "state": "Uttar Pradesh",
    "region": "Unnao District",
    "districtId": "d-unnao",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Unnao is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sitapur",
    "slug": "sitapur",
    "name": "Sitapur",
    "state": "Uttar Pradesh",
    "region": "Sitapur District",
    "districtId": "d-sitapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sitapur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-faizabad",
    "slug": "faizabad",
    "name": "Faizabad",
    "state": "Uttar Pradesh",
    "region": "Faizabad District",
    "districtId": "d-faizabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Faizabad is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-budaun",
    "slug": "budaun",
    "name": "Budaun",
    "state": "Uttar Pradesh",
    "region": "Budaun District",
    "districtId": "d-budaun",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Budaun is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-banda",
    "slug": "banda",
    "name": "Banda",
    "state": "Uttar Pradesh",
    "region": "Banda District",
    "districtId": "d-banda",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Banda is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-lakhimpur",
    "slug": "lakhimpur",
    "name": "Lakhimpur",
    "state": "Uttar Pradesh",
    "region": "Lakhimpur District",
    "districtId": "d-lakhimpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Lakhimpur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hathras",
    "slug": "hathras",
    "name": "Hathras",
    "state": "Uttar Pradesh",
    "region": "Hathras District",
    "districtId": "d-hathras",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hathras is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-lalitpur",
    "slug": "lalitpur",
    "name": "Lalitpur",
    "state": "Uttar Pradesh",
    "region": "Lalitpur District",
    "districtId": "d-lalitpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Lalitpur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-modinagar",
    "slug": "modinagar",
    "name": "Modinagar",
    "state": "Uttar Pradesh",
    "region": "Modinagar District",
    "districtId": "d-modinagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Modinagar is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-deoria",
    "slug": "deoria",
    "name": "Deoria",
    "state": "Uttar Pradesh",
    "region": "Deoria District",
    "districtId": "d-deoria",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Deoria is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-pilibhit",
    "slug": "pilibhit",
    "name": "Pilibhit",
    "state": "Uttar Pradesh",
    "region": "Pilibhit District",
    "districtId": "d-pilibhit",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Pilibhit is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hardoi",
    "slug": "hardoi",
    "name": "Hardoi",
    "state": "Uttar Pradesh",
    "region": "Hardoi District",
    "districtId": "d-hardoi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hardoi is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mainpuri",
    "slug": "mainpuri",
    "name": "Mainpuri",
    "state": "Uttar Pradesh",
    "region": "Mainpuri District",
    "districtId": "d-mainpuri",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mainpuri is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-etah",
    "slug": "etah",
    "name": "Etah",
    "state": "Uttar Pradesh",
    "region": "Etah District",
    "districtId": "d-etah",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Etah is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-basti",
    "slug": "basti",
    "name": "Basti",
    "state": "Uttar Pradesh",
    "region": "Basti District",
    "districtId": "d-basti",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Basti is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chandausi",
    "slug": "chandausi",
    "name": "Chandausi",
    "state": "Uttar Pradesh",
    "region": "Chandausi District",
    "districtId": "d-chandausi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chandausi is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gonda",
    "slug": "gonda",
    "name": "Gonda",
    "state": "Uttar Pradesh",
    "region": "Gonda District",
    "districtId": "d-gonda",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gonda is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-akbarpur",
    "slug": "akbarpur",
    "name": "Akbarpur",
    "state": "Uttar Pradesh",
    "region": "Akbarpur District",
    "districtId": "d-akbarpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Akbarpur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-khurja",
    "slug": "khurja",
    "name": "Khurja",
    "state": "Uttar Pradesh",
    "region": "Khurja District",
    "districtId": "d-khurja",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Khurja is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-azamgarh",
    "slug": "azamgarh",
    "name": "Azamgarh",
    "state": "Uttar Pradesh",
    "region": "Azamgarh District",
    "districtId": "d-azamgarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Azamgarh is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ghazipur",
    "slug": "ghazipur",
    "name": "Ghazipur",
    "state": "Uttar Pradesh",
    "region": "Ghazipur District",
    "districtId": "d-ghazipur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ghazipur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-mughalsarai",
    "slug": "mughalsarai",
    "name": "Mughalsarai",
    "state": "Uttar Pradesh",
    "region": "Mughalsarai District",
    "districtId": "d-mughalsarai",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Mughalsarai is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kanpur-cantonment",
    "slug": "kanpur-cantonment",
    "name": "Kanpur Cantonment",
    "state": "Uttar Pradesh",
    "region": "Kanpur Cantonment District",
    "districtId": "d-kanpur-cantonment",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kanpur Cantonment is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sultanpur",
    "slug": "sultanpur",
    "name": "Sultanpur",
    "state": "Uttar Pradesh",
    "region": "Sultanpur District",
    "districtId": "d-sultanpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sultanpur is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-shikohabad",
    "slug": "shikohabad",
    "name": "Shikohabad",
    "state": "Uttar Pradesh",
    "region": "Shikohabad District",
    "districtId": "d-shikohabad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Shikohabad is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-shamli",
    "slug": "shamli",
    "name": "Shamli",
    "state": "Uttar Pradesh",
    "region": "Shamli District",
    "districtId": "d-shamli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Shamli is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ballia",
    "slug": "ballia",
    "name": "Ballia",
    "state": "Uttar Pradesh",
    "region": "Ballia District",
    "districtId": "d-ballia",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ballia is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-baraut",
    "slug": "baraut",
    "name": "Baraut",
    "state": "Uttar Pradesh",
    "region": "Baraut District",
    "districtId": "d-baraut",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Baraut is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kasganj",
    "slug": "kasganj",
    "name": "Kasganj",
    "state": "Uttar Pradesh",
    "region": "Kasganj District",
    "districtId": "d-kasganj",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kasganj is an active urban economic center in Uttar Pradesh with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dehradun",
    "slug": "dehradun",
    "name": "Dehradun",
    "state": "Uttarakhand",
    "region": "Dehradun District",
    "districtId": "d-dehradun",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dehradun is an active urban economic center in Uttarakhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hardwar",
    "slug": "hardwar",
    "name": "Hardwar",
    "state": "Uttarakhand",
    "region": "Hardwar District",
    "districtId": "d-hardwar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hardwar is an active urban economic center in Uttarakhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-haldwani-and-kathgodam",
    "slug": "haldwani-and-kathgodam",
    "name": "Haldwani and Kathgodam",
    "state": "Uttarakhand",
    "region": "Haldwani and Kathgodam District",
    "districtId": "d-haldwani-and-kathgodam",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Haldwani and Kathgodam is an active urban economic center in Uttarakhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rudrapur",
    "slug": "rudrapur",
    "name": "Rudrapur",
    "state": "Uttarakhand",
    "region": "Rudrapur District",
    "districtId": "d-rudrapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rudrapur is an active urban economic center in Uttarakhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kashipur",
    "slug": "kashipur",
    "name": "Kashipur",
    "state": "Uttarakhand",
    "region": "Kashipur District",
    "districtId": "d-kashipur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kashipur is an active urban economic center in Uttarakhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-roorkee",
    "slug": "roorkee",
    "name": "Roorkee",
    "state": "Uttarakhand",
    "region": "Roorkee District",
    "districtId": "d-roorkee",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Roorkee is an active urban economic center in Uttarakhand with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-panitanki",
    "slug": "panitanki",
    "name": "Panitanki",
    "state": "West Bengal",
    "region": "Panitanki District",
    "districtId": "d-panitanki",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Panitanki is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-maheshtala",
    "slug": "maheshtala",
    "name": "Maheshtala",
    "state": "West Bengal",
    "region": "Maheshtala District",
    "districtId": "d-maheshtala",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Maheshtala is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rajpur-sonarpur",
    "slug": "rajpur-sonarpur",
    "name": "Rajpur Sonarpur",
    "state": "West Bengal",
    "region": "Rajpur Sonarpur District",
    "districtId": "d-rajpur-sonarpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rajpur Sonarpur is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-south-dum-dum",
    "slug": "south-dum-dum",
    "name": "South Dum Dum",
    "state": "West Bengal",
    "region": "South Dum Dum District",
    "districtId": "d-south-dum-dum",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "South Dum Dum is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rajarhat-gopalpur",
    "slug": "rajarhat-gopalpur",
    "name": "Rajarhat Gopalpur",
    "state": "West Bengal",
    "region": "Rajarhat Gopalpur District",
    "districtId": "d-rajarhat-gopalpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rajarhat Gopalpur is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhatpara",
    "slug": "bhatpara",
    "name": "Bhatpara",
    "state": "West Bengal",
    "region": "Bhatpara District",
    "districtId": "d-bhatpara",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhatpara is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-panihati",
    "slug": "panihati",
    "name": "Panihati",
    "state": "West Bengal",
    "region": "Panihati District",
    "districtId": "d-panihati",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Panihati is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kamarhati",
    "slug": "kamarhati",
    "name": "Kamarhati",
    "state": "West Bengal",
    "region": "Kamarhati District",
    "districtId": "d-kamarhati",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kamarhati is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kulti",
    "slug": "kulti",
    "name": "Kulti",
    "state": "West Bengal",
    "region": "Kulti District",
    "districtId": "d-kulti",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kulti is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bally",
    "slug": "bally",
    "name": "Bally",
    "state": "West Bengal",
    "region": "Bally District",
    "districtId": "d-bally",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bally is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-barasat",
    "slug": "barasat",
    "name": "Barasat",
    "state": "West Bengal",
    "region": "Barasat District",
    "districtId": "d-barasat",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Barasat is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-north-dum-dum",
    "slug": "north-dum-dum",
    "name": "North Dum Dum",
    "state": "West Bengal",
    "region": "North Dum Dum District",
    "districtId": "d-north-dum-dum",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "North Dum Dum is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-baranagar",
    "slug": "baranagar",
    "name": "Baranagar",
    "state": "West Bengal",
    "region": "Baranagar District",
    "districtId": "d-baranagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Baranagar is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-naihati",
    "slug": "naihati",
    "name": "Naihati",
    "state": "West Bengal",
    "region": "Naihati District",
    "districtId": "d-naihati",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Naihati is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-english-bazar",
    "slug": "english-bazar",
    "name": "English Bazar",
    "state": "West Bengal",
    "region": "English Bazar District",
    "districtId": "d-english-bazar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "English Bazar is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-madhyamgram",
    "slug": "madhyamgram",
    "name": "Madhyamgram",
    "state": "West Bengal",
    "region": "Madhyamgram District",
    "districtId": "d-madhyamgram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Madhyamgram is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-baharampur",
    "slug": "baharampur",
    "name": "Baharampur",
    "state": "West Bengal",
    "region": "Baharampur District",
    "districtId": "d-baharampur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Baharampur is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-raiganj",
    "slug": "raiganj",
    "name": "Raiganj",
    "state": "West Bengal",
    "region": "Raiganj District",
    "districtId": "d-raiganj",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Raiganj is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-serampore",
    "slug": "serampore",
    "name": "Serampore",
    "state": "West Bengal",
    "region": "Serampore District",
    "districtId": "d-serampore",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Serampore is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hugli-and-chinsurah",
    "slug": "hugli-and-chinsurah",
    "name": "Hugli and Chinsurah",
    "state": "West Bengal",
    "region": "Hugli and Chinsurah District",
    "districtId": "d-hugli-and-chinsurah",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hugli and Chinsurah is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-medinipur",
    "slug": "medinipur",
    "name": "Medinipur",
    "state": "West Bengal",
    "region": "Medinipur District",
    "districtId": "d-medinipur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Medinipur is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-chandannagar",
    "slug": "chandannagar",
    "name": "Chandannagar",
    "state": "West Bengal",
    "region": "Chandannagar District",
    "districtId": "d-chandannagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Chandannagar is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-uttarpara-kotrung",
    "slug": "uttarpara-kotrung",
    "name": "Uttarpara Kotrung",
    "state": "West Bengal",
    "region": "Uttarpara Kotrung District",
    "districtId": "d-uttarpara-kotrung",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Uttarpara Kotrung is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-barrackpur",
    "slug": "barrackpur",
    "name": "Barrackpur",
    "state": "West Bengal",
    "region": "Barrackpur District",
    "districtId": "d-barrackpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Barrackpur is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-santipur",
    "slug": "santipur",
    "name": "Santipur",
    "state": "West Bengal",
    "region": "Santipur District",
    "districtId": "d-santipur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Santipur is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-balurghat",
    "slug": "balurghat",
    "name": "Balurghat",
    "state": "West Bengal",
    "region": "Balurghat District",
    "districtId": "d-balurghat",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Balurghat is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-habra",
    "slug": "habra",
    "name": "Habra",
    "state": "West Bengal",
    "region": "Habra District",
    "districtId": "d-habra",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Habra is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jamuria",
    "slug": "jamuria",
    "name": "Jamuria",
    "state": "West Bengal",
    "region": "Jamuria District",
    "districtId": "d-jamuria",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jamuria is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bankura",
    "slug": "bankura",
    "name": "Bankura",
    "state": "West Bengal",
    "region": "Bankura District",
    "districtId": "d-bankura",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bankura is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-north-barrackpur",
    "slug": "north-barrackpur",
    "name": "North Barrackpur",
    "state": "West Bengal",
    "region": "North Barrackpur District",
    "districtId": "d-north-barrackpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "North Barrackpur is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-raniganj",
    "slug": "raniganj",
    "name": "Raniganj",
    "state": "West Bengal",
    "region": "Raniganj District",
    "districtId": "d-raniganj",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Raniganj is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-nabadwip",
    "slug": "nabadwip",
    "name": "Nabadwip",
    "state": "West Bengal",
    "region": "Nabadwip District",
    "districtId": "d-nabadwip",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Nabadwip is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-basirhat",
    "slug": "basirhat",
    "name": "Basirhat",
    "state": "West Bengal",
    "region": "Basirhat District",
    "districtId": "d-basirhat",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Basirhat is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-halisahar",
    "slug": "halisahar",
    "name": "Halisahar",
    "state": "West Bengal",
    "region": "Halisahar District",
    "districtId": "d-halisahar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Halisahar is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rishra",
    "slug": "rishra",
    "name": "Rishra",
    "state": "West Bengal",
    "region": "Rishra District",
    "districtId": "d-rishra",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rishra is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-ashokenagar-kalyangarh",
    "slug": "ashokenagar-kalyangarh",
    "name": "Ashokenagar Kalyangarh",
    "state": "West Bengal",
    "region": "Ashokenagar Kalyangarh District",
    "districtId": "d-ashokenagar-kalyangarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Ashokenagar Kalyangarh is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-baidyabati",
    "slug": "baidyabati",
    "name": "Baidyabati",
    "state": "West Bengal",
    "region": "Baidyabati District",
    "districtId": "d-baidyabati",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Baidyabati is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-puruliya",
    "slug": "puruliya",
    "name": "Puruliya",
    "state": "West Bengal",
    "region": "Puruliya District",
    "districtId": "d-puruliya",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Puruliya is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kanchrapara",
    "slug": "kanchrapara",
    "name": "Kanchrapara",
    "state": "West Bengal",
    "region": "Kanchrapara District",
    "districtId": "d-kanchrapara",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kanchrapara is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dabgram",
    "slug": "dabgram",
    "name": "Dabgram",
    "state": "West Bengal",
    "region": "Dabgram District",
    "districtId": "d-dabgram",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dabgram is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-darjiling",
    "slug": "darjiling",
    "name": "Darjiling",
    "state": "West Bengal",
    "region": "Darjiling District",
    "districtId": "d-darjiling",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Darjiling is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-titagarh",
    "slug": "titagarh",
    "name": "Titagarh",
    "state": "West Bengal",
    "region": "Titagarh District",
    "districtId": "d-titagarh",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Titagarh is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bally-town",
    "slug": "bally-town",
    "name": "Bally Town",
    "state": "West Bengal",
    "region": "Bally Town District",
    "districtId": "d-bally-town",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bally Town is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-champdani",
    "slug": "champdani",
    "name": "Champdani",
    "state": "West Bengal",
    "region": "Champdani District",
    "districtId": "d-champdani",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Champdani is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bongaon",
    "slug": "bongaon",
    "name": "Bongaon",
    "state": "West Bengal",
    "region": "Bongaon District",
    "districtId": "d-bongaon",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bongaon is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-khardaha",
    "slug": "khardaha",
    "name": "Khardaha",
    "state": "West Bengal",
    "region": "Khardaha District",
    "districtId": "d-khardaha",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Khardaha is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jalpaiguri",
    "slug": "jalpaiguri",
    "name": "Jalpaiguri",
    "state": "West Bengal",
    "region": "Jalpaiguri District",
    "districtId": "d-jalpaiguri",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jalpaiguri is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bansberia",
    "slug": "bansberia",
    "name": "Bansberia",
    "state": "West Bengal",
    "region": "Bansberia District",
    "districtId": "d-bansberia",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bansberia is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bhadreswar",
    "slug": "bhadreswar",
    "name": "Bhadreswar",
    "state": "West Bengal",
    "region": "Bhadreswar District",
    "districtId": "d-bhadreswar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bhadreswar is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-garia",
    "slug": "garia",
    "name": "Garia",
    "state": "West Bengal",
    "region": "Kolkata Metropolitan Suburb",
    "districtId": "d-garia",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Garia is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-behala",
    "slug": "behala",
    "name": "Behala",
    "state": "West Bengal",
    "region": "Kolkata Metropolitan Suburb",
    "districtId": "d-behala",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Behala is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jadavpur",
    "slug": "jadavpur",
    "name": "Jadavpur",
    "state": "West Bengal",
    "region": "Kolkata Metropolitan Suburb",
    "districtId": "d-jadavpur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jadavpur is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rajarhat",
    "slug": "rajarhat",
    "name": "Rajarhat",
    "state": "West Bengal",
    "region": "Kolkata Metropolitan Suburb",
    "districtId": "d-rajarhat",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rajarhat is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-talpukur",
    "slug": "talpukur",
    "name": "Talpukur",
    "state": "West Bengal",
    "region": "Barrackpore Metropolitan Suburb",
    "districtId": "d-talpukur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Talpukur is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-anandapuri",
    "slug": "anandapuri",
    "name": "Anandapuri",
    "state": "West Bengal",
    "region": "Barrackpore Metropolitan Suburb",
    "districtId": "d-anandapuri",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Anandapuri is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-palta",
    "slug": "palta",
    "name": "Palta",
    "state": "West Bengal",
    "region": "Barrackpore Metropolitan Suburb",
    "districtId": "d-palta",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Palta is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-monirampore",
    "slug": "monirampore",
    "name": "Monirampore",
    "state": "West Bengal",
    "region": "Barrackpore Metropolitan Suburb",
    "districtId": "d-monirampore",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Monirampore is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-sodepur",
    "slug": "sodepur",
    "name": "Sodepur",
    "state": "West Bengal",
    "region": "Kolkata Metropolitan Suburb",
    "districtId": "d-sodepur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Sodepur is an active urban economic center in West Bengal with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bandra",
    "slug": "bandra",
    "name": "Bandra",
    "state": "Maharashtra",
    "region": "Mumbai Metropolitan Suburb",
    "districtId": "d-bandra",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bandra is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-borivali",
    "slug": "borivali",
    "name": "Borivali",
    "state": "Maharashtra",
    "region": "Mumbai Metropolitan Suburb",
    "districtId": "d-borivali",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Borivali is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kalyan",
    "slug": "kalyan",
    "name": "Kalyan",
    "state": "Maharashtra",
    "region": "Mumbai Metropolitan Suburb",
    "districtId": "d-kalyan",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kalyan is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-powai",
    "slug": "powai",
    "name": "Powai",
    "state": "Maharashtra",
    "region": "Mumbai Metropolitan Suburb",
    "districtId": "d-powai",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Powai is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-malad",
    "slug": "malad",
    "name": "Malad",
    "state": "Maharashtra",
    "region": "Mumbai Metropolitan Suburb",
    "districtId": "d-malad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Malad is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-dwarka",
    "slug": "dwarka",
    "name": "Dwarka",
    "state": "Delhi",
    "region": "Delhi NCR Metropolitan Suburb",
    "districtId": "d-dwarka",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Dwarka is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-rohini",
    "slug": "rohini",
    "name": "Rohini",
    "state": "Delhi",
    "region": "Delhi NCR Metropolitan Suburb",
    "districtId": "d-rohini",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Rohini is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gurgaon",
    "slug": "gurgaon",
    "name": "Gurgaon",
    "state": "Haryana",
    "region": "Delhi NCR Metropolitan Suburb",
    "districtId": "d-gurgaon",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gurgaon is an active urban economic center in Haryana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-saket",
    "slug": "saket",
    "name": "Saket",
    "state": "Delhi",
    "region": "Delhi NCR Metropolitan Suburb",
    "districtId": "d-saket",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Saket is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-janakpuri",
    "slug": "janakpuri",
    "name": "Janakpuri",
    "state": "Delhi",
    "region": "Delhi NCR Metropolitan Suburb",
    "districtId": "d-janakpuri",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Janakpuri is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-laxmi-nagar",
    "slug": "laxmi-nagar",
    "name": "Laxmi Nagar",
    "state": "Delhi",
    "region": "Delhi NCR Metropolitan Suburb",
    "districtId": "d-laxmi-nagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Laxmi Nagar is an active urban economic center in Delhi with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-koramangala",
    "slug": "koramangala",
    "name": "Koramangala",
    "state": "Karnataka",
    "region": "Bengaluru Metropolitan Suburb",
    "districtId": "d-koramangala",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Koramangala is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-jayanagar",
    "slug": "jayanagar",
    "name": "Jayanagar",
    "state": "Karnataka",
    "region": "Bengaluru Metropolitan Suburb",
    "districtId": "d-jayanagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Jayanagar is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hsr-layout",
    "slug": "hsr-layout",
    "name": "HSR Layout",
    "state": "Karnataka",
    "region": "Bengaluru Metropolitan Suburb",
    "districtId": "d-hsr-layout",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "HSR Layout is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-electronic-city",
    "slug": "electronic-city",
    "name": "Electronic City",
    "state": "Karnataka",
    "region": "Bengaluru Metropolitan Suburb",
    "districtId": "d-electronic-city",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Electronic City is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-marathahalli",
    "slug": "marathahalli",
    "name": "Marathahalli",
    "state": "Karnataka",
    "region": "Bengaluru Metropolitan Suburb",
    "districtId": "d-marathahalli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Marathahalli is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-bellandur",
    "slug": "bellandur",
    "name": "Bellandur",
    "state": "Karnataka",
    "region": "Bengaluru Metropolitan Suburb",
    "districtId": "d-bellandur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Bellandur is an active urban economic center in Karnataka with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-t-nagar",
    "slug": "t-nagar",
    "name": "T Nagar",
    "state": "Tamil Nadu",
    "region": "Chennai Metropolitan Suburb",
    "districtId": "d-t-nagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "T Nagar is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-velachery",
    "slug": "velachery",
    "name": "Velachery",
    "state": "Tamil Nadu",
    "region": "Chennai Metropolitan Suburb",
    "districtId": "d-velachery",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Velachery is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-anna-nagar",
    "slug": "anna-nagar",
    "name": "Anna Nagar",
    "state": "Tamil Nadu",
    "region": "Chennai Metropolitan Suburb",
    "districtId": "d-anna-nagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Anna Nagar is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-guindy",
    "slug": "guindy",
    "name": "Guindy",
    "state": "Tamil Nadu",
    "region": "Chennai Metropolitan Suburb",
    "districtId": "d-guindy",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Guindy is an active urban economic center in Tamil Nadu with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hitec-city",
    "slug": "hitec-city",
    "name": "HITEC City",
    "state": "Telangana",
    "region": "Hyderabad Metropolitan Suburb",
    "districtId": "d-hitec-city",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "HITEC City is an active urban economic center in Telangana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-gachibowli",
    "slug": "gachibowli",
    "name": "Gachibowli",
    "state": "Telangana",
    "region": "Hyderabad Metropolitan Suburb",
    "districtId": "d-gachibowli",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Gachibowli is an active urban economic center in Telangana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-madhapur",
    "slug": "madhapur",
    "name": "Madhapur",
    "state": "Telangana",
    "region": "Hyderabad Metropolitan Suburb",
    "districtId": "d-madhapur",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Madhapur is an active urban economic center in Telangana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kukatpally",
    "slug": "kukatpally",
    "name": "Kukatpally",
    "state": "Telangana",
    "region": "Hyderabad Metropolitan Suburb",
    "districtId": "d-kukatpally",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kukatpally is an active urban economic center in Telangana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-banjara-hills",
    "slug": "banjara-hills",
    "name": "Banjara Hills",
    "state": "Telangana",
    "region": "Hyderabad Metropolitan Suburb",
    "districtId": "d-banjara-hills",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Banjara Hills is an active urban economic center in Telangana with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-kothrud",
    "slug": "kothrud",
    "name": "Kothrud",
    "state": "Maharashtra",
    "region": "Pune Metropolitan Suburb",
    "districtId": "d-kothrud",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Kothrud is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hadapsar",
    "slug": "hadapsar",
    "name": "Hadapsar",
    "state": "Maharashtra",
    "region": "Pune Metropolitan Suburb",
    "districtId": "d-hadapsar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hadapsar is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-wakad",
    "slug": "wakad",
    "name": "Wakad",
    "state": "Maharashtra",
    "region": "Pune Metropolitan Suburb",
    "districtId": "d-wakad",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Wakad is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-hinjewadi",
    "slug": "hinjewadi",
    "name": "Hinjewadi",
    "state": "Maharashtra",
    "region": "Pune Metropolitan Suburb",
    "districtId": "d-hinjewadi",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Hinjewadi is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-viman-nagar",
    "slug": "viman-nagar",
    "name": "Viman Nagar",
    "state": "Maharashtra",
    "region": "Pune Metropolitan Suburb",
    "districtId": "d-viman-nagar",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Viman Nagar is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  },
  {
    "id": "loc-baner",
    "slug": "baner",
    "name": "Baner",
    "state": "Maharashtra",
    "region": "Pune Metropolitan Suburb",
    "districtId": "d-baner",
    "minShiftRate": 250,
    "indexabilityStatus": "eligible",
    "context": "Baner is an active urban economic center in Maharashtra with strong local demand for skilled home service technicians, commercial helpers, and daily gig workers."
  }
];

export const CITY_LOCALITIES_MAP: Record<string, { name: string; popular: boolean }[]> = {
  "kolkata": [
    {
      "name": "Salt Lake (Sector I-V)",
      "popular": true
    },
    {
      "name": "New Town & Action Area",
      "popular": true
    },
    {
      "name": "Howrah & Shibpur",
      "popular": true
    },
    {
      "name": "Barrackpore & Titagarh",
      "popular": true
    },
    {
      "name": "Dum Dum & Airport",
      "popular": true
    },
    {
      "name": "Behala & Taratala",
      "popular": true
    },
    {
      "name": "Jadavpur & Garia",
      "popular": true
    },
    {
      "name": "Rajarhat & Chinar Park",
      "popular": true
    },
    {
      "name": "Park Street & Camac St",
      "popular": true
    },
    {
      "name": "Ballygunge & Gariahat",
      "popular": true
    },
    {
      "name": "Alipore & New Alipore",
      "popular": true
    },
    {
      "name": "Burrabazar & Posta",
      "popular": true
    },
    {
      "name": "Dankuni Logistics Terminus",
      "popular": true
    },
    {
      "name": "Barasat & Madhyamgram",
      "popular": false
    },
    {
      "name": "Sodepur & Khardaha",
      "popular": false
    },
    {
      "name": "Tollygunge & Kudghat",
      "popular": false
    },
    {
      "name": "Kasba & Ruby Connector",
      "popular": false
    },
    {
      "name": "Ultadanga & Kankurgachi",
      "popular": false
    },
    {
      "name": "Shyambazar & Bagbazar",
      "popular": false
    },
    {
      "name": "Bhowanipore & Kalighat",
      "popular": false
    },
    {
      "name": "Sealdah & Entally",
      "popular": false
    },
    {
      "name": "Budge Budge & Maheshtala",
      "popular": false
    },
    {
      "name": "Sonarpur & Baruipur",
      "popular": false
    },
    {
      "name": "Dhulagarh & Sankrail",
      "popular": false
    }
  ],
  "barrackpore": [
    {
      "name": "Talpukur & Math Para",
      "popular": true
    },
    {
      "name": "Anandapuri & Station Rd",
      "popular": true
    },
    {
      "name": "Palta & Bengal Enamel",
      "popular": true
    },
    {
      "name": "Titagarh & BT Road",
      "popular": true
    },
    {
      "name": "Monirampore & Riverside",
      "popular": true
    },
    {
      "name": "Khardaha & Rahara",
      "popular": true
    },
    {
      "name": "Sukchar & Panihati",
      "popular": true
    },
    {
      "name": "Sodepur & HB Town",
      "popular": true
    },
    {
      "name": "Agarpara & Station Rd",
      "popular": false
    },
    {
      "name": "Shyamnagar & Feeder Rd",
      "popular": false
    },
    {
      "name": "Ichapore & Rifle Factory Area",
      "popular": false
    },
    {
      "name": "Naihati & Ghoshpara",
      "popular": false
    },
    {
      "name": "Kankinara & Bhatpara",
      "popular": false
    },
    {
      "name": "Barasat Road Corridor",
      "popular": false
    },
    {
      "name": "Madhyamgram & Jessore Rd",
      "popular": false
    },
    {
      "name": "Barrackpore Cantonment",
      "popular": false
    }
  ],
  "howrah": [
    {
      "name": "Shibpur & Mandirtala",
      "popular": true
    },
    {
      "name": "Howrah Station & Golabari",
      "popular": true
    },
    {
      "name": "Salkia & Bandhaghat",
      "popular": true
    },
    {
      "name": "Bally & Belur",
      "popular": true
    },
    {
      "name": "Liluah & Don Bosco Area",
      "popular": true
    },
    {
      "name": "Santragachi & Kona Expressway",
      "popular": true
    },
    {
      "name": "Dhulagarh Truck Terminal",
      "popular": true
    },
    {
      "name": "Sankrail Industrial Park",
      "popular": true
    },
    {
      "name": "Uluberia Industrial Area",
      "popular": false
    },
    {
      "name": "Domjur & Salap Junction",
      "popular": false
    },
    {
      "name": "Mourigram & Andul",
      "popular": false
    },
    {
      "name": "Bagnan Commercial Hub",
      "popular": false
    }
  ],
  "mumbai": [
    {
      "name": "Andheri East (MIDC / SEEPZ)",
      "popular": true
    },
    {
      "name": "Andheri West (Lokhandwala)",
      "popular": true
    },
    {
      "name": "Bandra West & Bandra East",
      "popular": true
    },
    {
      "name": "BKC (Bandra Kurla Complex)",
      "popular": true
    },
    {
      "name": "Borivali West & East",
      "popular": true
    },
    {
      "name": "Goregaon East & West",
      "popular": true
    },
    {
      "name": "Malad (Mindspace / West)",
      "popular": true
    },
    {
      "name": "Kandivali East & West",
      "popular": true
    },
    {
      "name": "Powai & Hiranandani",
      "popular": true
    },
    {
      "name": "Ghatkopar East & West",
      "popular": true
    },
    {
      "name": "Dadar & Shivaji Park",
      "popular": true
    },
    {
      "name": "Kurla & Phoenix Marketcity",
      "popular": true
    },
    {
      "name": "Chembur & Tilak Nagar",
      "popular": false
    },
    {
      "name": "Thane West (Ghodbunder Rd)",
      "popular": true
    },
    {
      "name": "Thane East & Wagle Estate",
      "popular": true
    },
    {
      "name": "Navi Mumbai (Vashi / Sanpada)",
      "popular": true
    },
    {
      "name": "Navi Mumbai (Nerul / Belapur)",
      "popular": true
    },
    {
      "name": "Navi Mumbai (Airoli / Mahape)",
      "popular": true
    },
    {
      "name": "Panvel & Khandeshwar",
      "popular": false
    },
    {
      "name": "Kalyan & Dombivli",
      "popular": false
    },
    {
      "name": "Mira Road & Bhayandar",
      "popular": false
    },
    {
      "name": "Bhiwandi Logistics Hub",
      "popular": false
    }
  ],
  "delhi-ncr": [
    {
      "name": "Connaught Place & Central Delhi",
      "popular": true
    },
    {
      "name": "Dwarka (Sector 6-21)",
      "popular": true
    },
    {
      "name": "Rohini (Sector 3-18)",
      "popular": true
    },
    {
      "name": "Saket & South Ext",
      "popular": true
    },
    {
      "name": "Laxmi Nagar & Preet Vihar",
      "popular": true
    },
    {
      "name": "Janakpuri & Uttam Nagar",
      "popular": true
    },
    {
      "name": "Karol Bagh & Rajendra Nagar",
      "popular": true
    },
    {
      "name": "Pitampura & Netaji Subhash Place",
      "popular": true
    },
    {
      "name": "Okhla Industrial Area (Ph I-III)",
      "popular": true
    },
    {
      "name": "Noida Sector 18 & Atta",
      "popular": true
    },
    {
      "name": "Noida Sector 62 & 63 Hub",
      "popular": true
    },
    {
      "name": "Greater Noida (Pari Chowk)",
      "popular": false
    },
    {
      "name": "Gurgaon Cyber City & DLF",
      "popular": true
    },
    {
      "name": "Gurgaon Sector 29 & 44",
      "popular": true
    },
    {
      "name": "Gurgaon Sohna Road & Golf Course",
      "popular": true
    },
    {
      "name": "Manesar IMT Industrial Belt",
      "popular": false
    },
    {
      "name": "Faridabad (Sector 15-28)",
      "popular": false
    },
    {
      "name": "Ghaziabad (Indirapuram / Vaishali)",
      "popular": false
    }
  ],
  "bengaluru": [
    {
      "name": "Koramangala (Block 1-8)",
      "popular": true
    },
    {
      "name": "Indiranagar & 100ft Road",
      "popular": true
    },
    {
      "name": "Whitefield & ITPL",
      "popular": true
    },
    {
      "name": "HSR Layout (Sector 1-7)",
      "popular": true
    },
    {
      "name": "Electronic City (Phase 1 & 2)",
      "popular": true
    },
    {
      "name": "Jayanagar & JP Nagar",
      "popular": true
    },
    {
      "name": "Marathahalli & Outer Ring Rd",
      "popular": true
    },
    {
      "name": "Bellandur & Sarjapur Rd",
      "popular": true
    },
    {
      "name": "BTM Layout & Silk Board",
      "popular": true
    },
    {
      "name": "Hebbal & Manyata Tech Park",
      "popular": true
    },
    {
      "name": "Yelahanka & New Town",
      "popular": false
    },
    {
      "name": "Rajajinagar & Malleshwaram",
      "popular": false
    },
    {
      "name": "Banashankari & Basavanagudi",
      "popular": false
    },
    {
      "name": "Peenya Industrial Area",
      "popular": false
    },
    {
      "name": "Kalyan Nagar & Kammanahalli",
      "popular": false
    }
  ],
  "hyderabad": [
    {
      "name": "HITEC City & Cyber Towers",
      "popular": true
    },
    {
      "name": "Gachibowli & Financial District",
      "popular": true
    },
    {
      "name": "Madhapur & Kavuri Hills",
      "popular": true
    },
    {
      "name": "Kondapur & Botanical Garden",
      "popular": true
    },
    {
      "name": "Banjara Hills & Jubilee Hills",
      "popular": true
    },
    {
      "name": "Kukatpally & KPHB Colony",
      "popular": true
    },
    {
      "name": "Ameerpet & SR Nagar",
      "popular": true
    },
    {
      "name": "Begumpet & Somajiguda",
      "popular": true
    },
    {
      "name": "Secunderabad Station & Marredpally",
      "popular": true
    },
    {
      "name": "Miyapur & Chandanagar",
      "popular": false
    },
    {
      "name": "Dilsukhnagar & Kothapet",
      "popular": false
    },
    {
      "name": "Charminar & Old City",
      "popular": false
    },
    {
      "name": "Uppal & Habsiguda",
      "popular": false
    },
    {
      "name": "LB Nagar & Nagole",
      "popular": false
    },
    {
      "name": "Manikonda & Puppalaguda",
      "popular": false
    }
  ],
  "pune": [
    {
      "name": "Hinjewadi (Phase 1, 2, 3)",
      "popular": true
    },
    {
      "name": "Kothrud & Karve Nagar",
      "popular": true
    },
    {
      "name": "Viman Nagar & Airport Rd",
      "popular": true
    },
    {
      "name": "Hadapsar & Magarpatta City",
      "popular": true
    },
    {
      "name": "Baner & Balewadi High Street",
      "popular": true
    },
    {
      "name": "Wakad & Vishal Nagar",
      "popular": true
    },
    {
      "name": "Aundh & Pashan",
      "popular": true
    },
    {
      "name": "Shivaji Nagar & FC Road",
      "popular": true
    },
    {
      "name": "Pimpri & Chinchwad Auto Hub",
      "popular": true
    },
    {
      "name": "Kharadi & EON IT Park",
      "popular": true
    },
    {
      "name": "Koregaon Park & Kalyani Nagar",
      "popular": false
    },
    {
      "name": "Katraj & Dhankawadi",
      "popular": false
    },
    {
      "name": "Bhosari MIDC Industrial Area",
      "popular": false
    },
    {
      "name": "Chakan Industrial Zone",
      "popular": false
    }
  ],
  "ahmedabad": [
    {
      "name": "SG Highway Commercial Belt",
      "popular": true
    },
    {
      "name": "Satellite & Shivranjani",
      "popular": true
    },
    {
      "name": "Vastrapur & IIM Road",
      "popular": true
    },
    {
      "name": "Navrangpura & CG Road",
      "popular": true
    },
    {
      "name": "Bodakdev & Judges Bungalow",
      "popular": true
    },
    {
      "name": "Prahlad Nagar & Anand Nagar",
      "popular": true
    },
    {
      "name": "Maninagar & Kankaria",
      "popular": true
    },
    {
      "name": "Chandkheda & Motera",
      "popular": true
    },
    {
      "name": "Bopal & South Bopal",
      "popular": false
    },
    {
      "name": "Gota & New SG Road",
      "popular": false
    },
    {
      "name": "Naroda GIDC Industrial Belt",
      "popular": false
    },
    {
      "name": "Sanand Auto Industrial Belt",
      "popular": false
    },
    {
      "name": "Thaltej & Shilaj",
      "popular": false
    }
  ],
  "chennai": [
    {
      "name": "T Nagar & Pondy Bazaar",
      "popular": true
    },
    {
      "name": "Velachery & Phoenix Marketcity",
      "popular": true
    },
    {
      "name": "Anna Nagar & Shanti Colony",
      "popular": true
    },
    {
      "name": "Adyar & Besant Nagar",
      "popular": true
    },
    {
      "name": "Guindy Industrial Estate",
      "popular": true
    },
    {
      "name": "OMR IT Corridor & Thoraipakkam",
      "popular": true
    },
    {
      "name": "Sholinganallur Junction",
      "popular": true
    },
    {
      "name": "Tambaram & Chromepet",
      "popular": true
    },
    {
      "name": "Porur & Ramapuram",
      "popular": false
    },
    {
      "name": "Mylapore & Mandaveli",
      "popular": false
    },
    {
      "name": "Nungambakkam & Sterling Rd",
      "popular": false
    },
    {
      "name": "Perambur & Kolathur",
      "popular": false
    }
  ],
  "jaipur": [
    {
      "name": "Malviya Nagar & GT Mall",
      "popular": true
    },
    {
      "name": "Mansarovar & Madhyam Marg",
      "popular": true
    },
    {
      "name": "Vaishali Nagar & Amrapali",
      "popular": true
    },
    {
      "name": "Raja Park & Tilak Nagar",
      "popular": true
    },
    {
      "name": "C-Scheme & MI Road",
      "popular": true
    },
    {
      "name": "Tonk Road & Sitapura Industrial",
      "popular": true
    },
    {
      "name": "Jagatpura & Pratap Nagar",
      "popular": true
    },
    {
      "name": "Ajmer Road & DCM",
      "popular": false
    },
    {
      "name": "Vidhyadhar Nagar & Sikar Rd",
      "popular": false
    },
    {
      "name": "Sanganer Textile & Airport Zone",
      "popular": false
    }
  ],
  "lucknow": [
    {
      "name": "Gomti Nagar & Patrakarpuram",
      "popular": true
    },
    {
      "name": "Hazratganj & Vidhan Sabha",
      "popular": true
    },
    {
      "name": "Alambagh & Transport Nagar",
      "popular": true
    },
    {
      "name": "Indira Nagar & Munshipulia",
      "popular": true
    },
    {
      "name": "Mahanagar & Gole Market",
      "popular": true
    },
    {
      "name": "Aliganj & Kapoorthala",
      "popular": true
    },
    {
      "name": "Ashiyana & Bangla Bazar",
      "popular": true
    },
    {
      "name": "Chinhat Industrial Area",
      "popular": false
    },
    {
      "name": "Charbagh & Station Rd",
      "popular": false
    },
    {
      "name": "Aminabad Commercial Market",
      "popular": false
    }
  ],
  "patna": [
    {
      "name": "Boring Road & Chauraha",
      "popular": true
    },
    {
      "name": "Kankarbagh Main Road",
      "popular": true
    },
    {
      "name": "Danapur & Khagaul",
      "popular": true
    },
    {
      "name": "Bailey Road & Rupaspur",
      "popular": true
    },
    {
      "name": "Fraser Road & Dak Bungalow",
      "popular": true
    },
    {
      "name": "Rajendra Nagar & Stadium Area",
      "popular": true
    },
    {
      "name": "Patliputra Industrial Area",
      "popular": true
    },
    {
      "name": "Ashiana Nagar & Digha",
      "popular": false
    },
    {
      "name": "Exhibition Road & Gandhi Maidan",
      "popular": false
    }
  ],
  "bhubaneswar": [
    {
      "name": "Saheed Nagar & Vani Vihar",
      "popular": true
    },
    {
      "name": "Chandrasekharpur & Infocity",
      "popular": true
    },
    {
      "name": "Patia & KIIT Square",
      "popular": true
    },
    {
      "name": "Nayapalli & IRC Village",
      "popular": true
    },
    {
      "name": "Jayadev Vihar & Ekamra",
      "popular": true
    },
    {
      "name": "Khandagiri & Aiginia",
      "popular": true
    },
    {
      "name": "Rasulgarh Industrial Area",
      "popular": true
    },
    {
      "name": "Mancheswar Industrial Estate",
      "popular": false
    }
  ]
};

export function getB2BServiceBySlug(slug: string) {
  return B2B_WORKFORCE_SERVICES.find((s) => s.slug === slug);
}

export function getB2BRoleBySlug(slug: string) {
  return B2B_WORKER_ROLES.find((r) => r.slug === slug);
}

export function getB2BLocationBySlug(slug: string) {
  return B2B_LOCATION_HUBS.find((l) => l.slug === slug);
}
