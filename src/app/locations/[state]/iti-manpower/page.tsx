import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import ITIPrefilledQuoteForm from '@/components/iti/ITIPrefilledQuoteForm';
import {
  ITI_STATE_HUBS,
  ITI_CITY_HUBS,
  INDUSTRIAL_ZONE_PROFILES,
  getITIStateBySlug,
} from '@/data/itiGeoDirectory';
import { ITI_TRADES } from '@/data/itiTrades';
import { siteConfig } from '@/lib/config';
import { buildITIMetaDescription, buildITIMetaTitle } from '@/lib/itiContentHelpers';
import { ENTITY_ORG_ID, ENTITY_WEBSITE_ID } from '@/lib/seo/schemaGraph';
import { ArrowRight, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  return ITI_STATE_HUBS.map((s) => ({ state: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const st = getITIStateBySlug(stateSlug);
  if (!st) return {};

  return {
    title: buildITIMetaTitle(`ITI Technical Manpower in ${st.name} | CLRA & ₹0 Hire`),
    description: buildITIMetaDescription(
      `Deploy NCVT/SCVT & PM-SETU ITI technicians across ${st.name} (${st.industrialAuthority}). Full CLRA compliance or ₹0 brokerage direct SME hiring.`
    ),
    alternates: { canonical: `${siteConfig.url}/locations/${st.slug}/iti-manpower` },
  };
}

export default async function StateITIManpowerPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state: stateSlug } = await params;
  const st = getITIStateBySlug(stateSlug);
  if (!st) notFound();

  const cities = ITI_CITY_HUBS.filter((c) => c.stateSlug === st.slug);
  const zones = INDUSTRIAL_ZONE_PROFILES.filter((z) => z.stateSlug === st.slug);
  const topTrades = ITI_TRADES.slice(0, 18);

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${siteConfig.url}/locations/${st.slug}/iti-manpower#service`,
        name: `ITI & PM-SETU Technical Manpower in ${st.name}`,
        provider: { '@id': ENTITY_ORG_ID },
        isPartOf: { '@id': ENTITY_WEBSITE_ID },
        areaServed: { '@type': 'State', name: st.name },
        description: `${st.wageZoneSummary} ${st.pmSetuHighlight}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'ITI Technical Manpower', item: `${siteConfig.url}/iti-technical-manpower` },
          { '@type': 'ListItem', position: 3, name: st.name, item: `${siteConfig.url}/locations/${st.slug}/iti-manpower` },
        ],
      },
    ],
  };

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'ITI Technical Manpower', url: '/iti-technical-manpower' },
        { name: st.name, url: `/locations/${st.slug}/iti-manpower` },
      ]}
      badge={`${st.industrialAuthority} · Phase ${st.phase} Strategic Corridor`}
      title={`ITI & PM-SETU Technical Manpower in ${st.name}`}
      subtitle={`${st.wageZoneSummary} Vetted through ${st.itiBoardName} aligned pipelines for enterprise CLRA plant shifts and ₹0 brokerage direct SME hiring.`}
      ctaPrimary={{ label: `Deploy in ${st.name}`, href: '#state-lead-form' }}
      ctaSecondary={{ label: 'Calculate Monthly CTC', href: '/rate-card-calculator' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F09200]">
            <GraduationCap className="w-4 h-4" />
            <span>{st.itiBoardName}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#001C36]">
            Statutory Labour Governance &amp; PM-SETU Alignment in {st.name}
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">{st.pmSetuHighlight}</p>
          <p className="text-xs sm:text-sm text-slate-600 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
            <strong className="text-[#001C36]">Labour Authority:</strong> {st.labourDepartment}
          </p>
          <ul className="space-y-2 text-sm text-slate-700">
            {st.statutoryActs.map((act) => (
              <li key={act} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </div>

        <div id="state-lead-form" className="lg:col-span-5">
          <ITIPrefilledQuoteForm
            tradeSlug="electrician"
            tradeName="State-Wide ITI Crew"
            cityName={st.name}
          />
        </div>
      </section>

      {/* Cities & Zones in State */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <h2 className="text-2xl font-extrabold text-[#001C36]">
          Industrial Cities &amp; Dedicated Estates in {st.name}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cities.map((c) => (
            <div key={c.slug} className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-[#001C36]">{c.name}</h3>
                <span className="font-mono text-xs font-bold text-[#F09200]">
                  {c.verifiedTechCount}+ Vetted
                </span>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2">{c.estates.join(', ')}</p>
              <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold">
                <Link href={`/${c.slug}/iti-electrician-manpower`} className="text-[#00558C] hover:underline">
                  Enterprise Trades →
                </Link>
                <Link href={`/hire/iti-electrician-in-${c.slug}`} className="text-emerald-700 hover:underline">
                  ₹0 Direct Hire →
                </Link>
                <Link href={`/jobs/iti-electrician-jobs-in-${c.slug}`} className="text-[#001C36] hover:underline">
                  ITI Jobs →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {zones.length > 0 && (
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <h3 className="text-base font-extrabold text-[#001C36]">Dedicated Industrial Zone Hubs</h3>
            <div className="flex flex-wrap gap-2">
              {zones.map((z) => (
                <Link
                  key={z.slug}
                  href={`/industrial-zones/${z.slug}-manpower`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-[#001C36] hover:bg-[#001C36] hover:text-white transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#F09200]" />
                  {z.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Top Trades across this State */}
      {cities[0] && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-extrabold text-[#001C36]">
            High-Demand NCVT &amp; PM-SETU Trades in {st.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {topTrades.map((t) => (
              <Link
                key={t.slug}
                href={`/${cities[0].slug}/iti-${t.slug}-manpower`}
                className="p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#001C36] hover:text-white border border-slate-200 text-xs font-bold flex items-center justify-between transition-colors"
              >
                <span>{t.name} in {cities[0].name}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <ComplianceTrustSection />
    </PageShell>
  );
}
