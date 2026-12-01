import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import AuditRequestForm from '@/components/forms/AuditRequestForm';
import {
  B2B_WORKFORCE_SERVICES,
  B2B_LOCATION_HUBS,
  getB2BServiceBySlug,
} from '@/lib/metromitraB2B';
import { siteConfig } from '@/lib/config';
import { buildFaqSchema } from '@/lib/schema';
import { CheckCircle2, MapPin, ArrowRight } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  return B2B_WORKFORCE_SERVICES.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: srvSlug } = await params;
  const service = getB2BServiceBySlug(srvSlug);
  if (!service) return {};

  return {
    title: `Hire ${service.name} Crew for B2B Sites & Factories | OperateServices`,
    description: service.longDescription,
    alternates: { canonical: `${siteConfig.url}/hire-workers/${service.slug}` },
  };
}

export default async function HireWorkersServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: srvSlug } = await params;
  const service = getB2BServiceBySlug(srvSlug);
  if (!service) notFound();

  const priorityHubs = B2B_LOCATION_HUBS.filter((l) => l.indexabilityStatus === 'eligible').slice(0, 24);
  const faqs = service.faqs.map((f) => ({ question: f.q, answer: f.a }));
  const faqSchema = buildFaqSchema(faqs);

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Hire Bulk Workers', url: '/hire-workers' },
        { name: service.shortName, url: `/hire-workers/${service.slug}` },
      ]}
      badge={`B2B Bulk Mobilization · ${service.category}`}
      title={`Hire Verified ${service.name} Personnel for Factories & 3PL Sites`}
      subtitle={service.longDescription}
      extraSchema={faqSchema}
      ctaPrimary={{ label: 'Request Bulk Shift Roster', href: '/for-companies' }}
      ctaSecondary={{ label: 'Check Minimum Wage Rates', href: '/rate-card-calculator' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">Enterprise Use Cases</h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {service.useCases.map((u) => (
              <li key={u} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{u}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">Operational Scope Covered</h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {service.whatThisCovers.map((c) => (
              <li key={c} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#00558C] shrink-0 mt-0.5" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-extrabold text-[#001C36] mb-4">
          Hire {service.shortName} Across Major Industrial Hubs ({priorityHubs.length} Hubs Shown)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {priorityHubs.map((loc) => (
            <Link
              key={loc.slug}
              href={`/hire-workers/${service.slug}/${loc.slug}`}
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

      {faqs.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-extrabold text-[#001C36]">FAQs — Hiring {service.name}</h2>
          {faqs.map((f) => (
            <div key={f.question} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <h3 className="font-bold text-sm text-[#001C36]">{f.question}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5">{f.answer}</p>
            </div>
          ))}
        </section>
      )}

      <div className="max-w-3xl mx-auto">
        <AuditRequestForm presetMode="bulk-company" />
      </div>
      <ComplianceTrustSection />
    </PageShell>
  );
}
