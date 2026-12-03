import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import ComplianceTrustSection from '@/components/common/ComplianceTrustSection';
import { ACS_SERVICES, ACS_SERVICE_CATEGORIES, getServiceBySlug, generateServiceMeta, type ACSService } from '@/lib/services';
import { getEnterpriseServiceDetails } from '@/lib/serviceDetails';
import { getServiceBlueprint } from '@/lib/data/service-blueprints';
import { ACS_CITIES } from '@/lib/cities';
import { buildFaqSchema, buildServiceSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/config';
import { CheckCircle2, ArrowRight, MapPin } from 'lucide-react';
import ITILandingTemplate from '@/components/iti/ITILandingTemplate';
import { ITI_TRADES, getITITradeBySlug } from '@/data/itiTrades';
import { ITI_CITY_HUBS } from '@/data/itiGeoDirectory';
import { buildITIMetaDescription, buildITIMetaTitle, buildLocalizedITIFaqs } from '@/lib/itiContentHelpers';
import { buildITIServiceGraph } from '@/lib/seo/itiSchemas';

function resolveServiceITITrade(slug: string) {
  const m = slug.toLowerCase().match(/^iti-(.+)-manpower$/);
  return m ? getITITradeBySlug(m[1]) : undefined;
}

const CATEGORY_MAP: Record<string, ACSService['category']> = {
  'fabrication-welding-shutdown': 'fabrication',
  'facility-management': 'facility',
  'placement-services': 'manpower',
  'horticulture': 'horticulture',
};

export async function generateStaticParams() {
  const categoryParams = Object.keys(CATEGORY_MAP).map((slug) => ({ slug }));
  const serviceParams = ACS_SERVICES.filter((s) => s.slug !== 'integrated-facility-management').map((s) => ({
    slug: s.slug,
  }));
  const itiTradeParams = ITI_TRADES.map((t) => ({ slug: `iti-${t.slug}-manpower` }));
  return [...categoryParams, ...serviceParams, ...itiTradeParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const itiTrade = resolveServiceITITrade(slug);
  if (itiTrade) {
    return {
      title: buildITIMetaTitle(`${itiTrade.name} Manpower Supply India | OperateServices`),
      description: buildITIMetaDescription(
        `Enterprise ${itiTrade.name} contract staffing (CLRA Form-VI, EPF/ESIC) & ₹0 brokerage direct hire across 40+ Indian hubs. ${itiTrade.ncvtScvtCode}.`
      ),
      keywords: itiTrade.keywords.join(', '),
      alternates: { canonical: `${siteConfig.url}/services/iti-${itiTrade.slug}-manpower` },
    };
  }
  const catMeta = ACS_SERVICE_CATEGORIES.find((c) => c.slug === slug);
  if (catMeta) {
    return {
      title: `${catMeta.name} — West Bengal & Pan-India | OperateServices`,
      description: catMeta.description,
      alternates: { canonical: `${siteConfig.url}/services/${slug}` },
    };
  }
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const meta = generateServiceMeta(service);
  return {
    title: meta.title,
    description: meta.description,
    keywords: service.keywords.join(', '),
    alternates: { canonical: `${siteConfig.url}/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const itiTrade = resolveServiceITITrade(slug);
  if (itiTrade) {
    const leadCity = ITI_CITY_HUBS[0];
    const pageUrl = `/services/iti-${itiTrade.slug}-manpower`;
    const crumbs = [
      { name: 'Home', url: '/' },
      { name: 'ITI Technical Manpower', url: '/iti-technical-manpower' },
      { name: itiTrade.name, url: pageUrl },
    ];
    const faqs = buildLocalizedITIFaqs({ trade: itiTrade, variant: 'enterprise' });
    const jsonLdGraph = buildITIServiceGraph({
      pageUrl,
      title: `${itiTrade.name} Technical Manpower Supply India`,
      description: itiTrade.directAnswerSummary,
      trade: itiTrade,
      crumbs,
      faqs,
    });
    return (
      <ITILandingTemplate
        mode="enterprise"
        crumbs={crumbs}
        badge={`${itiTrade.categoryName} · ${itiTrade.ncvtScvtCode}`}
        h1Title={`${itiTrade.name} Contract Manpower Supply India`}
        subtitle={`Pan-India enterprise CLRA deployment and ₹0 brokerage direct sourcing of NCVT, SCVT & PM-SETU verified ${itiTrade.name} specialists across West Bengal, Karnataka, Maharashtra, Gujarat, Tamil Nadu & NCR.`}
        trade={itiTrade}
        directAnswer60w={itiTrade.directAnswerSummary}
        localizedDemandNarrative={`Manufacturing plants, utilities, logistics corridors, and infrastructure assets across India rely on pre-tested ${itiTrade.name} technicians to prevent equipment downtime and rework. OperateServices screens NCVT/SCVT roll credentials and conducts practical evaluations aligned with ${itiTrade.capabilityMatrix[0]?.equipmentAndSkills}.`}
        deploymentHighlight={`Pan-India ${itiTrade.categoryName} Bench`}
        localComplianceNote={`Enterprise contracts enforce exact state Minimum Wages Act compliance, Form 35 medical clearance, monthly EPF TRRN ECR proofs, and ESIC 3.25% protection across 40+ industrial cities.`}
        nearbyITIs={leadCity.nearbyITIs}
        estates={['Salt Lake Sector V & Dankuni (WB)', 'Peenya & Whitefield (KA)', 'Chakan MIDC & Rabale TTC (MH)', 'Sanand GIDC & Sriperumbudur (Pan-India)']}
        faqs={faqs}
        jsonLdGraph={jsonLdGraph}
      />
    );
  }
  const mappedCategory = CATEGORY_MAP[slug];
  if (mappedCategory) {
    const catMeta = ACS_SERVICE_CATEGORIES.find((c) => c.slug === slug)!;
    const catServices = ACS_SERVICES.filter((s) => s.category === mappedCategory);
    return (
      <PageShell
        crumbs={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: catMeta.name, url: `/services/${catMeta.slug}` },
        ]}
        badge="Category Hub · Statutory Compliant"
        title={catMeta.name}
        subtitle={catMeta.description}
        ctaPrimary={{ label: 'Calculate Cost Sheet', href: '/rate-card-calculator' }}
        ctaSecondary={{ label: 'Request Proposal', href: '/quote' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {catServices.map((srv) => (
            <Link
              key={srv.slug}
              href={`/services/${srv.slug}`}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-[#00558C] hover:shadow-md p-6 transition-all flex flex-col justify-between"
            >
              <div>
                <h2 className="text-lg font-extrabold text-[#001C36] group-hover:text-[#00558C]">
                  {srv.name}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3">{srv.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#00558C] group-hover:text-[#F09200]">
                Inspect SLAs &amp; Cities <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
        <ComplianceTrustSection />
      </PageShell>
    );
  }

  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const detail = getEnterpriseServiceDetails(slug);
  const blueprint = getServiceBlueprint(slug);
  const priorityCities = ACS_CITIES.filter((c) => c.state === 'West Bengal' || c.tier === 1).slice(0, 24);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildServiceSchema({
        name: service.name,
        description: service.description,
        slug: service.slug,
        schemaType: service.schemaType,
      }),
      ...(detail?.faqs ? [buildFaqSchema(detail.faqs)].filter(Boolean) : []),
    ],
  };

  return (
    <PageShell
      crumbs={[
        { name: 'Home', url: '/' },
        { name: 'Services', url: '/services' },
        { name: service.shortName, url: `/services/${service.slug}` },
      ]}
      badge={`${service.category.toUpperCase()} · West Bengal Priority & Pan-India`}
      title={service.name}
      subtitle={service.longDescription}
      extraSchema={schema}
      ctaPrimary={{ label: 'Get City-Specific Rate Sheet', href: '/rate-card-calculator' }}
      ctaSecondary={{ label: 'Request Site Deployment', href: '/quote' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">Core Features &amp; Deliverables</h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {service.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-[#001C36] mb-4">Target Facilities &amp; Client Types</h2>
          <div className="flex flex-wrap gap-2">
            {service.clientTypes.map((ct) => (
              <span
                key={ct}
                className="px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs font-bold text-[#001C36]"
              >
                {ct}
              </span>
            ))}
          </div>
          {blueprint && (
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="text-xs font-bold uppercase text-[#00558C] mb-2">
                Reporting &amp; Audit Cadence
              </div>
              <p className="text-xs text-slate-600">{blueprint.reportingCadence}</p>
            </div>
          )}
        </section>
      </div>

      {detail && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <h2 className="text-2xl font-extrabold text-[#001C36]">
            Standard Operating Procedures &amp; SLAs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {detail.sops.map((sop) => (
              <div key={sop.code} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="text-xs font-bold text-[#F09200]">{sop.code}</div>
                <h3 className="font-bold text-sm text-[#001C36] mt-1">{sop.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{sop.protocol}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {blueprint && (
        <section className="bg-[#001C36] text-white rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-extrabold mb-4">4-Step Mobilization Blueprint</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {blueprint.sopSteps.map((s) => (
              <div key={s.stepNumber} className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="font-mono text-xl font-bold text-[#F09200]">0{s.stepNumber}</div>
                <div className="font-bold text-sm mt-1">{s.title}</div>
                <p className="text-xs text-slate-300 mt-1.5">{s.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <ComplianceTrustSection />

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <h2 className="text-xl font-extrabold text-[#001C36]">
            Deploy {service.shortName} Across Priority Hubs ({priorityCities.length} Hubs Shown)
          </h2>
          <Link href="/location" className="text-xs font-bold text-[#00558C] hover:underline">
            Explore All 852+ Cities →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {priorityCities.map((c) => (
            <Link
              key={c.slug}
              href={`/services/${service.slug}/${c.slug}`}
              className="p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#001C36] text-[#001C36] hover:text-white border border-slate-200 text-xs font-bold flex items-center justify-between transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#F09200] shrink-0" />
                {c.name}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
