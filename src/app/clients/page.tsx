import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { ENTERPRISE_CLIENT_SECTORS } from '@/lib/clients';
import { siteConfig } from '@/lib/config';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Enterprise Client Sectors & Deployment Portfolio',
  description:
    'Discover the manufacturing plants, 3PL warehouses, hospitals, IT SEZs, and PSU institutions staffed and protected by OperateServices across West Bengal and India.',
  alternates: { canonical: `${siteConfig.url}/clients` },
};

export default function ClientsPage() {
  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Enterprise Clients', url: '/clients' },
      ]}
      badge="Cross-Sector Institutional Footprint"
      title="Enterprise, Industrial & PSU Client Sectors"
      subtitle="High-retention B2B partnerships spanning heavy engineering, 3PL fulfillment docks, pharma cleanrooms, corporate IT towers, and port cargo complexes."
      ctaPrimary={{ label: 'View Case Studies', href: '/case-studies' }}
      ctaSecondary={{ label: 'Request References', href: '/request-audit' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ENTERPRISE_CLIENT_SECTORS.map((c) => (
          <div
            key={c.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F09200]">
                  {c.category}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#00558C]">
                  {c.deploymentScale}
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#001C36]">{c.name}</h2>
              <p className="text-xs font-semibold text-slate-500 mt-1">{c.tag}</p>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{c.description}</p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#00558C]">
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <ShieldCheck className="w-4 h-4" /> EPF / ESIC Verified
              </span>
              <Link href="/quote" className="inline-flex items-center gap-1 hover:text-[#F09200]">
                Request Proposal <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
