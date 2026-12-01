import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import AuditRequestForm from '@/components/forms/AuditRequestForm';
import {
  B2B_WORKFORCE_SERVICES,
  B2B_LOCATION_HUBS,
  CITY_LOCALITIES_MAP,
  getB2BServiceBySlug,
  getB2BLocationBySlug,
} from '@/lib/metromitraB2B';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, MapPin, ArrowRight } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  const topServices = B2B_WORKFORCE_SERVICES.slice(0, 5);
  const wbHubs = B2B_LOCATION_HUBS.filter((l) => l.state === 'West Bengal').slice(0, 8);
  const params: Array<{ service: string; location: string }> = [];
  for (const s of topServices) {
    for (const l of wbHubs) {
      params.push({ service: s.slug, location: l.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string; location: string }>;
}): Promise<Metadata> {
  const { service: srvSlug, location: locSlug } = await params;
  const service = getB2BServiceBySlug(srvSlug);
  const location = getB2BLocationBySlug(locSlug);
  if (!service || !location) return {};

  const indexable = location.indexabilityStatus === 'eligible';
  return {
    title: `Hire ${service.name} in ${location.name}, ${location.state} | Bulk B2B Workforce`,
    description: `Mobilize verified ${service.name.toLowerCase()} in ${location.name}, ${location.state}. Statutory shift benchmark from ₹${location.minShiftRate}/shift with full EPF, ESIC & Aadhaar KYC.`,
    alternates: { canonical: `${siteConfig.url}/hire-workers/${service.slug}/${location.slug}` },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function HireWorkersServiceLocationPage({
  params,
}: {
  params: Promise<{ service: string; location: string }>;
}) {
  const { service: srvSlug, location: locSlug } = await params;
  const service = getB2BServiceBySlug(srvSlug);
  const location = getB2BLocationBySlug(locSlug);
  if (!service || !location) notFound();

  const microLocalities =
    CITY_LOCALITIES_MAP[location.slug] ||
    CITY_LOCALITIES_MAP[location.name.toLowerCase().replace(/\s+/g, '-')] ||
    [];

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Hire Bulk Workers', url: '/hire-workers' },
        { name: service.shortName, url: `/hire-workers/${service.slug}` },
        { name: location.name, url: `/hire-workers/${service.slug}/${location.slug}` },
      ]}
      badge={`${location.state} · ${location.region} · ₹${location.minShiftRate}/shift Benchmark`}
      title={`Hire Verified ${service.name} Crew in ${location.name}`}
      subtitle={`${location.context} Deploy 5 to 250+ pre-screened ${service.name.toLowerCase()} in ${location.name}, ${location.state} backed by statutory EPF, ESIC, and CLRA muster supervision.`}
      ctaPrimary={{ label: `Book ${location.name} Crew Dispatch`, href: '/for-companies' }}
      ctaSecondary={{ label: 'Calculate Monthly CTC', href: '/rate-card-calculator' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="text-xs font-bold uppercase text-slate-500">Minimum Shift Benchmark</div>
          <div className="font-mono text-2xl font-extrabold text-[#F09200] mt-1">
            ₹{location.minShiftRate} / 8-hr shift
          </div>
          <p className="text-xs text-slate-600 mt-1">Direct NEFT payroll + statutory EPF/ESIC</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="text-xs font-bold uppercase text-slate-500">Cluster Coverage</div>
          <div className="text-lg font-extrabold text-[#001C36] mt-1">{location.name} Belt</div>
          <p className="text-xs text-slate-600 mt-1">{location.context}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="text-xs font-bold uppercase text-slate-500">Mobilization Window</div>
          <div className="text-lg font-extrabold text-[#00558C] mt-1">24–72 Hours</div>
          <p className="text-xs text-slate-600 mt-1">With local cluster supervisor &amp; relievers</p>
        </div>
      </div>

      {microLocalities.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
            Active Micro-Localities &amp; Industrial Estates in {location.name}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {microLocalities.map((loc) => (
              <span
                key={loc.name}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border ${
                  loc.popular
                    ? 'bg-[#001C36] text-[#F09200] border-[#001C36]'
                    : 'bg-[#F8FAFC] text-[#001C36] border-slate-200'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                {loc.name}
              </span>
            ))}
          </div>
        </section>
      )}

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-extrabold text-[#001C36] mb-4">What Is Included in Our B2B Supply</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-700">
          {service.whatThisCovers.map((c) => (
            <div key={c} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{c}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-3xl mx-auto">
        <AuditRequestForm presetMode="bulk-company" />
      </div>
      <ComplianceTrustSection cityName={location.name} />

      <div className="flex flex-wrap gap-4 text-xs font-bold text-[#00558C]">
        {B2B_WORKFORCE_SERVICES.filter((s) => s.slug !== service.slug)
          .slice(0, 5)
          .map((alt) => (
            <Link
              key={alt.slug}
              href={`/hire-workers/${alt.slug}/${location.slug}`}
              className="inline-flex items-center gap-1 hover:underline"
            >
              Hire {alt.shortName} in {location.name} <ArrowRight className="w-3 h-3" />
            </Link>
          ))}
      </div>
    </PageShell>
  );
}
