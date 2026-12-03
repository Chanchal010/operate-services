/**
 * src/lib/seo/pageMetadata.ts
 * Centralized Metadata Factory for Next.js App Router
 */

import type { Metadata } from 'next';
import { IndustrialCorridor } from '@/data/industrialCorridors';
import { IndustrialRole } from '@/data/industrialRoles';
import { IndustrialService } from '@/data/industrialServices';
import { SITE_URL } from './schemaGraph';

export function buildRoleCorridorMetadata(role: IndustrialRole, corridor: IndustrialCorridor): Metadata {
  const minWage = Math.max(role.baseHourlyRange.min, corridor.wageBenchmark.minHourly);
  const maxWage = Math.max(role.baseHourlyRange.max, corridor.wageBenchmark.maxHourly);
  const canonicalUrl = `${SITE_URL}/careers/${role.slug}/${corridor.slug}`;

  const title = `${role.title} in ${corridor.name} | ₹${minWage.toLocaleString('en-IN')}–₹${maxWage.toLocaleString('en-IN')}/mo`;
  const description = `Active B2B deployment for ${role.title} in ${corridor.name}, ${corridor.stateCode}. Servicing industrial facilities across ${corridor.keyZones.slice(0, 2).join(' and ')}. Statutory pay ₹${minWage.toLocaleString('en-IN')} to ₹${maxWage.toLocaleString('en-IN')}/mo with EPF & ESIC.`;
  const keywords = `${role.title} ${corridor.name}, ${role.shortTitle} ${corridor.stateCode}, industrial ${role.shortTitle} ${corridor.metroArea}, ${corridor.slug}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'OperateServices',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/images/operateservices_logo.webp`,
          width: 512,
          height: 512,
          alt: `${role.title} in ${corridor.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    other: {
      audience: 'Tradespeople & Industrial Job Seekers',
      'search-intent': 'Local Job Transaction',
    },
  };
}

export function buildServiceCorridorMetadata(service: IndustrialService, corridor: IndustrialCorridor): Metadata {
  const canonicalUrl = `${SITE_URL}/solutions/${service.slug}/${corridor.slug}`;
  const title = `${service.name} in ${corridor.name} | Enterprise Workforce`;
  const description = `Deploy trade-tested ${service.shortName} across ${corridor.name}, ${corridor.stateCode}. Rapid ${corridor.deploymentSlaHours}h SLA response, guaranteed CLRA Form-VI, Factories Act OH&S, EPF/ESIC compliance, and dedicated on-site supervision for facilities in ${corridor.keyZones.slice(0, 2).join(' and ')}.`;
  const keywords = `${service.name} ${corridor.name}, ${service.shortName} supplier ${corridor.stateCode}, industrial staffing ${corridor.metroArea}, workforce solutions ${corridor.slug}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'OperateServices',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/images/operateservices_logo.webp`,
          width: 512,
          height: 512,
          alt: `${service.name} in ${corridor.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    other: {
      audience: 'Enterprise Plant Managers & Procurement Directors',
      'search-intent': 'Commercial Staffing Procurement',
    },
  };
}
