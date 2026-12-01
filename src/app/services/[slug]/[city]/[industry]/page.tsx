import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import QuotationForm from '@/components/forms/QuotationForm';
import { getServiceBySlug } from '@/lib/services';
import { getCityBySlug } from '@/lib/cities';
import { getIndustryBySlug } from '@/lib/industries';
import { getWBWageZone } from '@/lib/wb-industrial-hubs';
import { getIndustryRiskProfile } from '@/lib/data/industry-painpoints';
import { getServiceBlueprint } from '@/lib/data/service-blueprints';
import { generatePageMetadata } from '@/lib/data/buyer-intents';
import { isWBIndustryComboIndexable } from '@/lib/wb-content-quality';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, ShieldAlert, ArrowLeft } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  return [
    { slug: 'security-guard', city: 'kolkata', industry: 'manufacturing-heavy-engineering' },
    { slug: 'loading-unloading-labour', city: 'dankuni', industry: 'warehousing-3pl-logistics' },
    { slug: 'integrated-facility-management', city: 'kolkata', industry: 'it-ites-corporate-campuses' },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; city: string; industry: string }>;
}): Promise<Metadata> {
  const { slug, city: citySlug, industry: indSlug } = await params;
  const service = getServiceBySlug(slug);
  const city = getCityBySlug(citySlug);
  const industry = getIndustryBySlug(indSlug);
  if (!service || !city || !industry) return {};

  const wageZone = getWBWageZone(city.slug);
  const meta = generatePageMetadata({
    serviceName: service.shortName,
    cityName: city.name,
    districtName: city.state,
    industryName: industry.shortName,
    wageZone,
  });

  const isIndexable = city.tier === 1 || isWBIndustryComboIndexable(city.slug);
  const canonical = `${siteConfig.url}/services/${service.slug}/${city.slug}/${industry.slug}`;

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical },
    robots: isIndexable ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function ServiceCityIndustryPage({
  params,
}: {
  params: Promise<{ slug: string; city: string; industry: string }>;
}) {
  const { slug, city: citySlug, industry: indSlug } = await params;
  const service = getServiceBySlug(slug);
  const city = getCityBySlug(citySlug);
  const industry = getIndustryBySlug(indSlug);
  if (!service || !city || !industry) notFound();

  const riskProfile = getIndustryRiskProfile(industry.slug);
  const blueprint = getServiceBlueprint(service.slug);

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: service.shortName, url: `/services/${service.slug}` },
        { name: city.name, url: `/services/${service.slug}/${city.slug}` },
        { name: industry.shortName, url: `/services/${service.slug}/${city.slug}/${industry.slug}` },
      ]}
      badge={`${city.name}, ${city.state} · ${industry.shortName}`}
      title={`${service.name} for ${industry.name} in ${city.name}`}
      subtitle={`Specialized ${service.shortName.toLowerCase()} SOPs, Police PCC checks, and statutory Zone wage compliance tailored for ${industry.shortName.toLowerCase()} facilities in ${city.name}, ${city.state}.`}
      ctaPrimary={{ label: `Deploy for ${industry.shortName}`, href: '/quote' }}
      ctaSecondary={{ label: 'Calculate Zone CTC', href: '/rate-card-calculator' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
            {industry.shortName} Threats &amp; Operational Risks in {city.name}
          </h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {(riskProfile?.criticalLiabilities || industry.keyChallenges).map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-[#F09200] shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
            Deployed Controls &amp; Personnel Profiles
          </h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {(blueprint?.personnelProfiles || industry.acsSolutions).map((sol) => (
              <li key={sol} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{sol}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <QuotationForm defaultService={`${service.name} — ${industry.shortName}`} />
      <ComplianceTrustSection cityName={city.name} />

      <div>
        <Link
          href={`/services/${service.slug}/${city.slug}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#00558C] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to {service.shortName} in {city.name}
        </Link>
      </div>
    </PageShell>
  );
}
