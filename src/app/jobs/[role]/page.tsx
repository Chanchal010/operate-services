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

export const dynamicParams = true;

export async function generateStaticParams() {
  return B2B_WORKER_ROLES.map((r) => ({ role: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string }>;
}): Promise<Metadata> {
  const { role: roleSlug } = await params;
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
