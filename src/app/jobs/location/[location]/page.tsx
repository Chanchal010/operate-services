import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { B2B_WORKER_ROLES, B2B_LOCATION_HUBS, getB2BLocationBySlug } from '@/lib/metromitraB2B';
import { siteConfig } from '@/lib/config';
import { ArrowRight } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  return B2B_LOCATION_HUBS.filter((l) => l.state === 'West Bengal')
    .slice(0, 10)
    .map((l) => ({ location: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location: locSlug } = await params;
  const location = getB2BLocationBySlug(locSlug);
  if (!location) return {};

  return {
    title: `Industrial & Warehouse Workforce Hub in ${location.name}, ${location.state}`,
    description: `Browse verified trade roles and B2B shift crews deployable in ${location.name}, ${location.state} starting ₹${location.minShiftRate}/shift.`,
    alternates: { canonical: `${siteConfig.url}/jobs/location/${location.slug}` },
  };
}

export default async function JobsLocationPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location: locSlug } = await params;
  const location = getB2BLocationBySlug(locSlug);
  if (!location) notFound();

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Deployments', url: '/jobs' },
        { name: location.name, url: `/jobs/location/${location.slug}` },
      ]}
      badge={`${location.state} · ${location.region}`}
      title={`Verified Blue-Collar Trade Deployments in ${location.name}`}
      subtitle={`${location.context} Statutory shift benchmark starting at ₹${location.minShiftRate}/8-hr shift with Day-1 EPF & ESIC.`}
      ctaPrimary={{ label: `Hire Crew in ${location.name}`, href: '/for-companies' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {B2B_WORKER_ROLES.map((r) => (
          <Link
            key={r.slug}
            href={`/jobs/${r.slug}/${location.slug}`}
            className="group bg-white rounded-2xl border border-slate-200 hover:border-[#00558C] hover:shadow-md p-6 transition-all flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-bold uppercase text-[#F09200]">{r.category}</span>
              <h2 className="text-lg font-extrabold text-[#001C36] group-hover:text-[#00558C] mt-1">
                {r.name} in {location.name}
              </h2>
              <p className="text-xs text-slate-600 mt-2 line-clamp-2">{r.description}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase text-[#00558C]">
              View Scope <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
      <ComplianceTrustSection cityName={location.name} />
    </PageShell>
  );
}
