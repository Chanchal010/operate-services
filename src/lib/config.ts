// ============================================================
// OperateServices — Single Source of Truth Configuration
// West Bengal & Pan-India Industrial, Fabrication, Shutdown & Manufacturing Manpower
// Pure B2B Industrial, Fabrication, Shutdown, IFM & Contract Manpower Supplier
// ============================================================

import { ACS_SERVICES } from './services';
import { ACS_CITIES } from './cities';

export const siteConfig = {
  // --- Brand Identity ---
  name: 'OperateServices',
  shortName: 'OperateServices',
  tagline: 'Reliable Industrial & Manufacturing Manpower, On Demand',
  description:
    'OperateServices is a CLRA Form-VI licensed, ISO 45001:2018 & ISO 9001:2015 certified B2B Industrial & Manufacturing Manpower Supplier serving West Bengal (Durgapur, Haldia, Howrah, Dankuni, Asansol, Kolkata) and 855+ industrial hubs across India. We deploy trade-tested MIG/TIG/6G Welders, Millwright Fitters, Mechanical & Pipe Fitters, Structural Fabricators, Certified Riggers, Khalasi Gangs, Foremen, Safety/Diploma/Engineer Supervisors, Industrial Electricians, Factory Helpers, Warehouse Loaders, and zero-liability EPF/ESIC Contract Payroll.',
  foundedYear: 2018,
  certification: 'ISO 45001:2018 & ISO 9001:2015',
  founder: 'OperateServices Industrial Operations Leadership',
  gstin: 'Registered Corporate Entity (West Bengal & Pan-India)',
  pan: 'Corporate Entity',
  entityType: 'Industrial & Manufacturing Manpower Supply',
  statutoryTimeline:
    'Operating across West Bengal steel/logistics corridors and Pan-India refinery, power, and heavy engineering belts under CLRA Form-VI Labour Licenses, EPF Section 7A audit protection, ESIC 3.25% medical cover, Workmen Compensation Act 1923 & BOCW compliance.',
  operatingStates: ['West Bengal', 'Odisha', 'Jharkhand', 'Chhattisgarh', 'Gujarat', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Delhi NCR', 'Uttar Pradesh'] as const,
  operationalHeadcount: '14,500+',

  // --- Domain & URLs ---
  url: 'https://operateservices.com',
  apiUrl: 'https://api.operateservices.com',
  legacyUrl: 'https://operateservices.com',

  // --- NAP (Name, Address, Phone) ---
  address: {
    streetAddress: 'Plot 14, Block EN, Sector V, Salt Lake Electronics Complex',
    addressLocality: 'Kolkata',
    addressRegion: 'West Bengal',
    postalCode: '700091',
    addressCountry: 'IN',
  },
  phone: '+91 33 4000 8900',
  phones: [
    '+91 33 4000 8900',
    '+91 33 4000 8901',
    '+91 33 4000 8902',
  ],
  phoneDisplay: '+91 33 4000 8900 / +91 33 4000 8901',
  email: 'contact@operateservices.com',
  adminEmail: 'contact@operateservices.com',

  social: {
    facebook: '',
    linkedin: '',
    twitter: '',
    instagram: '',
    youtube: '',
    whatsapp: '',
  },

  geo: {
    lat: 22.5726,
    lng: 88.4317,
  },

  entityId: 'https://operateservices.com/#organization',
  websiteId: 'https://operateservices.com/#website',

  services: ACS_SERVICES,
  cities: ACS_CITIES,

  stats: [
    { label: 'Active Workmen & Trade Specialists', value: '14,500+' },
    { label: 'Industrial Clusters & Cities', value: '855+' },
    { label: 'West Bengal Manufacturing Hubs', value: '150+' },
    { label: 'Shutdown & Plant Mobilization SLA', value: '24–72h' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
