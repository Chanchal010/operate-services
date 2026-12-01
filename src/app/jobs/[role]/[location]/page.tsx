import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import AuditRequestForm from '@/components/forms/AuditRequestForm';
import {
  B2B_WORKER_ROLES,
  B2B_LOCATION_HUBS,
  getB2BRoleBySlug,
  getB2BLocationBySlug,
} from '@/lib/metromitraB2B';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  const roles = B2B_WORKER_ROLES.slice(0, 4);
  const locs = B2B_LOCATION_HUBS.filter((l) => l.state === 'West Bengal').slice(0, 6);
  const params: Array<{ role: string; location: string }> = [];
  for (const r of roles) {
    for (const l of locs) {
      params.push({ role: r.slug, location: l.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string; location: string }>;
}): Promise<Metadata> {
  const { role: roleSlug, location: locSlug } = await params;
  const role = getB2BRoleBySlug(roleSlug);
  const location = getB2BLocationBySlug(locSlug);
  if (!role || !location) return {};

  const indexable = location.indexabilityStatus === 'eligible';
  return {
    title: `${role.name} Deployment in ${location.name}, ${location.state} | OperateServices`,
    description: `${role.description} Serving factories, warehouses & sites in ${location.name} (${location.state}) starting ₹${location.minShiftRate}/shift with EPF & ESIC.`,
    alternates: { canonical: `${siteConfig.url}/jobs/${role.slug}/${location.slug}` },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function JobRoleLocationPage({
  params,
}: {
  params: Promise<{ role: string; location: string }>;
}) {
  const { role: roleSlug, location: locSlug } = await params;
  const role = getB2BRoleBySlug(roleSlug);
  const location = getB2BLocationBySlug(locSlug);
  if (!role || !location) notFound();

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Deployments', url: '/jobs' },
        { name: role.name, url: `/jobs/${role.slug}` },
        { name: location.name, url: `/jobs/${role.slug}/${location.slug}` },
      ]}
      badge={`${location.name}, ${location.state} · ₹${location.minShiftRate}/shift Floor`}
      title={`${role.name} Staffing & Deployment in ${location.name}`}
      subtitle={`${location.context} Mobilize pre-screened ${role.name.toLowerCase()} with Aadhaar KYC, bank NEFT payroll, and statutory ESIC medical cover in ${location.name}.`}
      ctaPrimary={{ label: `Deploy ${role.name} in ${location.name}`, href: '/for-companies' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">Role Deliverables</h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {role.responsibilities.map((r) => (
              <li key={r} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">Vetting &amp; Safety Standards</h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {role.requirements.map((req) => (
              <li key={req} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#00558C] shrink-0 mt-0.5" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        <AuditRequestForm presetMode="bulk-company" />
      </div>

      <ComplianceTrustSection cityName={location.name} />

      <div>
        <Link href={`/jobs/${role.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-[#00558C] hover:underline">
          <ArrowLeft className="w-4 h-4" /> View All {role.name} Hubs
        </Link>
      </div>
    </PageShell>
  );
}
