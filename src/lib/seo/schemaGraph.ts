/**
 * src/lib/seo/schemaGraph.ts
 * Master JSON-LD Schema Factory for OperateServices
 * Assembles single coherent @graph entities with relational @id links
 * Powers Google Rich Snippets, Google for Jobs, and Generative AI Answer Engines
 */

import { IndustrialCorridor } from '@/data/industrialCorridors';
import { IndustrialRole } from '@/data/industrialRoles';
import { IndustrialService } from '@/data/industrialServices';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://operateservices.com';
export const ENTITY_ORG_ID = `${SITE_URL}/#organization`;
export const ENTITY_WEBSITE_ID = `${SITE_URL}/#website`;

/** Safe JSON-LD serializer preventing </script> XSS injection */
export function serializeJsonLd(obj: object): string {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e');
}

/** Root Organization & Corporate Schema */
export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@id': ENTITY_ORG_ID,
    '@type': ['Organization', 'EmploymentAgency', 'LocalBusiness'],
    name: 'OperateServices',
    legalName: 'OperateServices Enterprise Workforce & Security Pvt. Ltd.',
    alternateName: 'OperateServices PSARA Security, IFM & B2B Manpower',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/operateservices_logo.webp`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}/images/operateservices_logo.webp`,
    description: 'Enterprise B2B PSARA industrial security, Integrated Facility Management (IFM), and bulk warehouse/factory staffing across West Bengal (Kolkata, Dankuni, Uluberia, Haldia, Durgapur) and 852+ Pan-India industrial corridors.',
    email: 'contact@operateservices.com',
    telephone: '+91-33-4000-8900',
    priceRange: '₹₹',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:30',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot 14, Block EN, Sector V, Salt Lake Electronics Complex',
      addressLocality: 'Kolkata',
      addressRegion: 'WB',
      postalCode: '700091',
      addressCountry: 'IN',
    },
    knowsAbout: [
      'PSARA Licensed Industrial & Gate Security Guards',
      'Integrated Facility Management (IFM) & Mechanized Housekeeping',
      'Bulk Warehouse Loading, Hamali & Reach Truck Staffing',
      'CLRA Act Form V, EPF Section 7A & ESIC Statutory Payroll Shield',
      'ITI HT/LT Electrical, HVAC Chiller & Plant Utility Maintenance',
      'West Bengal Zone A/B, Maharashtra & Karnataka Minimum Wage Compliance',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91-33-4000-8900',
        contactType: 'enterprise B2B procurement',
        areaServed: 'IN',
        availableLanguage: ['English', 'Bengali', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-33-4000-8900',
        contactType: '24x7 QRT & guard deployment desk',
        areaServed: 'IN',
        availableLanguage: ['English', 'Bengali', 'Hindi'],
      },
    ],
    sameAs: [
      'https://www.linkedin.com/company/operateservices',
      'https://twitter.com/operateservices',
      'https://github.com/Chanchal010/operate-services',
    ],
  };
}

/** Breadcrumbs Schema */
export function buildBreadcrumbSchema(crumbs: { name: string; url: string }[], currentUrl: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${currentUrl}#breadcrumb`,
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: crumb.url.startsWith('http') ? crumb.url : `${SITE_URL}${crumb.url}`,
    })),
  };
}

/** FAQPage Schema */
export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/** Google for Jobs Schema: Role + Corridor JobPosting */
export function buildJobPostingSchema({
  role,
  corridor,
  canonicalUrl,
}: {
  role: IndustrialRole;
  corridor: IndustrialCorridor;
  canonicalUrl: string;
}) {
  const minWage = Math.max(role.baseHourlyRange.min, corridor.wageBenchmark.minHourly);
  const maxWage = Math.max(role.baseHourlyRange.max, corridor.wageBenchmark.maxHourly);
  const now = new Date();
  const datePosted = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const validThrough = new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return {
    '@type': 'JobPosting',
    '@id': `${canonicalUrl}#jobposting`,
    title: `${role.title} — ${corridor.name}`,
    description: `<h3>Active B2B Deployment: ${role.title} in ${corridor.name} (${corridor.stateCode})</h3>
      <p>OperateServices is actively deploying vetted ${role.title} across factories, 3PL parks, and campuses in ${corridor.name}. Key deployment zones include ${corridor.keyZones.slice(0, 3).join(', ')}.</p>
      <h4>Guaranteed Statutory Pay &amp; Benefits:</h4>
      <ul>
        <li>Monthly Pay: ₹${minWage.toLocaleString('en-IN')} – ₹${maxWage.toLocaleString('en-IN')}/month (Direct Bank NEFT with Statutory EPF 13% &amp; ESIC 3.25%)</li>
        <li>Day-1 ESIC cashless medical cover, UAN EPF portability, and WB/State Minimum Wage adherence</li>
        <li>Paid Overtime at 2.0x statutory schedule &amp; safety PPE gear provided</li>
      </ul>
      <h4>Key Responsibilities:</h4>
      <ul>
        ${role.responsibilities.map((r) => `<li>${r}</li>`).join('')}
      </ul>
      <h4>Required Credentials:</h4>
      <ul>
        ${role.certifications.map((c) => `<li>${c}</li>`).join('')}
        ${role.oshaRequired.map((o) => `<li>${o}</li>`).join('')}
      </ul>`,
    datePosted,
    validThrough,
    employmentType: 'FULL_TIME',
    directApply: true,
    hiringOrganization: {
      '@type': 'Organization',
      '@id': ENTITY_ORG_ID,
      name: 'OperateServices',
      sameAs: SITE_URL,
      logo: `${SITE_URL}/images/operateservices_logo.webp`,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: corridor.metroArea,
        addressRegion: corridor.stateCode,
        addressCountry: 'IN',
      },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'INR',
      value: {
        '@type': 'QuantitativeValue',
        minValue: minWage,
        maxValue: maxWage,
        unitText: 'MONTH',
      },
    },
    industry: role.category,
    occupationalCategory: role.socCode,
    qualifications: role.certifications.join(', '),
    responsibilities: role.responsibilities.join('; '),
    applicantLocationRequirements: {
      '@type': 'Country',
      name: 'India',
    },
  };
}

/** B2B Service Schema for Solutions + Corridor Matrix */
export function buildServiceSchema({
  service,
  corridor,
  canonicalUrl,
}: {
  service: IndustrialService;
  corridor: IndustrialCorridor;
  canonicalUrl: string;
}) {
  return {
    '@type': 'Service',
    '@id': `${canonicalUrl}#service`,
    name: `${service.name} across ${corridor.name}`,
    serviceType: service.name,
    category: service.category,
    description: service.description,
    provider: {
      '@id': ENTITY_ORG_ID,
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: `${corridor.name}, ${corridor.state}`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.shortName} Deployment Options`,
      itemListElement: service.kpisGuaranteed.map((kpi, idx) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: kpi,
        },
        position: idx + 1,
      })),
    },
  };
}

/** E-E-A-T Person Author / Editorial Reviewer Schema */
export function buildPersonAuthorSchema({
  name,
  jobTitle,
  description,
  url = `${SITE_URL}/about-us#leadership`,
}: {
  name: string;
  jobTitle: string;
  description: string;
  url?: string;
}) {
  return {
    '@type': 'Person',
    '@id': `${url}#author-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name,
    jobTitle,
    description,
    url,
    worksFor: {
      '@id': ENTITY_ORG_ID,
    },
  };
}
