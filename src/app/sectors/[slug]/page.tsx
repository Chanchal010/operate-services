import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { ACS_INDUSTRIES, getIndustryBySlug } from '@/lib/industries';
import { getServiceBySlug } from '@/lib/services';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, ShieldAlert, ArrowRight } from 'lucide-react';

export async function generateStaticParams() {
  return ACS_INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) return {};
  return {
    title: `${ind.name} — Industrial Manpower, IFM & Bulk Staffing`,
    description: ind.description,
    keywords: ind.keywords.join(', '),
    alternates: { canonical: `${siteConfig.url}/sectors/${ind.slug}` },
  };
}

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Sectors', url: '/sectors' },
        { name: ind.shortName, url: `/sectors/${ind.slug}` },
      ]}
      badge={`${ind.shortName} · Vertical SLA`}
      title={ind.name}
      subtitle={ind.longDescription}
      ctaPrimary={{ label: 'Request Sector Quote', href: '/quote' }}
      ctaSecondary={{ label: 'Calculate Statutory Wages', href: '/rate-card-calculator' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">Operational Risks Mitigated</h2>
          <ul className="space-y-3">
            {ind.keyChallenges.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-sm text-slate-700">
                <ShieldAlert className="w-4 h-4 text-[#F09200] shrink-0 mt-0.5" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">OperateServices Turnkey Controls</h2>
          <ul className="space-y-3">
            {ind.acsSolutions.map((s) => (
              <li key={s} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="bg-[#001C36] text-white rounded-2xl p-8 space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#F09200]">
          Sector Benchmark Case Result — {ind.caseStudy.clientType}
        </span>
        <h2 className="text-2xl font-extrabold">{ind.caseStudy.title}</h2>
        <p className="text-sm text-slate-300"><strong>Challenge:</strong> {ind.caseStudy.challenge}</p>
        <p className="text-sm text-slate-300"><strong>Solution:</strong> {ind.caseStudy.solution}</p>
        <p className="text-sm font-bold text-emerald-300"><strong>Result:</strong> {ind.caseStudy.result}</p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-[#001C36] mb-4">Core Deployed Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ind.relevantServices.map((srvSlug) => {
            const srv = getServiceBySlug(srvSlug);
            if (!srv) return null;
            return (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#00558C] flex items-center justify-between text-sm font-bold text-[#001C36]"
              >
                <span>{srv.name}</span>
                <ArrowRight className="w-4 h-4 text-[#00558C]" />
              </Link>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
