import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import AuditRequestForm from '@/components/forms/AuditRequestForm';
import { B2B_WORKFORCE_SERVICES, B2B_LOCATION_HUBS } from '@/lib/metromitraB2B';
import { siteConfig } from '@/lib/config';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hire Bulk Verified Blue-Collar Workers & Trade Crews (B2B)',
  description:
    'Mobilize Aadhaar-KYC verified warehouse loaders, factory helpers, electricians, plumbers, welder, fitter & Khalasi, and cleaners across 575+ Indian hubs with EPF & ESIC compliance.',
  alternates: { canonical: `${siteConfig.url}/hire-workers` },
};

export default function HireWorkersHubPage() {
  const wbHubs = B2B_LOCATION_HUBS.filter((l) => l.state === 'West Bengal').slice(0, 12);

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Hire Bulk Workers', url: '/hire-workers' },
      ]}
      badge="MetroMitra B2B Workforce Engine × OperateServices Compliance"
      title="Hire Verified Blue-Collar Crew & Industrial Trades in Bulk"
      subtitle="Zero broker markups, Day-1 EPF & ESIC protection, and 24–72 hour mobilization for warehouses, factories, EPC sites, and commercial campuses across West Bengal & Pan-India."
      ctaPrimary={{ label: 'Post Bulk Requirement', href: '/for-companies' }}
      ctaSecondary={{ label: 'Contractor Crew Request', href: '/for-contractors' }}
    >
      <section>
        <h2 className="text-2xl font-extrabold text-[#001C36] mb-6">
          13 B2B Workforce &amp; Trade Verticals Ready for Mobilization
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {B2B_WORKFORCE_SERVICES.map((srv) => (
            <Link
              key={srv.slug}
              href={`/hire-workers/${srv.slug}`}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-[#00558C] hover:shadow-lg p-6 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2">
                  <span className="text-[#F09200]">{srv.category}</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[#001C36] group-hover:text-[#00558C]">
                  {srv.name}
                </h3>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">{srv.tagline}</p>
                <p className="text-sm text-slate-600 mt-3 line-clamp-2">{srv.description}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00558C] group-hover:text-[#F09200]">
                Hire {srv.shortName} Across India <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <h2 className="text-xl font-extrabold text-[#001C36]">
            Priority West Bengal B2B Mobilization Clusters
          </h2>
          <Link href="/directory" className="text-xs font-bold text-[#00558C] hover:underline">
            Browse All 575+ Hubs →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {wbHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/hire-workers/loading-unloading/${hub.slug}`}
              className="p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#001C36] hover:text-white border border-slate-200 text-xs font-bold text-[#001C36] flex items-center justify-between transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#F09200] shrink-0" />
                {hub.name}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      <div className="max-w-3xl mx-auto">
        <AuditRequestForm presetMode="bulk-company" />
      </div>
      <ComplianceTrustSection />
    </PageShell>
  );
}
