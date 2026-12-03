import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import ITIPrefilledQuoteForm from '@/components/iti/ITIPrefilledQuoteForm';
import { ITI_TRADES, ITI_TRADE_CATEGORIES } from '@/data/itiTrades';
import { ITI_STATE_HUBS, ITI_CITY_HUBS, INDUSTRIAL_ZONE_PROFILES } from '@/data/itiGeoDirectory';
import { siteConfig } from '@/lib/config';
import { ENTITY_ORG_ID, ENTITY_WEBSITE_ID } from '@/lib/seo/schemaGraph';
import { ArrowRight, CheckCircle2, Cpu, GraduationCap, MapPin, ShieldCheck, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'ITI & PM-SETU Technical Manpower India | OperateServices',
  description:
    'Deploy NCVT, SCVT & PM-SETU ITI technicians across India or hire direct at ₹0 brokerage. 40 skilled trades, CLRA Form-VI, EPF/ESIC & local ITI vetting.',
  alternates: { canonical: `${siteConfig.url}/iti-technical-manpower` },
};

export default function ITITechnicalManpowerPillarPage() {
  const pillarJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${siteConfig.url}/iti-technical-manpower#service`,
        name: 'ITI, NCVT, SCVT & PM-SETU Technical Manpower Supply India',
        provider: { '@id': ENTITY_ORG_ID },
        isPartOf: { '@id': ENTITY_WEBSITE_ID },
        areaServed: { '@type': 'Country', name: 'India' },
        description:
          'Dual-track technical staffing supplying CLRA Form-VI enterprise ITI crews and ₹0 brokerage direct SME technician hiring across 40 trades and 40+ industrial estates.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'ITI Technical Manpower', item: `${siteConfig.url}/iti-technical-manpower` },
        ],
      },
    ],
  };

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'ITI Technical Manpower', url: '/iti-technical-manpower' },
      ]}
      badge="NCVT · SCVT · PM-SETU · ₹0 Brokerage & CLRA Form-VI"
      title="ITI & PM-SETU Technical Manpower Across India"
      subtitle="Two integrated hiring models built for Indian industry: Track A full-compliance B2B CLRA contracting (10–500+ staff) for plants, data centers, and EV hubs, paired with Track B ₹0 brokerage direct technician hiring and no-consultancy ITI jobs."
      ctaPrimary={{ label: 'Request Enterprise Rate Card', href: '#lead-hub' }}
      ctaSecondary={{ label: '2026–27 ITI Wage Index', href: '/insights/india-iti-technical-manpower-wage-compliance-index-2026-27' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pillarJsonLd) }}
      />

      {/* Quick Brief + Pre-filled Lead Capture */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border-l-4 border-[#F09200] border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00558C]">
              <ShieldCheck className="w-4 h-4 text-[#F09200]" />
              <span>Dual-Track Technical Staffing Architecture</span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              OperateServices bridges India&apos;s Government/Private ITI ecosystem and Tata Technologies-upgraded PM-SETU centers with real shop-floor demand across 40 specialized NCVT/SCVT trades. Enterprises deploy audit-ready third-party teams under valid CLRA Form-VI, EPF (13%), ESIC (3.25%), and Form 35 medical clearances, while workshops and MSMEs connect directly with pre-screened ITI electricians, fitters, CNC operators, and RAC technicians at ₹0 brokerage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#001C36] text-white rounded-2xl p-6 space-y-2.5">
              <div className="text-xs font-extrabold uppercase text-[#F09200]">Track A · Enterprise Contracting</div>
              <h2 className="text-xl font-extrabold">CLRA Compliant Plant &amp; Data Staffing</h2>
              <ul className="text-xs text-slate-300 space-y-1.5">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#F09200]" />10–500+ shift rosters &amp; reliever pools</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#F09200]" />Monthly UAN ECR, ESIC &amp; LWF tax packs</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#F09200]" />Factories Act PTW, LOTO &amp; Coupon QA</li>
              </ul>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5">
              <div className="text-xs font-extrabold uppercase text-emerald-700">Track B · Direct Hirer &amp; ITI Jobs</div>
              <h2 className="text-xl font-extrabold text-[#001C36]">₹0 Brokerage Verified Connect</h2>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />Direct MSME hire without agent commission</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />No-consultancy-fee jobs for ITI pass-outs</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />NCVT roll &amp; Aadhaar KYC pre-vetted</li>
              </ul>
            </div>
          </div>
        </div>

        <div id="lead-hub" className="lg:col-span-5">
          <ITIPrefilledQuoteForm tradeSlug="electrician" tradeName="Multi-Trade ITI Crew" />
        </div>
      </section>

      {/* All 6 Trade Categories & 40 Trades */}
      <section className="space-y-8">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#F09200]">40 Core &amp; New-Age Trades</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001C36]">
            NCVT / SCVT &amp; PM-SETU Technical Trade Directory
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ITI_TRADE_CATEGORIES.map((cat) => {
            const catTrades = ITI_TRADES.filter((t) => t.categorySlug === cat.slug);
            return (
              <div key={cat.slug} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center gap-2">
                  {cat.slug === 'new-age-pm-setu' ? (
                    <Cpu className="w-5 h-5 text-[#F09200]" />
                  ) : (
                    <Wrench className="w-5 h-5 text-[#00558C]" />
                  )}
                  <h3 className="text-lg font-extrabold text-[#001C36]">{cat.name}</h3>
                </div>
                <p className="text-xs text-slate-600">{cat.description}</p>
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  {catTrades.map((t) => (
                    <div key={t.slug} className="flex items-center justify-between gap-2 text-xs">
                      <Link href={`/services/iti-${t.slug}-manpower`} className="font-bold text-[#00558C] hover:text-[#F09200] hover:underline">
                        {t.name}
                      </Link>
                      <Link href={`/hire/iti-${t.slug}`} className="text-[11px] font-semibold text-emerald-700 hover:underline">
                        ₹0 Hire →
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* State Statutory Hubs & Industrial Zone Coverage */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#F09200]" />
          <h2 className="text-2xl font-extrabold text-[#001C36]">
            State ITI Boards, Labour Acts &amp; Regional Clusters ({ITI_STATE_HUBS.length} Hubs)
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ITI_STATE_HUBS.map((st) => (
            <Link
              key={st.slug}
              href={`/locations/${st.slug}/iti-manpower`}
              className="p-4 rounded-xl bg-[#F8FAFC] hover:bg-[#001C36] hover:text-white border border-slate-200 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm">{st.name}</span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-100 text-[#001C36]">
                  Phase {st.phase}
                </span>
              </div>
              <p className="text-xs text-slate-600 group-hover:text-slate-300 mt-1 line-clamp-2">
                {st.itiBoardName}
              </p>
            </Link>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-200 space-y-3">
          <h3 className="text-lg font-extrabold text-[#001C36]">
            High-Demand Industrial Estates (MIDC · KIADB · WBIDC · GIDC · SIPCOT)
          </h3>
          <div className="flex flex-wrap gap-2">
            {INDUSTRIAL_ZONE_PROFILES.map((z) => (
              <Link
                key={z.slug}
                href={`/industrial-zones/${z.slug}-manpower`}
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg bg-[#F8FAFC] hover:bg-[#00558C] hover:text-white border border-slate-200 text-[#001C36] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#F09200]" />
                {z.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
          <Link href="/insights/india-iti-technical-manpower-wage-compliance-index-2026-27" className="text-[#00558C] hover:underline inline-flex items-center gap-1">
            2026–27 India ITI Wage &amp; Compliance Index <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link href="/insights/zero-brokerage-skilled-technician-hiring-benchmark" className="text-emerald-700 hover:underline inline-flex items-center gap-1">
            Zero-Brokerage Hiring Benchmark Report <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <span className="text-slate-400">·</span>
          <span className="text-slate-600">Active Cities Covered: {ITI_CITY_HUBS.length} Tier 1–3 Industrial Centers</span>
        </div>
      </section>

      <ComplianceTrustSection />
    </PageShell>
  );
}
