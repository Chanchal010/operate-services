import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { getAllCorridors, getCorridorBySlug } from '@/lib/corridors';
import { buildFaqSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  return getAllCorridors().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const corridor = getCorridorBySlug(slug);
  if (!corridor) return {};

  return {
    title: `${corridor.name} — CLRA Form-VI Industrial Manpower, IFM & Bulk Manpower`,
    description: corridor.description,
    alternates: { canonical: `${siteConfig.url}/corridors/${corridor.slug}` },
  };
}

export default async function CorridorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const corridor = getCorridorBySlug(slug);
  if (!corridor) notFound();

  const faqSchema = buildFaqSchema(corridor.faqs);
  const allCorridors = getAllCorridors().filter((c) => c.slug !== corridor.slug).slice(0, 6);

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Industrial Corridors', url: '/location' },
        { name: corridor.name, url: `/corridors/${corridor.slug}` },
      ]}
      badge={`${corridor.state} · ${corridor.region}`}
      title={corridor.heroHeadline || corridor.name}
      subtitle={corridor.description}
      extraSchema={faqSchema}
      ctaPrimary={{ label: 'Request Corridor Deployment', href: '/quote' }}
      ctaSecondary={{ label: 'Calculate Zone Minimum Wages', href: '/rate-card-calculator' }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-bold uppercase text-slate-500">Turnaround SLA</div>
          <div className="text-lg font-extrabold text-[#F09200] mt-1">{corridor.deploymentMetrics.turnaroundHours}</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-bold uppercase text-slate-500">Reserve Bench Strength</div>
          <div className="text-lg font-extrabold text-[#001C36] mt-1">{corridor.deploymentMetrics.benchStrength}</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-bold uppercase text-slate-500">Supervisory Ratio</div>
          <div className="text-lg font-extrabold text-[#00558C] mt-1">{corridor.deploymentMetrics.supervisoryRatio}</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-bold uppercase text-slate-500">Operations &amp; Safety System</div>
          <div className="text-sm font-bold text-[#001C36] mt-1">{corridor.deploymentMetrics.safetyAndOpsSystem}</div>
        </div>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-xl font-extrabold text-[#001C36]">Key Industrial &amp; Logistics Estates</h2>
          <div className="space-y-3">
            {corridor.keyIndustrialZones.map((zone) => (
              <div key={zone.name} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F09200] shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-sm text-[#001C36]">{zone.name}</div>
                  <div className="text-xs text-[#00558C] font-semibold mt-0.5">{zone.location}</div>
                  <p className="text-xs text-slate-600 mt-1">{zone.focus}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-xl font-extrabold text-[#001C36]">State Compliance Framework</h2>
          <div className="p-4 rounded-xl bg-[#001C36] text-white space-y-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-bold text-[#F09200]">
              <ShieldCheck className="w-4 h-4" />
              <span>{corridor.stateComplianceFramework.clraAndSafetyRule}</span>
            </div>
            <p className="text-slate-200">{corridor.stateComplianceFramework.minimumWageAuthority}</p>
            <p className="text-emerald-300 font-semibold">{corridor.stateComplianceFramework.statutoryAssurance}</p>
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            {corridor.operationalCapabilities.map((cap) => (
              <li key={cap.title} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>{cap.title}:</strong> {cap.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#001C36]">Corridor FAQs</h2>
        {corridor.faqs.map((faq) => (
          <div key={faq.question} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
            <h3 className="font-bold text-sm text-[#001C36]">{faq.question}</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">{faq.answer}</p>
          </div>
        ))}
      </section>

      <ComplianceTrustSection cityName={corridor.state} />

      <section className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#001C36] mb-4">
          Nearby Industrial Corridors
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {allCorridors.map((c) => (
            <Link
              key={c.slug}
              href={`/corridors/${c.slug}`}
              className="p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#001C36] hover:text-white border border-slate-200 text-xs font-bold flex items-center justify-between transition-colors"
            >
              <span className="truncate">{c.name}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
