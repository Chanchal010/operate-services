import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ITILandingTemplate from '@/components/iti/ITILandingTemplate';
import {
  INDUSTRIAL_ZONE_PROFILES,
  getIndustrialZoneBySlug,
  getITICityBySlug,
  buildLocalizedContextBlocks,
} from '@/data/itiGeoDirectory';
import { getITITradeBySlug, ITI_TRADES } from '@/data/itiTrades';
import { siteConfig } from '@/lib/config';
import {
  buildITIMetaDescription,
  buildITIMetaTitle,
  buildLocalizedITIFaqs,
} from '@/lib/itiContentHelpers';
import { buildITIServiceGraph } from '@/lib/seo/itiSchemas';

export const dynamicParams = true;

export async function generateStaticParams() {
  return INDUSTRIAL_ZONE_PROFILES.map((z) => ({ zoneSlug: `${z.slug}-manpower` }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ zoneSlug: string }>;
}): Promise<Metadata> {
  const { zoneSlug } = await params;
  const zone = getIndustrialZoneBySlug(zoneSlug);
  if (!zone) return {};

  return {
    title: buildITIMetaTitle(`${zone.name} ITI Manpower | OperateServices`),
    description: buildITIMetaDescription(
      `Deploy verified NCVT/SCVT & PM-SETU technicians at ${zone.name}, ${zone.cityName}. CLRA Form-VI payroll, EPF/ESIC & ₹0 brokerage direct SME hiring.`
    ),
    alternates: { canonical: `${siteConfig.url}/industrial-zones/${zone.slug}-manpower` },
  };
}

export default async function IndustrialZoneManpowerPage({
  params,
}: {
  params: Promise<{ zoneSlug: string }>;
}) {
  const { zoneSlug } = await params;
  const zone = getIndustrialZoneBySlug(zoneSlug);
  if (!zone) notFound();

  const city = getITICityBySlug(zone.citySlug);
  const leadTrade = getITITradeBySlug(zone.primaryTrades[0]) || ITI_TRADES[0];
  const localized = city
    ? buildLocalizedContextBlocks(city, `${leadTrade.name} & Multi-Trade ITI Crews`)
    : {
        operationalDemandNarrative: `${zone.name} (${zone.acreageOrScale}) requires continuous industrial shift staffing across ${zone.dominantSectors.join(', ')}. OperateServices verifies NCVT/SCVT technicians directly from adjacent institutes.`,
        deploymentHighlight: zone.authorityTag,
        localComplianceNote: zone.gateComplianceNote,
      };

  const pageUrl = `/industrial-zones/${zone.slug}-manpower`;
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'ITI Technical Manpower', url: '/iti-technical-manpower' },
    { name: zone.stateName, url: `/locations/${zone.stateSlug}/iti-manpower` },
    { name: zone.name, url: pageUrl },
  ];
  const faqs = buildLocalizedITIFaqs({
    trade: leadTrade,
    city,
    zone,
    variant: 'enterprise',
  });
  const jsonLdGraph = buildITIServiceGraph({
    pageUrl,
    title: `${zone.name} Technical ITI Manpower`,
    description: `${zone.gateComplianceNote} Covering ${zone.dominantSectors.join(', ')}.`,
    trade: leadTrade,
    city,
    zone,
    crumbs,
    faqs,
  });

  return (
    <ITILandingTemplate
      mode="zone"
      crumbs={crumbs}
      badge={`${zone.authorityTag} · ${zone.verifiedTechCount}+ Local Verified Roster`}
      h1Title={`Technical & ITI Manpower for ${zone.name}`}
      subtitle={`${zone.acreageOrScale}. Rapid shift deployment of vetted ${zone.dominantSectors.join(', ')} technicians with CLRA Form-VI payroll or ₹0 brokerage direct hire.`}
      trade={leadTrade}
      city={city}
      zone={zone}
      directAnswer60w={`OperateServices supplies vetted NCVT, SCVT, and PM-SETU technical manpower directly inside ${zone.name} (${zone.cityName}, ${zone.stateName}). Covering ${zone.dominantSectors.join(', ')}, enterprises gain CLRA Form-VI & EPF/ESIC compliance while local workshops hire at ₹0 brokerage.`}
      localizedDemandNarrative={localized.operationalDemandNarrative}
      deploymentHighlight={localized.deploymentHighlight}
      localComplianceNote={`${zone.gateComplianceNote} ${localized.localComplianceNote}`}
      nearbyITIs={zone.nearbyITIs}
      estates={[zone.name, ...(city?.estates.slice(0, 4) || [])]}
      faqs={faqs}
      jsonLdGraph={jsonLdGraph}
    />
  );
}
