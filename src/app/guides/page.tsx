import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { getAllInsights } from '@/lib/insights';
import { siteConfig } from '@/lib/config';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'B2B Workforce, CLRA Form-VI & Statutory Hiring Guides — OperateServices',
  description:
    'Practical guides for warehouse managers, factory HR leads, and procurement teams on WB minimum wages, CLRA Form V compliance, GeM bids, and bulk crew retention.',
  alternates: { canonical: `${siteConfig.url}/guides` },
};

export default function GuidesPage() {
  const insights = getAllInsights();

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Workforce Guides', url: '/guides' },
      ]}
      badge="Enterprise Playbooks & Statutory Circulars"
      title="B2B Hiring, Compliance & Rate Card Guides"
      subtitle="Master every compliance requirement — from West Bengal Zone A/B VDA wage schedules to CLRA Form-VI police verification and GeM bid structuring."
      ctaPrimary={{ label: 'Open Procurement Center', href: '/procurement' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {insights.map((art) => (
          <Link
            key={art.slug}
            href={`/insights/${art.slug}`}
            className="group bg-white rounded-2xl border border-slate-200 hover:border-[#00558C] hover:shadow-md p-6 transition-all flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-bold uppercase text-[#F09200]">{art.category}</span>
              <h2 className="text-lg font-extrabold text-[#001C36] group-hover:text-[#00558C] mt-1.5">
                {art.title}
              </h2>
              <p className="text-sm text-slate-600 mt-2 line-clamp-3">{art.excerpt}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase text-[#00558C]">
              Read Playbook <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
