import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import EvidenceTrustEngine from '@/components/common/EvidenceTrustEngine';
import QuotationForm from '@/components/forms/QuotationForm';
import { ACS_SERVICES, getServiceBySlug, generateServiceMeta } from '@/lib/services';
import { ACS_CITIES, getCityBySlug } from '@/lib/cities';
import { ACS_INDUSTRIES } from '@/lib/industries';
import { getWBHubsForCity, getWBWageZone } from '@/lib/wb-industrial-hubs';
import { getMHHubsForCity, getMHWageZone } from '@/lib/mh-industrial-hubs';
import { getKAHubsForCity, getKAWageZone } from '@/lib/ka-industrial-hubs';
import { isWBCityIndexable } from '@/lib/wb-content-quality';
import { isMHCityIndexable } from '@/lib/mh-content-quality';
import { isKACityIndexable } from '@/lib/ka-content-quality';
import {
  generateServiceCityFaqs,
  getCityRiskAssessment,
  getLocalDeploymentZones,
  getStateWageFramework,
} from '@/lib/locationFaqHelper';
import { buildCityLocalBusinessSchema, buildFaqSchema, buildServiceSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  const priorityServices = ACS_SERVICES.slice(0, 6);
  const priorityCities = ACS_CITIES.filter(
    (c) => c.tier === 1 || (c.state === 'West Bengal' && c.tier <= 2)
  ).slice(0, 12);

  const params: Array<{ slug: string; city: string }> = [];
  for (const s of priorityServices) {
    for (const c of priorityCities) {
      params.push({ slug: s.slug, city: c.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; city: string }>;
}): Promise<Metadata> {
  const { slug, city: citySlug } = await params;
  const service = getServiceBySlug(slug);
  const city = getCityBySlug(citySlug);
  if (!service || !city) return {};

  const meta = generateServiceMeta(service, city.name);
  const isIndexable =
    city.tier <= 2 ||
    (city.state === 'West Bengal' && isWBCityIndexable(city.slug)) ||
    (city.state === 'Maharashtra' && isMHCityIndexable(city.slug)) ||
    (city.state === 'Karnataka' && isKACityIndexable(city.slug));

  const canonical = `${siteConfig.url}/services/${service.slug}/${city.slug}`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: service.keywords.map((k) => `${k} ${city.name}`).join(', '),
    alternates: { canonical },
    robots: isIndexable ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function ServiceCityPage({
  params,
}: {
  params: Promise<{ slug: string; city: string }>;
}) {
  const { slug, city: citySlug } = await params;
  const service = getServiceBySlug(slug);
  const city = getCityBySlug(citySlug);
  if (!service || !city) notFound();

  const faqs = generateServiceCityFaqs({
    serviceName: service.name,
    serviceShortName: service.shortName,
    serviceSlug: service.slug,
    schemaType: service.category === 'security' ? 'SecurityService' : 'ProfessionalService',
    cityName: city.name,
    stateName: city.state,
  });
  const wageFramework = getStateWageFramework(city.state);
  const localZones = getLocalDeploymentZones(city.name, city.state);
  const riskProfile = getCityRiskAssessment(city.name, city.state, city.tier);

  const wbHubs = city.state === 'West Bengal' ? getWBHubsForCity(city.slug) : [];
  const mhHubs = city.state === 'Maharashtra' ? getMHHubsForCity(city.slug) : [];
  const kaHubs = city.state === 'Karnataka' ? getKAHubsForCity(city.slug) : [];
  const stateHubs = [...wbHubs, ...mhHubs, ...kaHubs].slice(0, 6);

  const wageBadge =
    city.state === 'West Bengal'
      ? `WB Zone ${getWBWageZone(city.slug)} Compliant`
      : city.state === 'Maharashtra'
        ? `Maharashtra Zone ${getMHWageZone(city.slug)}`
        : city.state === 'Karnataka'
          ? `Karnataka Zone ${getKAWageZone(city.slug)}`
          : wageFramework.sphere;

  const headline = service.h1Template.replace(/\[City\]/g, city.name);

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildCityLocalBusinessSchema({
        cityName: city.name,
        stateName: city.state,
        citySlug: city.slug,
        serviceName: service.name,
        serviceSlug: service.slug,
      }),
      buildServiceSchema({
        name: service.name,
        description: `${service.description} Serving ${city.name}, ${city.state}.`,
        slug: service.slug,
        cityName: city.name,
        citySlug: city.slug,
        schemaType: service.category === 'security' ? 'SecurityService' : 'ProfessionalService',
      }),
      ...(faqs.length > 0 ? [buildFaqSchema(faqs)].filter(Boolean) : []),
    ],
  };

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: service.shortName, url: `/services/${service.slug}` },
        { name: city.name, url: `/services/${service.slug}/${city.slug}` },
      ]}
      badge={`${city.state} · ${wageBadge} · Tier-${city.tier} Hub`}
      title={headline}
      subtitle={`${service.longDescription} Rapid 24–72 hour deployment across ${city.name} industrial corridors, warehousing belts, and commercial estates.`}
      extraSchema={schemaGraph}
      ctaPrimary={{ label: `Get ${city.name} Rate Quote`, href: '/quote' }}
      ctaSecondary={{ label: 'Simulate Statutory Cost Sheet', href: '/rate-card-calculator' }}
    >
      {/* Statutory Wage & Governance Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div className="text-xs font-bold uppercase text-[#00558C]">Minimum Wage Authority</div>
          <div className="text-lg font-extrabold text-[#001C36] mt-1">{wageFramework.sphere}</div>
          <p className="text-xs text-slate-600 mt-1.5">{wageBadge} · EPF {wageFramework.epfRate} + ESIC {wageFramework.esicRate}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div className="text-xs font-bold uppercase text-[#00558C]">Mobilization &amp; Relief SLA</div>
          <div className="text-lg font-extrabold text-[#001C36] mt-1">
            {riskProfile.mobilizationSla}
          </div>
          <p className="text-xs text-slate-600 mt-1.5">{riskProfile.supervisoryResponseTime}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div className="text-xs font-bold uppercase text-[#00558C]">Risk Assessment</div>
          <div className="text-lg font-extrabold text-[#001C36] mt-1">{riskProfile.riskRating} Risk Corridor</div>
          <p className="text-xs text-slate-600 mt-1.5">{riskProfile.economicArchetype}</p>
        </div>
      </div>

      {/* Local Industrial Zones & Hubs */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-xl font-extrabold text-[#001C36]">
            Active Deployment Zones in {city.name}
          </h2>
          <div className="space-y-3">
            {localZones.map((z) => (
              <div key={z.name} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F09200] shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-sm text-[#001C36]">{z.name}</div>
                  <div className="text-xs text-slate-600">{z.type} · Distance: {z.distance}</div>
                </div>
              </div>
            ))}
            {stateHubs.map((hub) => (
              <div key={hub.name} className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#00558C] shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-sm text-[#001C36]">{hub.name}</div>
                  <div className="text-xs text-slate-600">{hub.type} · {hub.district}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-xl font-extrabold text-[#001C36]">
            {city.name} Operational Controls &amp; Capabilities
          </h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {service.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
          <div className="pt-4 border-t border-slate-100">
            <div className="text-xs font-bold uppercase text-[#00558C] mb-2">
              Sector Verticals in {city.name}
            </div>
            <div className="flex flex-wrap gap-2">
              {ACS_INDUSTRIES.slice(0, 6).map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/services/${service.slug}/${city.slug}/${ind.slug}`}
                  className="text-xs px-3 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-[#001C36] hover:text-white border border-slate-200 font-semibold transition-colors"
                >
                  {ind.shortName}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EvidenceTrustEngine cityName={city.name} stateName={city.state} serviceName={service.shortName} />

      {/* Local FAQs */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#001C36]">
          FAQs — {service.shortName} in {city.name}
        </h2>
        {faqs.map((f) => (
          <div key={f.question} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
            <h3 className="font-bold text-sm text-[#001C36]">{f.question}</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">{f.answer}</p>
          </div>
        ))}
      </section>

      <QuotationForm defaultService={service.name} />
      <ComplianceTrustSection cityName={city.name} />

      <div className="flex items-center justify-between text-sm font-bold text-[#00558C]">
        <Link href={`/location/${city.slug}`} className="inline-flex items-center gap-1 hover:underline">
          View All Services in {city.name} <ArrowRight className="w-4 h-4" />
        </Link>
        <Link href="/services" className="inline-flex items-center gap-1 hover:underline">
          All B2B Services <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </PageShell>
  );
}
