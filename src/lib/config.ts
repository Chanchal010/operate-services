// ============================================================
// OperateServices — Single Source of Truth Configuration
// All NAP (Name, Address, Phone), social, domain, and SEO data
// MUST flow from this file. Never hardcode elsewhere.
// services / cities are imported from dedicated data files.
// ============================================================

import { ACS_SERVICES } from "./services";
import { ACS_CITIES } from "./cities";

export const siteConfig = {
  // --- Brand Identity ---
  name: "OperateServices",
  shortName: "OperateServices",
  tagline: "West Bengal & Pan-India B2B Security, Facility Management & Blue-Collar Manpower",
  description:
    "OperateServices is a professionally managed, PSARA-compliant and ISO 9001:2015 certified Enterprise Security, Integrated Facility Management (IFM), and B2B Blue-Collar Manpower Outsourcing partner serving West Bengal (Kolkata, Howrah, Dankuni, Haldia, Durgapur, Siliguri) and 850+ cities Pan-India. We deploy Security Guards, Armed Guards, Corporate Housekeeping, Warehouse Loading/Unloading (Hamali), Factory Operators, Industrial Electricians, Commercial Plumbers, HVAC Technicians, and CLRA/EPF/ESIC Payroll Governance.",
  foundedYear: 2018,
  certification: "ISO 9001:2015",
  founder: "OperateServices Executive Leadership",
  gstin: "Registered Corporate Entity (West Bengal & Pan-India)",
  pan: "Corporate Entity",
  entityType: "Workforce & Facility Operations",
  statutoryTimeline:
    "Operating across West Bengal industrial belts and Pan-India commercial corridors with full CLRA Form-V Principal Employer indemnity, EPF Section 7A audit shield, ESIC 3.25% medical cover, and PSARA-compliant security supervision.",
  psaraJurisdictions: ["West Bengal", "Delhi NCR", "Jharkhand", "Maharashtra", "Karnataka"] as const,
  operationalHeadcount: "12,500+",

  // --- Domain & URLs ---
  url: "https://operateservices.com",
  apiUrl: "https://api.operateservices.com",
  legacyUrl: "https://operateservices.com",

  // --- NAP (Name, Address, Phone) — DO NOT change format, used in JSON-LD ---
  address: {
    streetAddress: "Sector V, Salt Lake Electronics Complex",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    postalCode: "700091",
    addressCountry: "IN",
  },
  phone: "+91 33 4000 8900",
  phones: [
    "+91 33 4000 8900",
    "+91 33 4000 8901",
    "+91 33 4000 8902",
  ],
  phoneDisplay: "+91 33 4000 8900 / +91 33 4000 8901",
  email: "contact@operateservices.com",
  adminEmail: "contact@operateservices.com",

  // --- Social (Official profile URLs only, never raw phone numbers) ---
  social: {
    facebook: "",
    linkedin: "",
    twitter: "",
    instagram: "",
    youtube: "",
    whatsapp: "",
  },

  // --- Geographic Coordinates (for LocalBusiness schema) ---
  geo: {
    lat: 22.5726,
    lng: 88.4317, // Salt Lake Sector V, Kolkata
  },

  // --- JSON-LD Entity IDs ---
  entityId: "https://operateservices.com/#organization",
  websiteId: "https://operateservices.com/#website",

  // --- All 17 Services from OperateServices Brochure (imported from services.ts) ---
  services: ACS_SERVICES,

  // --- 580+ Pan-India Cities (imported from cities.ts) ---
  cities: ACS_CITIES,

  // --- Stats (for hero / about section) ---
  stats: [
    { label: "Years of Excellence", value: "25+" },
    { label: "Trained Professionals", value: "5000+" },
    { label: "Pan India Presence", value: "500+" },
    { label: "Government Clients", value: "50+" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;