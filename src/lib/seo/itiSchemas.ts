// ============================================================
// OperateServices — Production JSON-LD @graph Builders for ITI & PM-SETU Routes
// Combines Service / JobPosting + BreadcrumbList + FAQPage
// Strictly excludes PSARA, Security Guards, and unverified ISO certificates
// ============================================================

import { ENTITY_ORG_ID, ENTITY_WEBSITE_ID, SITE_URL } from './schemaGraph';
import type { ITITradeProfile } from '@/data/itiTrades';
import type { ITICityHub, IndustrialZoneProfile } from '@/data/itiGeoDirectory';

export interface CrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

function buildBreadcrumbNode(id: string, crumbs: CrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: crumbs.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: c.name,
      item: c.url.startsWith('http') ? c.url : `${SITE_URL}${c.url}`,
    })),
  };
}

function buildFaqNode(id: string, faqs: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

/** Track A (Enterprise B2B Contracting) & Track B (Direct Hire ₹0 Brokerage) @graph */
export function buildITIServiceGraph(params: {
  pageUrl: string;
  title: string;
  description: string;
  trade: ITITradeProfile;
  city?: ITICityHub;
  zone?: IndustrialZoneProfile;
  isDirectHire?: boolean;
  crumbs: CrumbItem[];
  faqs: FaqItem[];
}) {
  const fullUrl = params.pageUrl.startsWith('http') ? params.pageUrl : `${SITE_URL}${params.pageUrl}`;
  const areaServed = params.zone
    ? { '@type': 'Place', name: `${params.zone.name}, ${params.zone.cityName}, ${params.zone.stateName}` }
    : params.city
      ? { '@type': 'City', name: `${params.city.name}, ${params.city.stateName}` }
      : { '@type': 'Country', name: 'India' };

  const serviceNode = {
    '@type': 'Service',
    '@id': `${fullUrl}#service`,
    name: params.title,
    description: params.description,
    serviceType: params.isDirectHire
      ? `Zero-Brokerage Direct Hiring — ${params.trade.name} (NCVT/SCVT/PM-SETU)`
      : `Enterprise CLRA Technical Staffing — ${params.trade.name} (NCVT/SCVT/PM-SETU)`,
    provider: { '@id': ENTITY_ORG_ID },
    isPartOf: { '@id': ENTITY_WEBSITE_ID },
    areaServed,
    category: params.trade.categoryName,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: params.isDirectHire ? '0' : String(params.trade.dailyShiftRange[0]),
      description: params.isDirectHire
        ? '₹0 Brokerage Direct Verified Technician Connect for Factories, Workshops & SMEs'
        : `Daily Shift Benchmark from ₹${params.trade.dailyShiftRange[0]}/shift with statutory EPF, ESIC & CLRA compliance`,
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      serviceNode,
      buildBreadcrumbNode(`${fullUrl}#breadcrumb`, params.crumbs),
      buildFaqNode(`${fullUrl}#faq`, params.faqs),
    ],
  };
}

/** Track B (No-Consultancy Direct ITI Worker Jobs) JobPosting @graph */
export function buildITIJobPostingGraph(params: {
  pageUrl: string;
  trade: ITITradeProfile;
  city: ITICityHub;
  crumbs: CrumbItem[];
  faqs: FaqItem[];
}) {
  const fullUrl = `${SITE_URL}${params.pageUrl}`;
  const today = new Date();
  const validThrough = new Date(today.getTime() + 60 * 24 * 60 * 60 * 1000);

  const jobPostingNode = {
    '@type': 'JobPosting',
    '@id': `${fullUrl}#jobposting`,
    title: `${params.trade.name} Jobs in ${params.city.name} (Direct Verification — No Consultancy Fee)`,
    description: `${params.trade.directAnswerSummary} Workplaces across ${params.city.estates.slice(0, 3).join(', ')} with timely bank NEFT salary, ESIC medical card, and zero agent commission.`,
    datePosted: today.toISOString().split('T')[0],
    validThrough: validThrough.toISOString().split('T')[0],
    employmentType: ['FULL_TIME', 'CONTRACTOR'],
    directApply: true,
    occupationalCategory: params.trade.ncvtScvtCode,
    qualifications: `${params.trade.certificationTags.join(', ')} · Aadhaar eKYC`,
    hiringOrganization: {
      '@type': 'Organization',
      '@id': ENTITY_ORG_ID,
      name: 'OperateServices',
      sameAs: SITE_URL,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: params.city.estates[0] || params.city.name,
        addressLocality: params.city.name,
        addressRegion: params.city.stateName,
        addressCountry: 'IN',
      },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'INR',
      value: {
        '@type': 'QuantitativeValue',
        minValue: params.trade.monthlyWageRange[0],
        maxValue: params.trade.monthlyWageRange[1],
        unitText: 'MONTH',
      },
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      jobPostingNode,
      buildBreadcrumbNode(`${fullUrl}#breadcrumb`, params.crumbs),
      buildFaqNode(`${fullUrl}#faq`, params.faqs),
    ],
  };
}
