import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import EvidenceTrustEngine from '@/components/common/EvidenceTrustEngine';
import QuotationForm from '@/components/forms/QuotationForm';
import { ACS_CITIES, getCityBySlug } from '@/lib/cities';
import { ACS_SERVICES } from '@/lib/services';
import { generateCityHubFaqs, getLocalDeploymentZones, getStateWageFramework } from '@/lib/locationFaqHelper';
import { getWBHubsForCity, getWBWageZone } from '@/lib/wb-industrial-hubs';
import { isWBCityIndexable } from '@/lib/wb-content-quality';
import { buildCityLocalBusinessSchema, buildFaqSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/config';
import { ArrowRight, MapPin } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  return ACS_CITIES.filter((c) => c.tier === 1 || c.state === 'West Bengal')
    .slice(0, 30)
    .map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) return {};

  const indexable = city.tier <= 2 || (city.state === 'West Bengal' && isWBCityIndexable(city.slug));

  return {
    title: `welder, fitter & Khalasi Agency, IFM & Bulk Manpower in ${city.name}, ${city.state}`,
    description: `Hire Certified MIG/TIG Welders & Fitters, mechanized IFM housekeeping, and warehouse/factory manpower in ${city.name}, ${city.state} with EPF, ESIC & statutory minimum wages.`,
    alternates: { canonical: `${siteConfig.url}/location/${city.slug}` },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function CityHubPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) notFound();

  const zones = getLocalDeploymentZones(city.name, city.state);
  const wbHubs = city.state === 'West Bengal' ? getWBHubsForCity(city.slug) : [];
  const faqs = generateCityHubFaqs(city.name, city.state);
  const wageFramework = getStateWageFramework(city.state);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildCityLocalBusinessSchema({
        cityName: city.name,
        stateName: city.state,
        citySlug: city.slug,
      }),
      ...(faqs.length > 0 ? [buildFaqSchema(faqs)].filter(Boolean) : []),
    ],
  };

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Locations', url: '/location' },
        { name: city.state, url: `/location/state/${city.stateSlug}` },
        { name: city.name, url: `/location/${city.slug}` },
      ]}
      badge={`${city.state} · ${city.state === 'West Bengal' ? `WB Zone ${getWBWageZone(city.slug)}` : wageFramework.sphere}`}
      title={`CLRA Form-VI Industrial Manpower, IFM & Bulk Staffing Hub — ${city.name}`}
      subtitle={`Turnkey fabrication & plant turnaround staffing, mechanized facility care, warehouse loaders, and factory MEP deployment across ${city.name} and adjoining industrial parks.`}
      extraSchema={schema}
      ctaPrimary={{ label: `Get ${city.name} Deployment Quote`, href: '/quote' }}
      ctaSecondary={{ label: 'View State Minimum Wages', href: '/rate-card-calculator' }}
    >
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h2 className="text-2xl font-extrabold text-[#001C36] mb-5">
          All B2B Services Deployable in {city.name}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACS_SERVICES.slice(0, 15).map((srv) => (
            <Link
              key={srv.slug}
              href={`/services/${srv.slug}/${city.slug}`}
              className="group p-4 rounded-xl bg-[#F8FAFC] hover:bg-[#001C36] border border-slate-200 transition-colors"
            >
              <div className="text-xs font-bold uppercase text-[#F09200]">{srv.category}</div>
              <div className="text-sm font-bold text-[#001C36] group-hover:text-white mt-1 flex items-center justify-between">
                <span>{srv.name}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
            Local Corridors &amp; Industrial Parks Near {city.name}
          </h2>
          <div className="space-y-3">
            {zones.map((z) => (
              <div key={z.name} className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F09200] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-sm text-[#001C36]">{z.name}</div>
                  <div className="text-xs text-slate-600">{z.type} · {z.distance}</div>
                </div>
              </div>
            ))}
            {wbHubs.map((hub) => (
              <div key={hub.name} className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200">
                <div className="font-bold text-sm text-[#001C36]">{hub.name}</div>
                <div className="text-xs text-slate-600">{hub.type} · {hub.district}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-2">
            Frequently Asked Questions — {city.name}
          </h2>
          {faqs.slice(0, 4).map((f) => (
            <div key={f.question} className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <h3 className="font-bold text-xs sm:text-sm text-[#001C36]">{f.question}</h3>
              <p className="text-xs text-slate-600 mt-1">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <EvidenceTrustEngine cityName={city.name} stateName={city.state} />
      <QuotationForm defaultService={`industrial manpower & Facility Staffing — ${city.name}`} />
      <ComplianceTrustSection cityName={city.name} />
    </PageShell>
  );
}
