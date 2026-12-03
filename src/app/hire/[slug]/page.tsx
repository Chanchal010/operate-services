import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ITILandingTemplate from '@/components/iti/ITILandingTemplate';
import {
  ITI_CITY_HUBS,
  getITICityBySlug,
  buildLocalizedContextBlocks,
  type ITICityHub,
} from '@/data/itiGeoDirectory';
import { ITI_TRADES, getITITradeBySlug, type ITITradeProfile } from '@/data/itiTrades';
import { siteConfig } from '@/lib/config';
import {
  buildITIMetaDescription,
  buildITIMetaTitle,
  buildLocalizedITIFaqs,
} from '@/lib/itiContentHelpers';
import { buildITIServiceGraph } from '@/lib/seo/itiSchemas';

export const dynamicParams = true;

interface ParsedHireRoute {
  trade: ITITradeProfile;
  city?: ITICityHub;
  locality?: { slug: string; name: string; focus: string };
}

function resolveHireSlug(rawSlug: string): ParsedHireRoute | null {
  const s = rawSlug.toLowerCase();
  if (!s.startsWith('iti-')) return null;

  const inIdx = s.indexOf('-in-');
  if (inIdx === -1) {
    const trade = getITITradeBySlug(s.slice(4));
    return trade ? { trade } : null;
  }

  const tradePart = s.slice(4, inIdx);
  const locationPart = s.slice(inIdx + 4);
  const trade = getITITradeBySlug(tradePart);
  if (!trade || !locationPart) return null;

  // 1. Direct city match: e.g. iti-electrician-in-kolkata
  const exactCity = getITICityBySlug(locationPart);
  if (exactCity) return { trade, city: exactCity };

  // 2. Micro-locality + city suffix match: e.g. iti-cnc-vmc-machine-operator-in-peenya-bengaluru
  for (const city of ITI_CITY_HUBS) {
    const citySuffix = `-${city.slug}`;
    if (locationPart.endsWith(citySuffix)) {
      const locSlug = locationPart.slice(0, locationPart.length - citySuffix.length);
      const locObj = city.microLocalities.find((ml) => ml.slug === locSlug);
      if (locObj) return { trade, city, locality: locObj };
    }
  }

  return null;
}

export async function generateStaticParams() {
  const out: Array<{ slug: string }> = [];
  // National direct-hire trade hubs (40)
  for (const t of ITI_TRADES) {
    out.push({ slug: `iti-${t.slug}` });
  }
  // Top Phase-1 city direct-hire pages (20)
  for (const c of ITI_CITY_HUBS.filter((x) => x.phase === 1 && x.tier === 1).slice(0, 5)) {
    for (const t of ITI_TRADES.slice(0, 4)) {
      out.push({ slug: `iti-${t.slug}-in-${c.slug}` });
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const parsed = resolveHireSlug(slug);
  if (!parsed) return {};

  const { trade, city, locality } = parsed;
  const locText = locality ? `${locality.name}, ${city!.name}` : city ? city.name : 'India';

  return {
    title: buildITIMetaTitle(`Hire ${trade.name} in ${locText} | ₹0 Brokerage Direct`),
    description: buildITIMetaDescription(
      `Hire verified ${trade.name} in ${locText} directly at ₹0 brokerage. NCVT/SCVT vetted talent, Aadhaar eKYC, local ITI checks & optional CLRA payroll.`
    ),
    alternates: { canonical: `${siteConfig.url}/hire/${slug}` },
  };
}

export default async function DirectHireITIPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = resolveHireSlug(slug);
  if (!parsed) notFound();

  const { trade, city, locality } = parsed;
  const locText = locality ? `${locality.name}, ${city!.name}` : city ? `${city.name}, ${city.stateName}` : 'India';
  const primaryCity = city || ITI_CITY_HUBS[0];
  const localized = city
    ? buildLocalizedContextBlocks(city, trade.name)
    : {
        operationalDemandNarrative: `Across India's manufacturing hubs, workshops and facilities lose weeks vetting unverified technicians through commission agents. OperateServices connects employers directly with pre-tested ${trade.name} professionals at ₹0 brokerage, with optional full-compliance CLRA payroll scaling.`,
        deploymentHighlight: 'Pan-India Zero-Brokerage ITI Connect & Enterprise Scale',
        localComplianceNote: `Direct SME hires carry verified NCVT/SCVT credentials and Aadhaar KYC; scale anytime to full EPF, ESIC, and CLRA Form-VI contracting.`,
      };

  const pageUrl = `/hire/${slug}`;
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'ITI Technical Manpower', url: '/iti-technical-manpower' },
    { name: `Hire ${trade.name}`, url: `/hire/iti-${trade.slug}` },
    ...(city ? [{ name: locality ? locality.name : city.name, url: pageUrl }] : []),
  ];
  const faqs = buildLocalizedITIFaqs({ trade, city, variant: 'direct-hire' });
  const jsonLdGraph = buildITIServiceGraph({
    pageUrl,
    title: `Hire Verified ${trade.name} in ${locText} — ₹0 Brokerage`,
    description: trade.directAnswerSummary,
    trade,
    city,
    isDirectHire: true,
    crumbs,
    faqs,
  });

  return (
    <ITILandingTemplate
      mode="direct-hire"
      crumbs={crumbs}
      badge={`₹0 Brokerage Direct Hire · ${trade.ncvtScvtCode} · ${city ? `${city.verifiedTechCount}+ Vetted Nearby` : 'Pan-India Bench'}`}
      h1Title={`Hire Verified ${trade.name} in ${locality ? `${locality.name}, ${city!.name}` : city ? city.name : 'India'}`}
      subtitle={`Skip local middlemen and placement commissions. Connect directly with practical-tested, NCVT/SCVT-verified ${trade.name} professionals ${city ? `near ${city.estates[0]} (${city.name})` : 'across 40+ industrial cities'}—or deploy under managed CLRA payroll.`}
      trade={trade}
      city={city}
      localityName={locality?.name}
      directAnswer60w={`Hire vetted ${trade.name} talent in ${locText} directly through OperateServices at ₹0 brokerage and zero agent commission. Candidates hold ${trade.ncvtScvtCode} verification, Aadhaar eKYC, and workshop equipment screening (${trade.capabilityMatrix[0]?.equipmentAndSkills}), with seamless upgrade to full CLRA EPF/ESIC contract staffing.`}
      localizedDemandNarrative={
        locality
          ? `${locality.focus} demands reliable shift continuity across ${locality.name}, ${city!.name}. ${localized.operationalDemandNarrative}`
          : localized.operationalDemandNarrative
      }
      deploymentHighlight={locality ? `${locality.name} Direct Industrial Demand` : localized.deploymentHighlight}
      localComplianceNote={localized.localComplianceNote}
      nearbyITIs={primaryCity.nearbyITIs}
      estates={locality ? [locality.name, ...primaryCity.estates.slice(0, 4)] : primaryCity.estates}
      faqs={faqs}
      jsonLdGraph={jsonLdGraph}
    />
  );
}
