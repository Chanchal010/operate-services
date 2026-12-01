import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { ACS_CITIES, ACS_STATES } from '@/lib/cities';
import { ACS_SERVICES } from '@/lib/services';
import { getStateWageFramework } from '@/lib/locationFaqHelper';
import { siteConfig } from '@/lib/config';
import { MapPin, ArrowRight } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  return Array.from(new Set(ACS_CITIES.map((c) => c.stateSlug))).map((state) => ({ state }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const sample = ACS_CITIES.find((c) => c.stateSlug === stateSlug);
  if (!sample) return {};

  return {
    title: `CLRA Form-VI Industrial Manpower, IFM & Bulk Manpower in ${sample.state}`,
    description: `Explore OperateServices enterprise welder, fitter & Khalasi, Integrated Facility Management (IFM), and bulk warehouse/factory staffing hubs across ${sample.state}.`,
    alternates: { canonical: `${siteConfig.url}/location/state/${sample.stateSlug}` },
  };
}

export default async function StateHubPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state: stateSlug } = await params;
  const citiesInState = ACS_CITIES.filter((c) => c.stateSlug === stateSlug);
  if (citiesInState.length === 0) notFound();

  const stateName = citiesInState[0].state;
  const wageFramework = getStateWageFramework(stateName);
  const topServices = ACS_SERVICES.slice(0, 8);

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Locations', url: '/location' },
        { name: stateName, url: `/location/state/${stateSlug}` },
      ]}
      badge={`${citiesInState.length} Operational Hubs · ${wageFramework.sphere}`}
      title={`CLRA Form-VI Industrial Manpower, IFM & B2B Manpower Across ${stateName}`}
      subtitle={`Rapid industrial and commercial deployment across ${citiesInState.length} verified cities, SEZs, and logistics corridors in ${stateName} with statutory ${wageFramework.sphereDescription}.`}
      ctaPrimary={{ label: `Get ${stateName} Quote`, href: '/quote' }}
      ctaSecondary={{ label: 'Calculate State Minimum Wages', href: '/rate-card-calculator' }}
    >
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
          Core B2B Services Active in {stateName}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {topServices.map((srv) => (
            <Link
              key={srv.slug}
              href={`/services/${srv.slug}/${citiesInState[0].slug}`}
              className="p-3.5 rounded-xl bg-[#F8FAFC] hover:bg-[#001C36] text-[#001C36] hover:text-white border border-slate-200 text-xs font-bold flex items-center justify-between transition-colors"
            >
              <span>{srv.shortName}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h2 className="text-2xl font-extrabold text-[#001C36] mb-5">
          All {citiesInState.length} {stateName} Cities &amp; Industrial Nodes
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {citiesInState.map((c) => (
            <Link
              key={c.slug}
              href={`/location/${c.slug}`}
              className="p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#00558C] hover:text-white border border-slate-200 text-xs font-bold text-[#001C36] flex items-center gap-2 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#F09200] shrink-0" />
              <span className="truncate">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <ComplianceTrustSection cityName={stateName} />

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#001C36] mb-3">
          Switch State Hub
        </h3>
        <div className="flex flex-wrap gap-2">
          {ACS_STATES.slice(0, 14).map((st) => {
            const stSlug = ACS_CITIES.find((c) => c.state === st)?.stateSlug ?? st.toLowerCase().replace(/\s+/g, '-');
            return (
              <Link
                key={st}
                href={`/location/state/${stSlug}`}
                className="text-xs px-3 py-1 rounded bg-[#F8FAFC] hover:bg-[#001C36] hover:text-white border border-slate-200 font-semibold"
              >
                {st}
              </Link>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
