import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { getAllInsights } from '@/lib/insights';
import { siteConfig } from '@/lib/config';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Enterprise Regulatory Insights, EPF/ESIC & CLRA Form-VI Advisories',
  description:
    'Authoritative statutory briefings on EPF Section 7A, Principal Employer liability, WB Zone A/B wages, GeM tenders, and facility SLA optimization.',
  alternates: { canonical: `${siteConfig.url}/insights` },
};

export default function InsightsPage() {
  const articles = getAllInsights();

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Regulatory Insights', url: '/insights' },
      ]}
      badge="Labour Law & Operational Intelligence"
      title="Enterprise Regulatory Insights & Compliance Briefings"
      subtitle="Expert technical guides authored for Principal Employers, Plant HR Leaders, and Procurement Officers operating in West Bengal and Pan-India."
      ctaPrimary={{ label: 'Calculate Statutory Wages', href: '/rate-card-calculator' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((art) => (
          <Link
            key={art.slug}
            href={`/insights/${art.slug}`}
            className="group bg-white rounded-2xl border border-slate-200 hover:border-[#00558C] hover:shadow-lg p-6 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-3">
                <span className="text-[#F09200]">{art.category}</span>
                <span className="text-slate-500">{art.readTime}</span>
              </div>
              <h2 className="text-lg font-extrabold text-[#001C36] group-hover:text-[#00558C]">
                {art.title}
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                {art.excerpt}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#00558C]">
              <span>{art.date}</span>
              <span className="inline-flex items-center gap-1 group-hover:text-[#F09200]">
                Read Advisory <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
