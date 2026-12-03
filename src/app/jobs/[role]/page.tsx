import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import {
  B2B_WORKER_ROLES,
  B2B_LOCATION_HUBS,
  getB2BRoleBySlug,
} from '@/lib/metromitraB2B';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, MapPin, ArrowRight } from 'lucide-react';
import ITILandingTemplate from '@/components/iti/ITILandingTemplate';
import { ITI_TRADES, getITITradeBySlug } from '@/data/itiTrades';
import { ITI_CITY_HUBS, getITICityBySlug, buildLocalizedContextBlocks } from '@/data/itiGeoDirectory';
import { buildITIMetaDescription, buildITIMetaTitle, buildLocalizedITIFaqs } from '@/lib/itiContentHelpers';
import { buildITIJobPostingGraph } from '@/lib/seo/itiSchemas';

function resolveITIJobSlug(slug: string) {
  const m = slug.toLowerCase().match(/^iti-(.+)-jobs-in-(.+)$/);
  if (!m) return null;
  const trade = getITITradeBySlug(m[1]);
  const city = getITICityBySlug(m[2]);
  return trade && city ? { trade, city } : null;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  const existing = B2B_WORKER_ROLES.map((r) => ({ role: r.slug }));
  const tier1Jobs: Array<{ role: string }> = [];
  for (const c of ITI_CITY_HUBS.filter((x) => x.phase === 1 && x.tier === 1).slice(0, 5)) {
    for (const t of ITI_TRADES.slice(0, 4)) {
      tier1Jobs.push({ role: `iti-${t.slug}-jobs-in-${c.slug}` });
    }
  }
  return [...existing, ...tier1Jobs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string }>;
}): Promise<Metadata> {
  const { role: roleSlug } = await params;
  const itiJob = resolveITIJobSlug(roleSlug);
  if (itiJob) {
    const { trade, city } = itiJob;
    return {
      title: buildITIMetaTitle(`${trade.name} Jobs in ${city.name} | ₹0 Fee Direct Apply`),
      description: buildITIMetaDescription(
        `Verified ${trade.name} jobs in ${city.name}, ${city.stateName} (₹${trade.monthlyWageRange[0]}–₹${trade.monthlyWageRange[1]}/mo). ₹0 consultancy fee, EPF/ESIC & instant apply.`
      ),
      alternates: { canonical: `${siteConfig.url}/jobs/iti-${trade.slug}-jobs-in-${city.slug}` },
    };
  }
  const role = getB2BRoleBySlug(roleSlug);
  if (!role) return {};

  return {
    title: `${role.name} — Role Scope, Qualifications & Deployment Hubs`,
    description: role.longDescription,
    alternates: { canonical: `${siteConfig.url}/jobs/${role.slug}` },
  };
}

export default async function JobRoleDetailPage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role: roleSlug } = await params;
  const itiJob = resolveITIJobSlug(roleSlug);
  if (itiJob) {
    const { trade, city } = itiJob;
    const localized = buildLocalizedContextBlocks(city, trade.name);
    const pageUrl = `/jobs/iti-${trade.slug}-jobs-in-${city.slug}`;
    const crumbs = [
      { name: 'Home', url: '/' },
      { name: 'Jobs & Deployments', url: '/jobs' },
      { name: `${trade.name} Jobs in ${city.name}`, url: pageUrl },
    ];
    const faqs = buildLocalizedITIFaqs({ trade, city, variant: 'job' });
    const jsonLdGraph = buildITIJobPostingGraph({ pageUrl, trade, city, crumbs, faqs });

    return (
      <ITILandingTemplate
        mode="job"
        crumbs={crumbs}
        badge={`₹0 Consultancy Fee · Direct ITI Placement · ${city.stateName}`}
        h1Title={`${trade.name} Jobs in ${city.name} (No Consultancy Fee)`}
        subtitle={`Direct verified ${trade.name} openings across ${city.estates.slice(0, 3).join(', ')} in ${city.name}. Pay range ₹${trade.monthlyWageRange[0].toLocaleString('en-IN')}–₹${trade.monthlyWageRange[1].toLocaleString('en-IN')}/mo with direct bank NEFT salary, ESIC & EPF.`}
        trade={trade}
        city={city}
        directAnswer60w={`ITI NCVT/SCVT and PM-SETU ${trade.name} technicians can apply directly for factory, warehouse, and facility openings in ${city.name} at ₹0 consultancy fee. Monthly salaries range ₹${trade.monthlyWageRange[0].toLocaleString('en-IN')}–₹${trade.monthlyWageRange[1].toLocaleString('en-IN')} with timely NEFT transfer, ESIC medical card, and Day-1 PF coverage.`}
        localizedDemandNarrative={localized.operationalDemandNarrative}
        deploymentHighlight={`Active Direct Employer Demand in ${city.name}`}
        localComplianceNote={localized.localComplianceNote}
        nearbyITIs={city.nearbyITIs}
        estates={city.estates}
        faqs={faqs}
        jsonLdGraph={jsonLdGraph}
      />
    );
  }
  const role = getB2BRoleBySlug(roleSlug);
  if (!role) notFound();

  const wbLocations = B2B_LOCATION_HUBS.filter((l) => l.indexabilityStatus === 'eligible').slice(0, 24);

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Deployments & Roles', url: '/jobs' },
        { name: role.name, url: `/jobs/${role.slug}` },
      ]}
      badge={`Verified B2B Role Profile · ${role.category}`}
      title={role.name}
      subtitle={role.longDescription}
      ctaPrimary={{ label: `Request ${role.name} Crew`, href: '/for-companies' }}
      ctaSecondary={{ label: 'Apply / Join Talent Pool', href: '/careers' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">Core Responsibilities</h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {role.responsibilities.map((r) => (
              <li key={r} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div>
            <h2 className="text-xl font-extrabold text-[#001C36] mb-3">Vetting &amp; Qualification Criteria</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {role.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00558C] shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-4 border-t border-slate-100">
            <div className="text-xs font-bold uppercase text-[#F09200]">Work Environment</div>
            <p className="text-sm text-slate-600 mt-1">{role.workEnvironment}</p>
          </div>
        </div>
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
          Active {role.name} Deployment Hubs
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {wbLocations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/jobs/${role.slug}/${loc.slug}`}
              className="p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#001C36] hover:text-white border border-slate-200 text-xs font-bold text-[#001C36] flex items-center justify-between transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#F09200] shrink-0" />
                {loc.name}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      <ComplianceTrustSection />
    </PageShell>
  );
}
