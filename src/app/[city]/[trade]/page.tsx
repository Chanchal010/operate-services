import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ITILandingTemplate from '@/components/iti/ITILandingTemplate';
import {
  ITI_CITY_HUBS,
  getITICityBySlug,
  buildLocalizedContextBlocks,
} from '@/data/itiGeoDirectory';
import { ITI_TRADES, getITITradeBySlug } from '@/data/itiTrades';
import { siteConfig } from '@/lib/config';
import {
  buildITIMetaDescription,
  buildITIMetaTitle,
  buildLocalizedITIFaqs,
} from '@/lib/itiContentHelpers';
import { buildITIServiceGraph } from '@/lib/seo/itiSchemas';

export const dynamicParams = true;

export async function generateStaticParams() {
  const tier1Cities = ITI_CITY_HUBS.filter((c) => c.phase === 1 && c.tier === 1).slice(0, 6);
  const priorityTrades = ITI_TRADES.slice(0, 8);
  const out: Array<{ city: string; trade: string }> = [];
  for (const c of tier1Cities) {
    for (const t of priorityTrades) {
      out.push({ city: c.slug, trade: `iti-${t.slug}-manpower` });
    }
  }
  return out;
}

function parseTradeSlug(raw: string) {
  const match = raw.toLowerCase().match(/^iti-(.+)-manpower$/);
  return match ? getITITradeBySlug(match[1]) : undefined;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string; trade: string }>;
}): Promise<Metadata> {
  const { city: citySlug, trade: tradeSlug } = await params;
  const city = getITICityBySlug(citySlug);
  const trade = parseTradeSlug(tradeSlug);
  if (!city || !trade) return {};

  return {
    title: buildITIMetaTitle(`${trade.name} Manpower in ${city.name} | CLRA & ₹0 Hire`),
    description: buildITIMetaDescription(
      `Deploy NCVT/SCVT ${trade.name} in ${city.name}, ${city.stateName} (${city.estates[0]}). CLRA Form-VI payroll, EPF/ESIC or ₹0 brokerage direct SME hire.`
    ),
    alternates: { canonical: `${siteConfig.url}/${city.slug}/iti-${trade.slug}-manpower` },
  };
}

export default async function CityITITradeManpowerPage({
  params,
}: {
  params: Promise<{ city: string; trade: string }>;
}) {
  const { city: citySlug, trade: tradeSlug } = await params;
  const city = getITICityBySlug(citySlug);
  const trade = parseTradeSlug(tradeSlug);
  if (!city || !trade) notFound();

  const localized = buildLocalizedContextBlocks(city, trade.name);
  const pageUrl = `/${city.slug}/iti-${trade.slug}-manpower`;
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'ITI Technical Manpower', url: '/iti-technical-manpower' },
    { name: city.stateName, url: `/locations/${city.stateSlug}/iti-manpower` },
    { name: `${trade.name} in ${city.name}`, url: pageUrl },
  ];
  const faqs = buildLocalizedITIFaqs({ trade, city, variant: 'enterprise' });
  const jsonLdGraph = buildITIServiceGraph({
    pageUrl,
    title: `${trade.name} Technical Manpower in ${city.name}`,
    description: `${trade.directAnswerSummary} Servicing ${city.estates.slice(0, 3).join(', ')}.`,
    trade,
    city,
    crumbs,
    faqs,
  });

  return (
    <ITILandingTemplate
      mode="enterprise"
      crumbs={crumbs}
      badge={`${city.stateName} · ${city.statutoryBody} · ${city.verifiedTechCount}+ Vetted Bench`}
      h1Title={`${trade.name} Manpower Supply in ${city.name}`}
      subtitle={`Deploy coupon-tested NCVT/SCVT ${trade.name} personnel across ${city.estates.slice(0, 3).join(', ')} in ${city.name}. Backed by ${city.mobilizationHours}h mobilization SLA, CLRA Form-VI payroll, and ₹0 brokerage direct hiring options.`}
      trade={trade}
      city={city}
      directAnswer60w={`OperateServices deploys verified ${trade.name} professionals across ${city.name} (${city.estates.slice(0, 2).join(', ')}) starting from ₹${trade.dailyShiftRange[0]}/shift. Enterprises receive 100% CLRA Form-VI, EPF (13%), ESIC (3.25%), and ${city.nearbyITIs[0]?.name || 'local ITI'} practical vetting, while workshops connect directly at ₹0 brokerage.`}
      localizedDemandNarrative={localized.operationalDemandNarrative}
      deploymentHighlight={localized.deploymentHighlight}
      localComplianceNote={localized.localComplianceNote}
      nearbyITIs={city.nearbyITIs}
      estates={city.estates}
      faqs={faqs}
      jsonLdGraph={jsonLdGraph}
    />
  );
}
