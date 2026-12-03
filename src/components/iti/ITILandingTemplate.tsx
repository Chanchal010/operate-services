import React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Wrench,
  FileCheck2,
  ArrowRight,
  GraduationCap,
  Users,
  Cpu,
  BadgeIndianRupee,
  Building2,
} from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import ITIPrefilledQuoteForm from './ITIPrefilledQuoteForm';
import type { ITITradeProfile } from '@/data/itiTrades';
import type { ITICityHub, IndustrialZoneProfile, NearbyITIInstitute } from '@/data/itiGeoDirectory';
import type { CrumbItem, FaqItem } from '@/lib/seo/itiSchemas';
import { getNearbyCityHubs, getRelatedTrades } from '@/lib/itiContentHelpers';

interface ITILandingTemplateProps {
  mode: 'enterprise' | 'direct-hire' | 'job' | 'zone';
  crumbs: CrumbItem[];
  badge: string;
  h1Title: string;
  subtitle: string;
  trade: ITITradeProfile;
  city?: ITICityHub;
  zone?: IndustrialZoneProfile;
  localityName?: string;
  directAnswer60w: string;
  localizedDemandNarrative: string;
  deploymentHighlight: string;
  localComplianceNote: string;
  nearbyITIs: NearbyITIInstitute[];
  estates: string[];
  faqs: FaqItem[];
  jsonLdGraph: object;
}

