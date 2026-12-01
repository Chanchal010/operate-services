import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { getAllIndustrialParks, getIndustrialParkBySlug } from '@/lib/industrialParks';
import { siteConfig } from '@/lib/config';
import { buildFaqSchema } from '@/lib/schema';
import { CheckCircle2, MapPin } from 'lucide-react';

export async function generateStaticParams() {
  return getAllIndustrialParks().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const park = getIndustrialParkBySlug(slug);
  if (!park) return {};
  return {
    title: `${park.name} — Industrial Manpower, IFM & Logistics Staffing`,
    description: park.overview,
    alternates: { canonical: `${siteConfig.url}/industrial-parks/${park.slug}` },
  };
}

export default async function IndustrialParkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const park = getIndustrialParkBySlug(slug);
  if (!park) notFound();

  const faqSchema = buildFaqSchema(park.faqs);

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Locations', url: '/location' },
        { name: park.name, url: `/industrial-parks/${park.slug}` },
      ]}
      badge={`${park.district} · ${park.wageZone} Statutory Compliance`}
      title={park.heroHeadline || park.name}
      subtitle={park.overview}
      extraSchema={faqSchema}
      ctaPrimary={{ label: 'Deploy Crew at This Park', href: '/quote' }}
      ctaSecondary={{ label: 'Check Zone Rate Card', href: '/rate-card-calculator' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="text-xs font-bold uppercase text-slate-500">Park Authority / Developer</div>
          <div className="text-lg font-bold text-[#001C36] mt-1">{park.parkDeveloper}</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="text-xs font-bold uppercase text-slate-500">Minimum Wage Schedule</div>
          <div className="text-lg font-bold text-[#00558C] mt-1">{park.statutoryCompliance.minimumWageZone}</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="text-xs font-bold uppercase text-slate-500">EPF &amp; ESIC Audit Guarantee</div>
          <div className="text-sm font-semibold text-emerald-700 mt-1">{park.statutoryCompliance.ecrTransparency}</div>
        </div>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="text-xl font-extrabold text-[#001C36]">Site EHS, Biometric &amp; Logistics SOPs</h2>
          {park.siteSafetyAndEhsSOPs.map((sop) => (
            <div key={sop.step} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <div className="text-xs font-bold text-[#F09200]">{sop.step}</div>
              <p className="text-sm text-[#081C31] font-medium mt-1">{sop.procedure}</p>
              <p className="text-xs text-slate-500 mt-1">Tech: {sop.techEnabler}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="text-xl font-extrabold text-[#001C36]">Proximity &amp; Logistics Access</h2>
          {park.proximities.map((pr) => (
            <div key={pr.destination} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#00558C] shrink-0 mt-1" />
              <div>
                <div className="text-sm font-bold text-[#001C36]">
                  {pr.destination} ({pr.distance} · {pr.travelTime})
                </div>
                <p className="text-xs text-slate-600 mt-1">{pr.significance}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#001C36]">Park FAQs</h2>
        {park.faqs.map((faq) => (
          <div key={faq.question} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
            <h3 className="font-bold text-sm text-[#001C36] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#00558C]" />
              {faq.question}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 pl-6">{faq.answer}</p>
          </div>
        ))}
      </section>

      <ComplianceTrustSection cityName={park.location} />
    </PageShell>
  );
}
