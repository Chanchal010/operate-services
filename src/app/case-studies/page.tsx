import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { getAllCaseStudies } from '@/lib/caseStudies';
import { siteConfig } from '@/lib/config';
import { ArrowRight, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Enterprise B2B Deployment Case Studies & SLAs',
  description:
    'Whitepaper-grade case studies documenting zero-shrinkage Plant Gate & Turnaround Coordination, Integrated Facility Management (IFM), and bulk manpower mobilization across West Bengal & India.',
  alternates: { canonical: `${siteConfig.url}/case-studies` },
};

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Case Studies', url: '/case-studies' },
      ]}
      badge="Verified Deployment Whitepapers"
      title="Enterprise Case Studies & Operational Proof"
      subtitle="Documented SLAs, gate pilferage reductions, statutory EPF/ESIC audit turnarounds, and bulk mobilization results across factories, 3PL docks, and IT SEZs."
      ctaPrimary={{ label: 'Book Compliance Audit', href: '/request-audit' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {studies.map((cs) => (
          <Link
            key={cs.slug}
            href={`/case-studies/${cs.slug}`}
            className="group bg-white rounded-2xl border border-slate-200 hover:border-[#00558C] hover:shadow-lg p-6 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider mb-3">
                <span className="text-[#F09200]">{cs.whitepaperCode}</span>
                <span className="text-slate-500 inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {cs.location}
                </span>
              </div>
              <h2 className="text-lg font-extrabold text-[#001C36] group-hover:text-[#00558C]">
                {cs.title}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3">
                {cs.executiveSummary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {cs.keyMetrics.slice(0, 2).map((m) => (
                  <span
                    key={m.label}
                    className="text-[11px] font-bold px-2.5 py-1 rounded bg-[#F8FAFC] border border-slate-200 text-[#001C36]"
                  >
                    {m.value} {m.label}
                  </span>
                ))}
              </div>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00558C] group-hover:text-[#F09200]">
              Read Whitepaper <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