export default function ITILandingTemplate({
  mode,
  crumbs,
  badge,
  h1Title,
  subtitle,
  trade,
  city,
  zone,
  localityName,
  directAnswer60w,
  localizedDemandNarrative,
  deploymentHighlight,
  localComplianceNote,
  nearbyITIs,
  estates,
  faqs,
  jsonLdGraph,
}: ITILandingTemplateProps) {
  const relatedTrades = getRelatedTrades(trade);
  const nearbyCities = city ? getNearbyCityHubs(city) : [];
  const locationLabel = localityName
    ? `${localityName}, ${city?.name || ''}`
    : zone?.name || city?.name || 'India Industrial Corridors';
  const verifiedRosterCount = zone?.verifiedTechCount || city?.verifiedTechCount || 1450;

  const formMode =
    mode === 'job'
      ? 'iti-worker-apply'
      : mode === 'direct-hire'
        ? 'direct-hire-zero-brokerage'
        : 'enterprise-quote';

  return (
    <PageShell
      crumbs={crumbs}
      badge={badge}
      title={h1Title}
      subtitle={subtitle}
      ctaPrimary={{
        label: mode === 'job' ? 'One-Tap Apply (₹0 Fee)' : 'Get Instant Rate Card',
        href: '#lead-capture-box',
      }}
      ctaSecondary={{ label: 'Calculate Monthly CTC', href: '/rate-card-calculator' }}
    >
      {/* Structured Production JSON-LD @graph */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdGraph).replace(/</g, '\\u003c').replace(/>/g, '\\u003e'),
        }}
      />

      {/* SECTION 1 & 2: AI-OVERVIEW DIRECT ANSWER + PRE-FILLED LEAD CAPTURE SPLIT */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Direct Answer 60-80 word AI Overview Block */}
          <div className="bg-white rounded-2xl border-l-4 border-[#F09200] border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00558C]">
              <ShieldCheck className="w-4 h-4 text-[#F09200]" />
              <span>Quick Brief · Verified Operations Summary</span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              {directAnswer60w}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-[#001C36]">
                {trade.ncvtScvtCode}
              </span>
              {trade.certificationTags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-[#001C36] border border-amber-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* SECTION 9 PREVIEW: LIVE LOCAL VERIFIED ROSTER COUNTER + SITE STRENGTH PROOF */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className="text-[11px] font-bold uppercase text-slate-500">Verified Local Talent</div>
              <div className="font-mono text-2xl font-extrabold text-[#001C36] mt-1">
                {verifiedRosterCount.toLocaleString('en-IN')}+
              </div>
              <p className="text-xs text-slate-600 mt-1">Pre-screened ITI pool near {city?.name || 'hub'}</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className="text-[11px] font-bold uppercase text-slate-500">Monthly Wage Bracket</div>
              <div className="font-mono text-xl font-extrabold text-[#F09200] mt-1">
                ₹{trade.monthlyWageRange[0].toLocaleString('en-IN')}–₹{trade.monthlyWageRange[1].toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-slate-600 mt-1">
                ₹{trade.dailyShiftRange[0]}–₹{trade.dailyShiftRange[1]}/shift baseline
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className="text-[11px] font-bold uppercase text-slate-500">Brokerage / Worker Fee</div>
              <div className="font-mono text-2xl font-extrabold text-emerald-700 mt-1">₹0 Direct</div>
              <p className="text-xs text-slate-600 mt-1">Proven site bench: 226+ Workmen + 6 Staff</p>
            </div>
          </div>
        </div>

        {/* SECTION 1 CONVERSION FORM */}
        <div id="lead-capture-box" className="lg:col-span-5">
          <ITIPrefilledQuoteForm
            tradeSlug={trade.slug}
            tradeName={trade.name}
            citySlug={city?.slug}
            cityName={city?.name || 'Pan-India'}
            zoneOrLocality={localityName || zone?.name}
            defaultMode={formMode}
          />
        </div>
      </section>

      {/* SECTION 3: LOCALIZED INDUSTRIAL CONTEXT & NEAREST GOVT / PRIVATE ITIs */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#F09200]">
              {deploymentHighlight}
            </div>
            <h2 className="text-2xl font-extrabold text-[#001C36] mt-1">
              {trade.name} Demand &amp; Industrial Ecosystem in {locationLabel}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {localizedDemandNarrative}
          </p>
          <p className="text-sm text-slate-600 leading-relaxed p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
            <strong className="text-[#001C36]">Statutory Parity Note:</strong> {localComplianceNote}
          </p>

          <div>
            <div className="text-xs font-bold uppercase text-[#00558C] mb-2.5">
              Primary Industrial Estates &amp; Corridors Covered
            </div>
            <div className="flex flex-wrap gap-2">
              {estates.map((est) => (
                <span
                  key={est}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-[#001C36]"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#F09200] shrink-0" />
                  {est}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Local Government & Private ITI Sourcing Pipeline */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-[#F09200]" />
            <h3 className="text-lg font-extrabold text-[#001C36]">
              Nearest ITI &amp; PM-SETU Feeder Institutes
            </h3>
          </div>
          <p className="text-xs text-slate-600">
            Talent verification desks screen NCVT/SCVT pass-outs and experienced alumni from recognized regional institutes:
          </p>
          <div className="space-y-3">
            {nearbyITIs.map((iti) => (
              <div key={iti.name} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold text-sm text-[#001C36]">{iti.name}</div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#001C36] text-white shrink-0">
                    {iti.type}
                  </span>
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Proximity: {iti.distanceKm} · Trades: {iti.keyTrades}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: 3-COLUMN SCANNABLE TECHNICAL CAPABILITIES MATRIX */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#00558C]">
              Technical Scope of Work
            </div>
            <h2 className="text-2xl font-extrabold text-[#001C36]">
              {trade.name} — Role Matrix, Equipment &amp; Trade Credentials
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-100 text-[#001C36]">
            <Wrench className="w-3.5 h-3.5 text-[#F09200]" />
            {trade.categoryName}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#001C36] text-white text-xs uppercase tracking-wider">
                <th className="p-3.5 rounded-tl-xl">Trade Role Specialization</th>
                <th className="p-3.5">Core Equipment, Tools &amp; Operational Skills</th>
                <th className="p-3.5 rounded-tr-xl">Verified Qualification / Permit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {trade.capabilityMatrix.map((row) => (
                <tr key={row.roleTitle} className="hover:bg-[#F8FAFC]">
                  <td className="p-4 font-bold text-[#001C36]">{row.roleTitle}</td>
                  <td className="p-4 text-slate-700">{row.equipmentAndSkills}</td>
                  <td className="p-4 font-semibold text-[#00558C]">{row.qualificationCert}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 5: DUAL VALUE MODULE (ENTERPRISE CLRA COMPLIANCE VS ZERO-BROKERAGE DIRECT HIRING) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#001C36] text-white rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#F09200]">
            Track A · Enterprise B2B Contracting (10–500+ Headcount)
          </div>
          <h2 className="text-2xl font-extrabold">CLRA Form-VI Compliance &amp; Statutory Shield</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Built for Tier-1 plants, hyperscale data centers, pharma cleanrooms, and EPC outages requiring zero Principal Employer audit exposure.
          </p>
          <ul className="space-y-2.5 text-sm text-slate-200">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F09200] shrink-0 mt-0.5" />
              <span>Active State &amp; Central CLRA Form-VI registration with Form XIII muster rolls</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F09200] shrink-0 mt-0.5" />
              <span>Line-item UAN EPF ECR (13%) + ESIC (3.25%) + direct NEFT salary proofs</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F09200] shrink-0 mt-0.5" />
              <span>Factories Act Form 35 medical clearance, LOTO &amp; hot-work PTW induction</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F09200] shrink-0 mt-0.5" />
              <span>Dedicated reliever pool preventing unplanned shift absences</span>
            </li>
          </ul>
          <div className="pt-2">
            <Link
              href="/credentials"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F09200] hover:underline"
            >
              Inspect Statutory Credentials Vault <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            Track B · Direct SME Hirer &amp; Worker Ecosystem
          </div>
          <h2 className="text-2xl font-extrabold text-[#001C36]">
            Why ₹0 Brokerage Direct Hiring Beats Local Agents
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-3">Parameter</th>
                  <th className="py-2.5 px-3 text-[#001C36] font-extrabold">OperateServices Direct</th>
                  <th className="py-2.5 pl-3">Informal Local Broker</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-[#001C36]">Worker Commission</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-700">₹0 Brokerage / Direct Connect</td>
                  <td className="py-2.5 pl-3 text-slate-500">15–30 days salary cut</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-[#001C36]">NCVT / Skill Proof</td>
                  <td className="py-2.5 px-3 font-bold text-[#00558C]">Roll Verified + Practical Check</td>
                  <td className="py-2.5 pl-3 text-slate-500">Unverified verbal claim</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-[#001C36]">Turnover / Backfill</td>
                  <td className="py-2.5 px-3 font-bold text-[#001C36]">Instant Nearby Bench Swap</td>
                  <td className="py-2.5 pl-3 text-slate-500">Frequent walkouts</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-[#001C36]">Payroll Audit Trail</td>
                  <td className="py-2.5 px-3 font-bold text-[#001C36]">100% NEFT + Optional CLRA</td>
                  <td className="py-2.5 pl-3 text-slate-500">Opaque cash payouts</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href={`/hire/iti-${trade.slug}${city ? `-in-${city.slug}` : ''}`}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00558C] hover:underline"
            >
              <Building2 className="w-3.5 h-3.5" /> Direct Hire Page
            </Link>
            {city && (
              <Link
                href={`/jobs/iti-${trade.slug}-jobs-in-${city.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 hover:underline"
              >
                <Users className="w-3.5 h-3.5" /> No-Consultancy ITI Jobs in {city.name}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 6 & 7: TRANSPARENT WAGE BENCHMARK + 4-STEP VERIFICATION WORKFLOW */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-amber-50/70 rounded-2xl border border-amber-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <BadgeIndianRupee className="w-5 h-5 text-[#F09200]" />
            <h2 className="text-xl font-extrabold text-[#001C36]">
              Transparent Wage &amp; Rate Benchmark
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Benchmarks align with statutory minimum wage notifications and active industrial hiring rates in {locationLabel}:
          </p>
          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="flex justify-between p-3 rounded-xl bg-white border border-amber-200/70">
              <span className="font-semibold text-slate-700">Statutory Floor (Skilled Base)</span>
              <span className="font-mono font-bold text-[#001C36]">
                ₹{(city?.skilledWage || 15500).toLocaleString('en-IN')} / mo
              </span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-white border border-amber-200/70">
              <span className="font-semibold text-slate-700">Market {trade.shortName} Bracket</span>
              <span className="font-mono font-bold text-[#F09200]">
                ₹{trade.monthlyWageRange[0].toLocaleString('en-IN')}–₹{trade.monthlyWageRange[1].toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-white border border-amber-200/70">
              <span className="font-semibold text-slate-700">Statutory Add-Ons (Track A B2B)</span>
              <span className="font-mono font-bold text-emerald-700">EPF 13% + ESIC 3.25%</span>
            </div>
          </div>
          <Link
            href="/insights/india-iti-technical-manpower-wage-compliance-index-2026-27"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00558C] hover:underline pt-1"
          >
            <FileCheck2 className="w-3.5 h-3.5" /> Read Full 2026–27 ITI Wage &amp; Compliance Index →
          </Link>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36]">
            4-Step Skill Verification &amp; Rapid Mobilization Workflow
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                step: '01',
                title: 'NCVT / SCVT & Practical Skill Check',
                desc: `Certificate roll check plus live equipment or coupon test matching ${trade.shortName} plant tolerances.`,
              },
              {
                step: '02',
                title: 'Aadhaar eKYC & Form 35 Fitness',
                desc: 'Identity vetting, local residence trace, active bank passbook verification, and safety medical clearance.',
              },
              {
                step: '03',
                title: 'PTW, LOTO & Site Safety Induction',
                desc: 'Pre-entry plant hazard briefing, FR/composite-toe PPE allotment, and biometric gate enrollment.',
              },
              {
                step: '04',
                title: 'Daily Muster & Statutory Dossier',
                desc: 'Reliever continuity guarantee with monthly EPF TRRN, ESIC, and NEFT salary proof attached to tax invoices.',
              },
            ].map((item) => (
              <div key={item.step} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="font-mono text-xs font-extrabold text-[#F09200]">STEP {item.step}</div>
                <div className="font-bold text-sm text-[#001C36] mt-1">{item.title}</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 & 9: PM-SETU NEW-AGE TRADE READINESS + PROVEN STRENGTH (226 WORKMEN + 6 STAFF) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00558C]">
            <Cpu className="w-4 h-4 text-[#F09200]" />
            <span>PM-SETU, Skill India &amp; Industry 4.0 Readiness</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#001C36]">
            Modernized Curriculum Alignment for {trade.name}
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">{trade.pmSetuReadinessNote}</p>
          <div className="pt-2">
            <div className="text-xs font-bold uppercase text-slate-500 mb-2">Core Industries Served</div>
            <div className="flex flex-wrap gap-2">
              {trade.industriesServed.map((ind) => (
                <span key={ind} className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-[#001C36]">
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#00558C] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#F09200]">
              Proven Execution Capacity
            </div>
            <h3 className="text-2xl font-extrabold">226 Workmen + 6 Site Staff Active Benchmark</h3>
            <p className="text-sm text-sky-100 leading-relaxed">
              Proven multi-trade site deployment strength spanning Engineer Supervisors (3), Diploma Supervisors (4), Safety Supervisors (4), MW Fitters (4), Fitters (15), Welders (30), Foremen (5), Riggers (25), Fabricators (3), Electricians (2), Khalasis (75) &amp; Helpers (50).
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/insights/zero-brokerage-skilled-technician-hiring-benchmark"
              className="text-xs font-extrabold underline text-amber-300"
            >
              Read Hiring Benchmark Report →
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 INTERNAL LINKING: CROSS-TRADE & NEARBY INDUSTRIAL HUB WIDGETS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h3 className="text-lg font-extrabold text-[#001C36]">
            Other NCVT / PM-SETU Trades {city ? `in ${city.name}` : 'Available'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {relatedTrades.map((rt) => (
              <Link
                key={rt.slug}
                href={
                  city
                    ? mode === 'direct-hire'
                      ? `/hire/iti-${rt.slug}-in-${city.slug}`
                      : `/${city.slug}/iti-${rt.slug}-manpower`
                    : `/services/iti-${rt.slug}-manpower`
                }
                className="text-xs font-bold px-3 py-2 rounded-lg bg-[#F8FAFC] hover:bg-[#001C36] hover:text-white border border-slate-200 text-[#001C36] transition-colors"
              >
                {rt.name} {city ? `in ${city.name}` : ''}
              </Link>
            ))}
          </div>
        </div>

        {nearbyCities.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-[#001C36]">
              {trade.name} in Nearby Industrial Hubs
            </h3>
            <div className="flex flex-wrap gap-2">
              {nearbyCities.map((nc) => (
                <Link
                  key={nc.slug}
                  href={
                    mode === 'job'
                      ? `/jobs/iti-${trade.slug}-jobs-in-${nc.slug}`
                      : mode === 'direct-hire'
                        ? `/hire/iti-${trade.slug}-in-${nc.slug}`
                        : `/${nc.slug}/iti-${trade.slug}-manpower`
                  }
                  className="text-xs font-bold px-3 py-2 rounded-lg bg-[#F8FAFC] hover:bg-[#00558C] hover:text-white border border-slate-200 text-[#001C36] transition-colors"
                >
                  {trade.shortName} — {nc.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* SECTION 10: 5-6 LOCALIZED FAQs + BOTTOM STICKY CALLOUT */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
        <h2 className="text-2xl font-extrabold text-[#001C36]">
          FAQs — {trade.name} {mode === 'job' ? 'Jobs' : 'Staffing & Direct Hiring'} in {locationLabel}
        </h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <div key={f.question} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <h3 className="font-bold text-sm sm:text-base text-[#001C36]">{f.question}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <ComplianceTrustSection cityName={city?.name} />
    </PageShell>
  );
}
