import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { getAllCaseStudies, getCaseStudyBySlug } from '@/lib/caseStudies';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, AlertTriangle, ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return getAllCaseStudies().map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — Case Study`,
    description: cs.executiveSummary,
    alternates: { canonical: `${siteConfig.url}/case-studies/${cs.slug}` },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Case Studies', url: '/case-studies' },
        { name: cs.whitepaperCode, url: `/case-studies/${cs.slug}` },
      ]}
      badge={`${cs.whitepaperCode} · ${cs.sector} · ${cs.location}, ${cs.state}`}
      title={cs.title}
      subtitle={cs.subtitle}
      ctaPrimary={{ label: 'Request Similar SLA Deployment', href: '/quote' }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cs.keyMetrics.map((m) => (
          <div key={m.label} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="font-mono text-3xl font-extrabold text-[#F09200]">{m.value}</div>
            <div className="text-sm font-bold text-[#001C36] mt-1">{m.label}</div>
            <p className="text-xs text-slate-600 mt-1">{m.description}</p>
          </div>
        ))}
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs space-y-4">
        <h2 className="text-2xl font-extrabold text-[#001C36]">Executive Summary</h2>
        <p className="text-slate-700 leading-relaxed">{cs.executiveSummary}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
          <div>
            <span className="font-bold text-slate-500 uppercase">Deployment Scope</span>
            <p className="font-semibold text-[#001C36] mt-1">{cs.deploymentScope}</p>
          </div>
          <div>
            <span className="font-bold text-slate-500 uppercase">Strength</span>
            <p className="font-semibold text-[#001C36] mt-1">{cs.personnelStrength}</p>
          </div>
          <div>
            <span className="font-bold text-slate-500 uppercase">Timeline</span>
            <p className="font-semibold text-[#001C36] mt-1">{cs.timeline}</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-xl font-extrabold text-[#001C36]">Operational Risks &amp; Gaps</h2>
          {cs.challenges.map((ch) => (
            <div key={ch.title} className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#001C36]">{ch.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{ch.description}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-xl font-extrabold text-[#001C36]">OperateServices Solution Architecture</h2>
          {cs.solutionArchitecture.map((sol) => (
            <div key={sol.title} className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] font-bold uppercase text-[#00558C]">{sol.layer}</div>
                <h3 className="font-bold text-sm text-[#001C36]">{sol.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{sol.specification}</p>
                <p className="text-xs font-semibold text-emerald-800 mt-1">Outcome: {sol.operationalOutcome}</p>
              </div>
            </div>
          ))}
        </section>
      </div>

      <div>
        <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm font-bold text-[#00558C] hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to All Case Studies
        </Link>
      </div>
    </PageShell>
  );
}
